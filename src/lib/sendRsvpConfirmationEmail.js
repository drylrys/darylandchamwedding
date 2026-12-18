import { readFile } from "node:fs/promises";
import { join } from "node:path";

function escapeHtml(value) {
  return String(value ?? "—").replace(/[&<>"']/g, (character) =>
    ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]
  );
}

export default async function sendRsvpConfirmationEmail(
  rsvp,
  idempotencyKey = `rsvp-confirmation-${rsvp._id.toString()}`
) {
  const { RESEND_API_KEY, FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FROM_EMAIL) {
    throw new Error("Resend is not configured on the server.");
  }

  const attendingLabel = {
    yes: "Attending",
    no: "Not attending",
    maybe: "Maybe"
  }[rsvp.attending];
  const sender = FROM_EMAIL.includes("<")
    ? FROM_EMAIL
    : `Daryl & Cham <${FROM_EMAIL}>`;
  const guestNames = (rsvp.guest_names || []).filter(Boolean);
  const guestDetails =
    rsvp.attending === "yes"
      ? `<p><strong>Party size:</strong> ${rsvp.guest_count}</p>${
          guestNames.length
            ? `<p><strong>Additional guests:</strong> ${guestNames
                .map(escapeHtml)
                .join(", ")}</p>`
            : ""
        }`
      : "";
  const guestMessage = {
    yes: "Your place is confirmed. We look forward to celebrating with you.",
    no: "We have noted that you are unable to attend. Thank you for letting us know.",
    maybe:
      "We have received your response and noted that your plans are not yet certain."
  }[rsvp.attending];
  const confirmationSubject =
    rsvp.attending === "yes"
      ? "Your wedding RSVP is confirmed"
      : "We received your wedding RSVP";
  const imageContentId = "rsvp-email-response";
  const confirmationImage =
    rsvp.attending === "yes"
      ? await readFile(
          join(
            process.cwd(),
            "public",
            "images",
            "optimized",
            "email",
            "RSVPEmailResponse.png"
          )
        )
      : null;
  const imageHtml = confirmationImage
    ? `<img src="cid:${imageContentId}" alt="RSVP confirmed — thank you for joining Daryl and Cham" width="600" style="display:block;width:100%;max-width:600px;height:auto;margin:0 auto 24px;border:0" />`
    : "";
  const html = `<div style="font-family:Arial,sans-serif;color:#344c3d;max-width:600px;margin:32px auto;padding:32px;background:#fffdf7;border-top:3px solid #b89b5e">${imageHtml}<p style="color:#527a3e;text-transform:uppercase;letter-spacing:.16em">Daryl &amp; Cham · Wedding RSVP</p><h1 style="font-family:Georgia,serif;font-weight:normal">Thank you, ${escapeHtml(rsvp.full_name)}.</h1><p>${escapeHtml(guestMessage)}</p><p><strong>Your response:</strong> ${attendingLabel}</p>${guestDetails}<p style="margin-top:28px">March 7, 2027<br />Oasis Manila</p></div>`;
  const text = [
    `Thank you, ${rsvp.full_name}.`,
    guestMessage,
    `Your response: ${attendingLabel}.`,
    rsvp.attending === "yes" ? `Party size: ${rsvp.guest_count}.` : "",
    guestNames.length ? `Additional guests: ${guestNames.join(", ")}.` : "",
    "March 7, 2027 · Oasis Manila"
  ]
    .filter(Boolean)
    .join("\n\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey
    },
    body: JSON.stringify({
      from: sender,
      to: [rsvp.email],
      subject: confirmationSubject,
      html,
      text,
      ...(confirmationImage
        ? {
            attachments: [
              {
                filename: "RSVPEmailResponse.png",
                content: confirmationImage.toString("base64"),
                content_type: "image/png",
                content_id: imageContentId
              }
            ]
          }
        : {})
    })
  });

  if (!response.ok) {
    const details = (await response.text()).slice(0, 500);
    throw new Error(`Resend returned ${response.status}: ${details}`);
  }
}

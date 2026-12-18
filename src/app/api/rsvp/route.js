import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import connectToDatabase from "@/lib/mongodb";
import normalizeGuestName from "@/lib/normalizeGuestName";
import Guest from "@/models/Guest";
import RSVP from "@/models/RSVP";

export const runtime = "nodejs";

export async function GET(request) {
  const name = new URL(request.url).searchParams.get("name")?.trim() || "";
  if (!name || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const guest = await Guest.findOne({
      normalized_name: normalizeGuestName(name)
    })
      .select("full_name allowed_seats is_comming_only rsvp_id")
      .lean();

    if (!guest) {
      return NextResponse.json(
        {
          error:
            "We couldn't find your name on the guest list. Check the spelling or contact us."
        },
        { status: 404 }
      );
    }

    if (guest.rsvp_id || (await RSVP.exists({ guest_id: guest._id }))) {
      return NextResponse.json(
        {
          alreadyResponded: true,
          error: "Your RSVP is already recorded. Your reservation is confirmed."
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      ok: true,
      full_name: guest.full_name,
      allowed_seats: guest.allowed_seats,
      is_comming_only: guest.is_comming_only
    });
  } catch (error) {
    console.error("Guest lookup failed:", error);
    return NextResponse.json(
      {
        error: "Unable to check your reservation right now. Please try again."
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json(
      { error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const fullName =
    typeof payload.full_name === "string" ? payload.full_name.trim() : "";
  const attending = payload.attending;
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const guestCount = Number(payload.guest_count ?? 1);
  const guestNames = Array.isArray(payload.guest_names)
    ? payload.guest_names
    : [];

  if (!fullName || fullName.length > 120) {
    return NextResponse.json(
      { error: "Please provide a valid full name." },
      { status: 400 }
    );
  }
  if (!["yes", "no", "maybe"].includes(attending)) {
    return NextResponse.json(
      { error: "Please select a valid attendance response." },
      { status: 400 }
    );
  }
  if (!email || email.length > 254) {
    return NextResponse.json(
      { error: "Please provide your email address." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
    return NextResponse.json(
      { error: "Guest count must be between 1 and 10." },
      { status: 400 }
    );
  }
  if (
    guestNames.some((name) => typeof name !== "string" || name.length > 120)
  ) {
    return NextResponse.json(
      { error: "Guest names must be valid text." },
      { status: 400 }
    );
  }
  const normalizedGuestNames = guestNames
    .map((name) => name.trim())
    .filter(Boolean);
  if (
    attending === "yes" &&
    normalizedGuestNames.length !== Math.max(0, guestCount - 1)
  ) {
    return NextResponse.json(
      { error: "Please provide the name of each additional guest." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const guest = await Guest.findOne({
      normalized_name: normalizeGuestName(fullName)
    });

    if (!guest) {
      return NextResponse.json(
        {
          error:
            "We couldn't find your name on the guest list. Check the spelling or contact us."
        },
        { status: 404 }
      );
    }

    if (guest.rsvp_id || (await RSVP.exists({ guest_id: guest._id }))) {
      return NextResponse.json(
        {
          alreadyResponded: true,
          error: "Your RSVP is already recorded. Your reservation is confirmed."
        },
        { status: 409 }
      );
    }

    if (guest.is_comming_only && attending === "no") {
      return NextResponse.json(
        { error: "This invitation requires an attending response." },
        { status: 400 }
      );
    }

    const seatLimit = Math.max(1, guest.allowed_seats);
    if (attending !== "no" && guestCount > seatLimit) {
      return NextResponse.json(
        {
          error: `Your invitation is for up to ${seatLimit} guest(s).`
        },
        { status: 400 }
      );
    }

    const rsvp = await RSVP.create({
      guest_id: guest._id,
      full_name: fullName,
      email: email || null,
      phone:
        typeof payload.phone === "string"
          ? payload.phone.trim().slice(0, 40) || null
          : null,
      attending,
      guest_count: guestCount,
      meal_choice:
        typeof payload.meal_choice === "string"
          ? payload.meal_choice.slice(0, 40) || null
          : null,
      guest_names:
        attending === "yes" ? normalizedGuestNames : [],
      message:
        typeof payload.message === "string"
          ? payload.message.trim().slice(0, 2000) || null
          : null
    });
    try {
      await Guest.updateOne(
        { _id: guest._id },
        { $set: { rsvp_id: rsvp._id } }
      );
    } catch (error) {
      console.error("RSVP saved, but guest registry update failed:", error);
    }

    let emailSent = false;
    try {
      emailSent = await sendRsvpEmails(rsvp);
    } catch (error) {
      console.error("RSVP saved, but email delivery failed:", error);
    }
    return NextResponse.json(
      { ok: true, id: rsvp.id, emailSent },
      { status: 201 }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          alreadyResponded: true,
          error: "Your RSVP is already recorded. Your reservation is confirmed."
        },
        { status: 409 }
      );
    }
    console.error("RSVP submission failed:", error);
    return NextResponse.json(
      { error: "Unable to save your RSVP right now. Please try again." },
      { status: 500 }
    );
  }
}

async function sendResendEmail({
  apiKey,
  from,
  to,
  subject,
  html,
  text,
  key,
  attachments
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      text,
      ...(attachments ? { attachments } : {})
    })
  });

  if (!response.ok) {
    const details = (await response.text()).slice(0, 500);
    throw new Error(`Resend returned ${response.status}: ${details}`);
  }
}

async function sendRsvpEmails(rsvp) {
  const { RESEND_API_KEY, COUPLE_EMAIL, FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FROM_EMAIL) {
    console.error(
      "RSVP saved, but Resend is not configured. Set RESEND_API_KEY and FROM_EMAIL."
    );
    return false;
  }

  const escapeHtml = (value) =>
    String(value ?? "—").replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]
    );
  const attendingLabel = {
    yes: "Attending",
    no: "Not attending",
    maybe: "Maybe"
  }[rsvp.attending];
  const sender = FROM_EMAIL.includes("<")
    ? FROM_EMAIL
    : `Daryl & Cham <${FROM_EMAIL}>`;
  const rsvpId = rsvp._id.toString();
  const safeGuestName = rsvp.full_name.replace(/[\r\n]+/g, " ");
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
    maybe: "We have received your response and noted that your plans are not yet certain."
  }[rsvp.attending];
  const confirmationSubject =
    rsvp.attending === "yes"
      ? "Your wedding RSVP is confirmed"
      : "We received your wedding RSVP";
  const confirmationImageCid = "rsvp-email-response";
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
  const confirmationImageHtml = confirmationImage
    ? `<img src="cid:${confirmationImageCid}" alt="RSVP confirmed — thank you for joining Daryl and Cham" width="600" style="display:block;width:100%;max-width:600px;height:auto;margin:0 auto 24px;border:0" />`
    : "";
  const confirmationHtml = `<div style="font-family:Arial,sans-serif;color:#344c3d;max-width:600px;margin:32px auto;padding:32px;background:#fffdf7;border-top:3px solid #b89b5e">${confirmationImageHtml}<p style="color:#527a3e;text-transform:uppercase;letter-spacing:.16em">Daryl &amp; Cham · Wedding RSVP</p><h1 style="font-family:Georgia,serif;font-weight:normal">Thank you, ${escapeHtml(rsvp.full_name)}.</h1><p>${escapeHtml(guestMessage)}</p><p><strong>Your response:</strong> ${attendingLabel}</p>${guestDetails}<p style="margin-top:28px">March 7, 2027<br />Oasis Manila</p></div>`;
  const confirmationText = [
    `Thank you, ${rsvp.full_name}.`,
    guestMessage,
    `Your response: ${attendingLabel}.`,
    rsvp.attending === "yes" ? `Party size: ${rsvp.guest_count}.` : "",
    guestNames.length ? `Additional guests: ${guestNames.join(", ")}.` : "",
    "March 7, 2027 · Oasis Manila"
  ]
    .filter(Boolean)
    .join("\n\n");

  const emailTasks = [
    sendResendEmail({
      apiKey: RESEND_API_KEY,
      from: sender,
      to: rsvp.email,
      subject: confirmationSubject,
      html: confirmationHtml,
      text: confirmationText,
      key: `rsvp-confirmation-${rsvpId}`,
      ...(confirmationImage
        ? {
            attachments: [
              {
                filename: "RSVPEmailResponse.png",
                content: confirmationImage.toString("base64"),
                content_type: "image/png",
                content_id: confirmationImageCid
              }
            ]
          }
        : {})
    })
  ];

  if (COUPLE_EMAIL) {
    const submittedAt = rsvp.createdAt.toLocaleString("en-PH", {
      timeZone: "Asia/Manila",
      dateStyle: "long",
      timeStyle: "short"
    });
    const rows = [
      ["Name", rsvp.full_name],
      ["Email", rsvp.email],
      ["Phone", rsvp.phone],
      ["Attending", attendingLabel],
      ["Guests", rsvp.guest_count],
      ["Meal", rsvp.meal_choice],
      ["Guest names", guestNames.join(", ")],
      ["Message", rsvp.message],
      ["Submitted", submittedAt]
    ]
      .map(
        ([label, value]) =>
          `<tr><td style="padding:8px;border-bottom:1px solid #e3e9de">${escapeHtml(label)}</td><td style="padding:8px;border-bottom:1px solid #e3e9de">${escapeHtml(value)}</td></tr>`
      )
      .join("");

    emailTasks.push(
      sendResendEmail({
        apiKey: RESEND_API_KEY,
        from: sender,
        to: COUPLE_EMAIL,
        subject: `New RSVP from ${safeGuestName} - ${attendingLabel}`,
        html: `<div style="font-family:Arial,sans-serif;color:#344c3d;max-width:600px;margin:32px auto;padding:32px;border-top:3px solid #b89b5e"><p style="color:#527a3e;text-transform:uppercase;letter-spacing:.16em">Wedding RSVP</p><h1 style="font-family:Georgia,serif;font-weight:normal">New response received</h1><table style="width:100%;border-collapse:collapse">${rows}</table><p style="text-align:center;color:#85a872">Daryl &amp; Cham · March 7, 2027 · Oasis Manila</p></div>`,
        text: `${rsvp.full_name} · ${attendingLabel}\nEmail: ${rsvp.email}\nPhone: ${rsvp.phone || "—"}\nParty size: ${rsvp.guest_count}\nMeal: ${rsvp.meal_choice || "—"}\nAdditional guests: ${guestNames.join(", ") || "—"}\nMessage: ${rsvp.message || "—"}\nSubmitted: ${submittedAt}`,
        key: `rsvp-admin-notification-${rsvpId}`
      })
    );
  }

  const results = await Promise.allSettled(emailTasks);
  results.forEach((result) => {
    if (result.status === "rejected") {
      console.error("RSVP saved, but a Resend email failed:", result.reason);
    }
  });

  return results[0].status === "fulfilled";
}

import { NextResponse } from "next/server";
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
      .select("full_name allowed_seats rsvp_id")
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
      allowed_seats: guest.allowed_seats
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
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
      guest_names: guestNames.map((name) => name.trim()).filter(Boolean),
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

    try {
      await sendNotification(rsvp);
    } catch (error) {
      console.error("RSVP saved, but notification delivery failed:", error);
    }
    return NextResponse.json({ ok: true, id: rsvp.id }, { status: 201 });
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

async function sendNotification(rsvp) {
  const { RESEND_API_KEY, COUPLE_EMAIL, FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !COUPLE_EMAIL || !FROM_EMAIL) return;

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
    ["Guest names", rsvp.guest_names?.join(", ")],
    ["Message", rsvp.message],
    ["Submitted", submittedAt]
  ]
    .map(
      ([label, value]) =>
        `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`
    )
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: `Wedding RSVP <${FROM_EMAIL}>`,
      to: [COUPLE_EMAIL],
      subject: `New RSVP from ${rsvp.full_name} - ${attendingLabel}`,
      html: `<div style="font-family:Georgia,serif;color:#2b4220;max-width:560px;margin:40px auto;padding:32px;border-top:3px solid #b89b5e"><p style="color:#b89b5e;text-transform:uppercase;letter-spacing:.18em">Wedding RSVP</p><h2>New Response Received</h2><table style="width:100%;border-collapse:collapse">${rows}</table><p style="text-align:center;color:#85a872">Daryl &amp; Cham · March 7, 2027 · Oasis Manila</p></div>`
    })
  });

  if (!response.ok) {
    console.error(
      "RSVP saved, but Resend notification failed:",
      await response.text()
    );
  }
}

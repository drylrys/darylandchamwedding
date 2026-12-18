import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminSession";
import RSVP from "@/models/RSVP";
import sendRsvpConfirmationEmail from "@/lib/sendRsvpConfirmationEmail";

export const runtime = "nodejs";

function hasAdminSession(request) {
  return isValidAdminSession(
    request.cookies.get(ADMIN_SESSION_COOKIE)?.value
  );
}

function invalidId(id) {
  return !mongoose.Types.ObjectId.isValid(id);
}

export async function POST(request, { params }) {
  if (!hasAdminSession(request)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { id } = await params;
  if (invalidId(id)) {
    return NextResponse.json({ error: "Invalid reservation ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const reservation = await RSVP.findById(id);
    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found." },
        { status: 404 }
      );
    }

    await sendRsvpConfirmationEmail(
      reservation,
      `admin-rsvp-resend-${reservation._id.toString()}-${randomUUID()}`
    );

    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin RSVP email resend failed:", error);
    return NextResponse.json(
      { error: "Unable to resend the RSVP email." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function PATCH(request, { params }) {
  if (!hasAdminSession(request)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { id } = await params;
  if (invalidId(id)) {
    return NextResponse.json({ error: "Invalid reservation ID." }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const reservation = await RSVP.findByIdAndUpdate(
      id,
      { $set: { attending: "no" } },
      { new: true, runValidators: true }
    ).select("_id attending");

    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok: true, reservation: { id: reservation._id.toString(), attending: "no" } },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin RSVP status update failed:", error);
    return NextResponse.json(
      { error: "Unable to update the reservation status." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

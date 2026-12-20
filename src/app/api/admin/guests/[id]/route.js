import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import normalizeGuestName from "@/lib/normalizeGuestName";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminSession";
import Guest from "@/models/Guest";
import RSVP from "@/models/RSVP";

export const runtime = "nodejs";

export async function PATCH(request, { params }) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isValidAdminSession(token)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { error: "Invalid guest ID." },
      { status: 400 }
    );
  }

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

  if (["yes", "no"].includes(payload.attending)) {
    try {
      await connectToDatabase();
      const guest = await Guest.findById(id).select("_id full_name rsvp_id");

      if (!guest) {
        return NextResponse.json(
          { error: "Guest not found." },
          { status: 404 }
        );
      }

      let reservation = guest.rsvp_id
        ? await RSVP.findById(guest.rsvp_id)
        : null;
      if (!reservation) {
        reservation = await RSVP.findOne({ guest_id: guest._id });
      }

      if (reservation) {
        reservation.attending = payload.attending;
        await reservation.save();
      } else {
        reservation = await RSVP.create({
          guest_id: guest._id,
          full_name: guest.full_name,
          email: null,
          attending: payload.attending,
          guest_count: 1,
          guest_names: []
        });
      }

      await Guest.updateOne(
        { _id: guest._id },
        {
          $set: {
            rsvp_id: reservation._id,
            admin_marked_not_attending: false
          }
        }
      );

      return NextResponse.json(
        {
          ok: true,
          reservation: {
            id: reservation._id.toString(),
            attending: reservation.attending
          }
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (error) {
      console.error("Admin guest attendance update failed:", error);
      return NextResponse.json(
        { error: "Unable to update the guest attendance." },
        { status: 500, headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  const fullName =
    typeof payload.full_name === "string"
      ? payload.full_name.trim().replace(/\s+/g, " ")
      : "";
  const allowedSeats = Number(payload.allowed_seats);
  if (!fullName || fullName.length > 120) {
    return NextResponse.json(
      { error: "Please provide a guest name up to 120 characters." },
      { status: 400 }
    );
  }
  if (
    !Number.isInteger(allowedSeats) ||
    allowedSeats < 0 ||
    allowedSeats > 10
  ) {
    return NextResponse.json(
      { error: "Allowed seats must be a whole number from 0 to 10." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const guest = await Guest.findByIdAndUpdate(
      id,
      {
        $set: {
          full_name: fullName,
          normalized_name: normalizeGuestName(fullName),
          allowed_seats: allowedSeats,
          is_comming_only: payload.is_comming_only === true
        }
      },
      { new: true, runValidators: true }
    ).select("full_name allowed_seats is_comming_only rsvp_id");

    if (!guest) {
      return NextResponse.json(
        { error: "Guest not found." },
        { status: 404 }
      );
    }

    if (guest.rsvp_id) {
      try {
        await RSVP.updateOne(
          { _id: guest.rsvp_id },
          { $set: { full_name: guest.full_name } }
        );
      } catch (error) {
        console.error("Guest updated, but RSVP name sync failed:", error);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        guest: {
          id: guest._id.toString(),
          full_name: guest.full_name,
          allowed_seats: guest.allowed_seats,
          is_comming_only: Boolean(guest.is_comming_only),
          has_responded: Boolean(guest.rsvp_id)
        }
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A guest with that name is already on the list." },
        { status: 409 }
      );
    }
    console.error("Admin guest update failed:", error);
    return NextResponse.json(
      { error: "Unable to update this guest." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function DELETE(request, { params }) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isValidAdminSession(token)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { error: "Invalid guest ID." },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const guest = await Guest.findById(id).select("_id rsvp_id");
    if (!guest) {
      return NextResponse.json(
        { error: "Guest not found." },
        { status: 404 }
      );
    }

    const reservationFilter = guest.rsvp_id
      ? { $or: [{ _id: guest.rsvp_id }, { guest_id: guest._id }] }
      : { guest_id: guest._id };
    const { deletedCount } = await RSVP.deleteMany(reservationFilter);
    await Guest.deleteOne({ _id: guest._id });

    return NextResponse.json(
      { ok: true, reservationsDeleted: deletedCount },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin guest delete failed:", error);
    return NextResponse.json(
      { error: "Unable to delete this guest." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

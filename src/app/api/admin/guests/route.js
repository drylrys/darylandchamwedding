import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import normalizeGuestName from "@/lib/normalizeGuestName";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminSession";
import Guest from "@/models/Guest";
import RSVP from "@/models/RSVP";

export const runtime = "nodejs";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasAdminSession(request) {
  return isValidAdminSession(
    request.cookies.get(ADMIN_SESSION_COOKIE)?.value
  );
}

export async function GET(request) {
  if (!hasAdminSession(request)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const searchParams = new URL(request.url).searchParams;
  const search = (searchParams.get("q") || "").trim().slice(0, 100);
  const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const limit = 25;
  const filter = {};
  const sortFields = {
    name: "full_name",
    seats: "allowed_seats",
    status: "rsvp_id",
    attendance: "is_comming_only",
    created: "_id"
  };
  const requestedSort = searchParams.get("sort");
  const sortField = Object.hasOwn(sortFields, requestedSort)
    ? sortFields[requestedSort]
    : "full_name";
  const sortDirection = searchParams.get("direction") === "desc" ? -1 : 1;
  const sort =
    sortField === "_id"
      ? { _id: sortDirection }
      : sortField === "full_name"
        ? { full_name: sortDirection, _id: 1 }
        : { [sortField]: sortDirection, full_name: 1, _id: 1 };

  if (search) filter.full_name = new RegExp(escapeRegex(search), "i");

  try {
    await connectToDatabase();
    const [guests, total] = await Promise.all([
      Guest.find(filter)
        .select(
          "full_name allowed_seats is_comming_only admin_marked_not_attending rsvp_id createdAt updatedAt"
        )
        .populate({
          path: "rsvp_id",
          select:
            "attending guest_count guest_names email phone meal_choice message createdAt",
          model: RSVP
        })
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Guest.countDocuments(filter)
    ]);

    return NextResponse.json(
      {
        guests: guests.map((guest) => {
          const reservation =
            guest.rsvp_id && typeof guest.rsvp_id === "object"
              ? guest.rsvp_id
              : null;

          return {
            id: guest._id.toString(),
            full_name: guest.full_name,
            allowed_seats: guest.allowed_seats,
            is_comming_only: Boolean(guest.is_comming_only),
            has_responded: Boolean(guest.rsvp_id),
            reservation_status:
              reservation?.attending ||
              (guest.admin_marked_not_attending ? "no" : null) ||
              (guest.rsvp_id ? "responded" : "pending"),
            admin_marked_not_attending: Boolean(
              guest.admin_marked_not_attending
            ),
            reservation: reservation
              ? {
                  id: reservation._id.toString(),
                  attending: reservation.attending,
                  guest_count: reservation.guest_count,
                  guest_names: reservation.guest_names || [],
                  email: reservation.email,
                  phone: reservation.phone,
                  meal_choice: reservation.meal_choice,
                  message: reservation.message,
                  submitted_at: reservation.createdAt?.toISOString() || null
                }
              : null,
            created_at:
              guest.createdAt?.toISOString() ||
              guest._id.getTimestamp().toISOString(),
            updated_at: guest.updatedAt?.toISOString() || null
          };
        }),
        total,
        page,
        pageCount: Math.max(1, Math.ceil(total / limit))
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin guest list query failed:", error);
    return NextResponse.json(
      { error: "Unable to load the guest list." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request) {
  if (!hasAdminSession(request)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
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

  const fullName =
    typeof payload.full_name === "string"
      ? payload.full_name.trim().replace(/\s+/g, " ")
      : "";
  const allowedSeats = Number(payload.allowed_seats);
  const isCommingOnly = payload.is_comming_only === true;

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
    const guest = await Guest.create({
      full_name: fullName,
      normalized_name: normalizeGuestName(fullName),
      allowed_seats: allowedSeats,
      is_comming_only: isCommingOnly
    });

    return NextResponse.json(
      {
        ok: true,
        guest: {
          id: guest._id.toString(),
          full_name: guest.full_name,
          allowed_seats: guest.allowed_seats,
          is_comming_only: guest.is_comming_only,
          has_responded: false
        }
      },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A guest with that name is already on the list." },
        { status: 409 }
      );
    }
    console.error("Admin guest create failed:", error);
    return NextResponse.json(
      { error: "Unable to create this guest." },
      { status: 500 }
    );
  }
}

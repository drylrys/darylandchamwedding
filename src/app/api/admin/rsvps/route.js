import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminSession";
import RSVP from "@/models/RSVP";

export const runtime = "nodejs";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(request) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isValidAdminSession(token)) {
    return NextResponse.json(
      { error: "Admin sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const searchParams = new URL(request.url).searchParams;
  const search = (searchParams.get("q") || "").trim().slice(0, 100);
  const attendance = searchParams.get("attendance") || "all";
  const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const limit = 25;
  const filter = {};

  if (["yes", "no", "maybe"].includes(attendance)) {
    filter.attending = attendance;
  }

  if (search) {
    const pattern = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { full_name: pattern },
      { email: pattern },
      { phone: pattern }
    ];
  }

  try {
    await connectToDatabase();
    const [records, total] = await Promise.all([
      RSVP.find(filter)
        .select(
          "full_name email phone attending guest_count meal_choice guest_names message createdAt"
        )
        .sort({ createdAt: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      RSVP.countDocuments(filter)
    ]);

    const rsvps = records.map((record) => ({
      id: record._id.toString(),
      full_name: record.full_name,
      email: record.email,
      phone: record.phone,
      attending: record.attending,
      guest_count: record.guest_count,
      meal_choice: record.meal_choice,
      guest_names: record.guest_names || [],
      message: record.message,
      created_at: record.createdAt?.toISOString() || null
    }));

    return NextResponse.json(
      {
        rsvps,
        total,
        page,
        pageCount: Math.max(1, Math.ceil(total / limit))
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin RSVP query failed:", error);
    return NextResponse.json(
      { error: "Unable to load reservations." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

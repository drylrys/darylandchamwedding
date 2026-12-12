import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminSession";
import createGuestWorkbook from "@/lib/createGuestWorkbook";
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
  const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const limit = 25;
  const filter = { attending: "yes" };

  if (search) {
    const pattern = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { full_name: pattern },
      { email: pattern },
      { phone: pattern },
      { guest_names: pattern }
    ];
  }

  try {
    await connectToDatabase();

    if (searchParams.get("format") === "xlsx") {
      const parties = await RSVP.find(filter)
        .select("full_name guest_count guest_names createdAt")
        .sort({ full_name: 1, _id: 1 })
        .lean();
      const workbook = createGuestWorkbook(parties);

      return new NextResponse(workbook, {
        headers: {
          "Cache-Control": "no-store",
          "Content-Disposition": 'attachment; filename="confirmed-guests.xlsx"',
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
      });
    }

    const [summaryResult, parties, total] = await Promise.all([
      RSVP.aggregate([
        {
          $group: {
            _id: null,
            confirmedRsvps: {
              $sum: { $cond: [{ $eq: ["$attending", "yes"] }, 1, 0] }
            },
            confirmedPeople: {
              $sum: {
                $cond: [
                  { $eq: ["$attending", "yes"] },
                  { $ifNull: ["$guest_count", 1] },
                  0
                ]
              }
            },
            companions: {
              $sum: {
                $cond: [
                  { $eq: ["$attending", "yes"] },
                  {
                    $max: [
                      { $subtract: [{ $ifNull: ["$guest_count", 1] }, 1] },
                      0
                    ]
                  },
                  0
                ]
              }
            },
            maybeRsvps: {
              $sum: { $cond: [{ $eq: ["$attending", "maybe"] }, 1, 0] }
            },
            maybePeople: {
              $sum: {
                $cond: [
                  { $eq: ["$attending", "maybe"] },
                  { $ifNull: ["$guest_count", 1] },
                  0
                ]
              }
            },
            declinedRsvps: {
              $sum: { $cond: [{ $eq: ["$attending", "no"] }, 1, 0] }
            }
          }
        }
      ]),
      RSVP.find(filter)
        .select("full_name guest_count guest_names createdAt")
        .sort({ full_name: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      RSVP.countDocuments(filter)
    ]);

    const summary = summaryResult[0] || {
      confirmedRsvps: 0,
      confirmedPeople: 0,
      companions: 0,
      maybeRsvps: 0,
      maybePeople: 0,
      declinedRsvps: 0
    };

    return NextResponse.json(
      {
        summary,
        total,
        page,
        pageCount: Math.max(1, Math.ceil(total / limit)),
        parties: parties.map((party) => ({
          id: party._id.toString(),
          full_name: party.full_name,
          guest_count: party.guest_count || 1,
          guest_names: party.guest_names || [],
          created_at: party.createdAt?.toISOString() || null
        }))
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Guest count query failed:", error);
    return NextResponse.json(
      { error: "Unable to load guest counts." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

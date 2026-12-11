import { readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import mongoose from "mongoose";

nextEnv.loadEnvConfig(process.cwd());

const guests = JSON.parse(
  await readFile(new URL("../data/guest-list.json", import.meta.url), "utf8")
);

function normalizeName(name) {
  return name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}

async function seedGuests() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured.");

  await mongoose.connect(uri);
  const guestCollection = mongoose.connection.collection("guests");
  const rsvpCollection = mongoose.connection.collection("rsvps");

  await guestCollection.createIndex({ normalized_name: 1 }, { unique: true });
  await guestCollection.bulkWrite(
    guests.map((guest) => ({
      updateOne: {
        filter: { normalized_name: normalizeName(guest.full_name) },
        update: {
          $set: { ...guest, normalized_name: normalizeName(guest.full_name) },
          $setOnInsert: { rsvp_id: null }
        },
        upsert: true
      }
    }))
  );

  const guestRecords = await guestCollection.find({}).toArray();
  const guestsByName = new Map(
    guestRecords.map((guest) => [guest.normalized_name, guest])
  );
  const priorResponses = await rsvpCollection
    .find({ full_name: { $type: "string" }, guest_id: { $exists: false } })
    .sort({ createdAt: 1, _id: 1 })
    .toArray();
  const linkedGuests = new Set();

  for (const response of priorResponses) {
    const guest = guestsByName.get(normalizeName(response.full_name));
    if (!guest || linkedGuests.has(guest._id.toString())) continue;

    await rsvpCollection.updateOne(
      { _id: response._id, guest_id: { $exists: false } },
      { $set: { guest_id: guest._id } }
    );
    await guestCollection.updateOne(
      { _id: guest._id },
      { $set: { rsvp_id: response._id } }
    );
    linkedGuests.add(guest._id.toString());
  }

  await rsvpCollection.createIndex(
    { guest_id: 1 },
    { unique: true, sparse: true }
  );
  console.info(
    `Seeded ${guests.length} guests and linked ${linkedGuests.size} existing RSVPs.`
  );
}

seedGuests()
  .catch((error) => {
    console.error("Guest migration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });

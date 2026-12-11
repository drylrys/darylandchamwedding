# Daryl & Cham Wedding App

This Next.js app serves the wedding site and its API. RSVP submissions use `POST /api/rsvp` and are stored in MongoDB with Mongoose.

Requires Node.js 20.19 or newer. Copy `.env.example` to `.env.local`, configure `MONGODB_URI`, then run:

```bash
npm install
npm run dev
```

Edit the guest names and `allowed_seats` in `src/data/guest-list.json`, then run `npm run db:seed:guests` to add or update the guest list and link any existing matching RSVP records. The migration is safe to rerun. Replace the example names in the JSON file with the actual invitee list before using the RSVP form.

Set `ADMIN_PASSWORD` and a long random `ADMIN_SESSION_SECRET` to enable the private reservations dashboard at `/admin/reservations`. Add both to Vercel's Environment Variables for production.

Optional Resend credentials enable email notifications. The app and API are deployed together; no separate backend service or frontend API URL is needed.

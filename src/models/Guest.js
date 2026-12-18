import mongoose from "mongoose";

const guestSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true, trim: true, maxlength: 120 },
    normalized_name: { type: String, required: true, unique: true },
    allowed_seats: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
      default: 1
    },
    is_comming_only: { type: Boolean, default: false },
    admin_marked_not_attending: { type: Boolean, default: false },
    rsvp_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RSVP",
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.models.Guest || mongoose.model("Guest", guestSchema);

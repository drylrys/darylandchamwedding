import mongoose from "mongoose";

const rsvpSchema = new mongoose.Schema(
  {
    guest_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guest",
      required: true
    },
    full_name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, default: null, trim: true, maxlength: 254 },
    phone: { type: String, default: null, trim: true, maxlength: 40 },
    attending: { type: String, required: true, enum: ["yes", "no", "maybe"] },
    guest_count: { type: Number, required: true, min: 1, max: 10, default: 1 },
    meal_choice: { type: String, default: null, maxlength: 40 },
    guest_names: { type: [String], default: null },
    message: { type: String, default: null, maxlength: 2000 }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

rsvpSchema.index({ createdAt: -1 });
rsvpSchema.index({ guest_id: 1 }, { unique: true, sparse: true });

const existingRsvpModel = mongoose.models.RSVP;
if (existingRsvpModel?.schema.path("email")?.options.required) {
  delete mongoose.models.RSVP;
}

export default mongoose.models.RSVP || mongoose.model("RSVP", rsvpSchema);

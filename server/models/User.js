import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, enum: ["patient", "therapist"], default: "patient" },
  specialty: String, // only for therapists
  profile: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);

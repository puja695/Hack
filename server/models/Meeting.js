import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  therapistId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: Date,
  notes: String,
});

export default mongoose.model("Meeting", meetingSchema);

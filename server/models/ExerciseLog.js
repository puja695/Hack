import mongoose from "mongoose";

const exerciseLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  exercise: String,
  reps: Number,
  correct: Boolean,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("ExerciseLog", exerciseLogSchema);

import User from "./models/User.js";
import ExerciseLog from "./models/ExerciseLog.js";
import Donation from "./models/Donation.js";
import Meeting from "./models/Meeting.js";

export const seedData = async () => {
  const users = await User.find();
  if (users.length > 0) {
    console.log("⚡ Sample data already exists, skipping seed...");
    return;
  }

  console.log("🌱 Seeding mock data...");

  // Sample therapists
  const therapists = await User.insertMany([
    { name: "Dr. Sarah Lee", email: "sarah@rehab.com", role: "therapist", specialty: "Physiotherapy", profile: "/src/assets/profile.jpg" },
    { name: "Dr. Rajesh Kumar", email: "rajesh@rehab.com", role: "therapist", specialty: "Neuro Rehab", profile: "/src/assets/profile.jpg" },
    { name: "Dr. Emily Wong", email: "emily@rehab.com", role: "therapist", specialty: "ADHD & Cognitive Therapy", profile: "/src/assets/profile.jpg" },
  ]);

  // Sample patients
  const patients = await User.insertMany([
    { name: "Alex Patient", email: "alex@rehab.com", role: "patient", profile: "/src/assets/profile.jpg" },
    { name: "Maria Gomez", email: "maria@rehab.com", role: "patient", profile: "/src/assets/profile.jpg" },
  ]);

  // Sample exercise logs
  await ExerciseLog.insertMany([
    { userId: patients[0]._id, exercise: "Squats", reps: 20, correct: true },
    { userId: patients[0]._id, exercise: "Arm Raises", reps: 15, correct: true },
    { userId: patients[1]._id, exercise: "Neck Tilts", reps: 10, correct: false },
  ]);

  // Sample donations
  await Donation.insertMany([
    { name: "John Donor", email: "john@donor.com", amount: 50 },
    { name: "Alice Supporter", email: "alice@donor.com", amount: 100 },
  ]);

  // Sample meeting
  await Meeting.insertMany([
    {
      patientId: patients[0]._id,
      therapistId: therapists[0]._id,
      date: new Date(),
      notes: "Initial consultation scheduled",
    },
  ]);

  console.log("✅ Mock data seeded successfully!");
};

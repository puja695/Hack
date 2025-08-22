// server/server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import mongoose from "mongoose";

import User from "./models/User.js";
import ExerciseLog from "./models/ExerciseLog.js";
import Donation from "./models/Donation.js";
import Meeting from "./models/Meeting.js";
import { seedData } from "./seed.js";

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "supersecret_demo_only";
const MONGO_URI = process.env.MONGO_URI;

// ---------------- Helpers ----------------
function generateToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    JWT_SECRET,
    { expiresIn: "2d" }
  );
}

function auth(requiredRole = null) {
  return (req, res, next) => {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: "No token" });
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      req.user = payload;
      if (requiredRole && payload.role !== requiredRole) {
        return res.status(403).json({ error: "Forbidden" });
      }
      next();
    } catch (e) {
      return res.status(401).json({ error: "Invalid token" });
    }
  };
}

// ---------------- Auth Routes ----------------
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Invalid credentials" });
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: "Invalid credentials" });
  const token = generateToken(user);
  res.json({
    token,
    user: { id: user._id, email: user.email, role: user.role, name: user.name },
  });
});

app.post("/api/auth/signup", async (req, res) => {
  const { email, password, name, role } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });
  if (role && !["patient", "therapist"].includes(role))
    return res.status(400).json({ error: "invalid role" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "email in use" });
  const user = await User.create({
    email,
    passwordHash: bcrypt.hashSync(password, 8),
    role: role || "patient",
    name: name || email.split("@")[0],
  });
  res.json({ ok: true, id: user._id });
});

// ---------------- Patient Endpoints ----------------
app.post("/api/progress/log", auth("patient"), async (req, res) => {
  const { exercise, attempted, dietChecked, scheduleChecked, videoWatched } =
    req.body;
  const entry = await ExerciseLog.create({
    userId: req.user.id,
    exercise,
    reps: attempted ? 1 : 0,
    correct: attempted,
    dietChecked,
    scheduleChecked,
    videoWatched,
  });
  res.json({ ok: true, entry });
});

app.get("/api/progress/me", auth("patient"), async (req, res) => {
  const entries = await ExerciseLog.find({ userId: req.user.id });
  res.json(entries);
});

// ---------------- Therapist Endpoints ----------------
app.get("/api/progress/all", auth("therapist"), async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const patients = await User.find({ role: "patient" });

  const rows = await Promise.all(
    patients.map(async (p) => {
      const todays = await ExerciseLog.find({
        userId: p._id,
        createdAt: { $gte: new Date(today) },
      });
      return {
        patientId: p._id,
        patientName: p.name,
        date: today,
        exercisesAttempted: todays.length,
        dietChecked: todays.some((t) => t.dietChecked),
        scheduleChecked: todays.some((t) => t.scheduleChecked),
        videoWatched: todays.some((t) => t.videoWatched),
      };
    })
  );
  res.json(rows);
});

// ---------------- Diet & Schedule (optional) ----------------
app.post("/api/diet/set", auth("therapist"), async (req, res) => {
  const { patientId, plan } = req.body;
  await User.findByIdAndUpdate(patientId, { dietPlan: plan });
  res.json({ ok: true });
});

app.get("/api/diet/get/:patientId", auth(), async (req, res) => {
  const { patientId } = req.params;
  const user = await User.findById(patientId);
  res.json(user?.dietPlan || []);
});

app.post("/api/schedule/set", auth("therapist"), async (req, res) => {
  const { patientId, dates } = req.body;
  await User.findByIdAndUpdate(patientId, { schedules: dates });
  res.json({ ok: true });
});

app.get("/api/schedule/get/:patientId", auth(), async (req, res) => {
  const { patientId } = req.params;
  const user = await User.findById(patientId);
  res.json(user?.schedules || []);
});

// ---------------- Start Server ----------------
const PORT = process.env.PORT || 4000;

if (!MONGO_URI) {
  console.error("❌ Missing MONGO_URI in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected:", MONGO_URI);
    await seedData(); // auto-populate mock data
    app.listen(PORT, () => {
      console.log("🚀 Rehab AI server running on port", PORT);
    });
  })
  .catch((err) => console.error("❌ MongoDB error:", err));

// src/pages/TherapistDashboard.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

export default function TherapistDashboard() {
  const navigate = useNavigate(); // ✅ create navigate hook

  const [patients] = useState([
    { id: 1, name: "Alex Patient", profile: "/src/assets/profile.jpg" },
    { id: 2, name: "Maria Gomez", profile: "/src/assets/profile.jpg" },
    { id: 3, name: "John Doe", profile: "/src/assets/profile.jpg" },
  ]);

  // Example AI Exercise History (mock data - replace with backend later)
  const exerciseHistory = [
    { date: "Mon", reps: 15, correct: 13, incorrect: 2 },
    { date: "Tue", reps: 20, correct: 18, incorrect: 2 },
    { date: "Wed", reps: 18, correct: 15, incorrect: 3 },
    { date: "Thu", reps: 22, correct: 20, incorrect: 2 },
  ];

  const correctVsIncorrect = [
    { name: "Correct Posture", value: 66 },
    { name: "Incorrect Posture", value: 14 },
  ];
  const COLORS = ["#4CAF50", "#E91E63"];

  // ✅ logout handler
  const handleLogout = () => {
    // Clear any stored session if you add auth later
    navigate("/"); // redirect to login
  };

  return (
    <div className="min-h-screen bg-blue-50 font-[Poppins,sans-serif]">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-700">Therapist Dashboard</h1>
        <button
          onClick={handleLogout} // ✅ call logout handler
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600"
        >
          Logout
        </button>
      </header>

      {/* 🔹 Donation Marquee (Blue Theme, Internal Link) */}
      <div className="bg-blue-200 text-blue-900 py-2 text-center font-medium overflow-hidden">
        <marquee behavior="scroll" direction="left" scrollamount="6">
          💙 REHABIFY empowers recovery with AI! &nbsp; | &nbsp;
          <a href="/donate" className="underline font-semibold text-blue-800">
            Support with a Donation
          </a>
        </marquee>
      </div>

      <main className="p-6 space-y-6">
        {/* Patient List */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-blue-600 font-semibold mb-4">Patients Under Care</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {patients.map((p) => (
              <div
                key={p.id}
                className="flex items-center space-x-3 border rounded-lg p-3 hover:bg-blue-50"
              >
                <img
                  src={p.profile}
                  alt={p.name}
                  className="w-12 h-12 rounded-full border-2 border-blue-300"
                />
                <p className="font-medium text-gray-700">{p.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Overview */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-blue-600 font-semibold mb-4">Today's Patient Progress</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-100">
                <th className="p-2">Patient</th>
                <th className="p-2">Exercises Attempted</th>
                <th className="p-2">Diet Checked</th>
                <th className="p-2">Meetings Attended</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2">Alex Patient</td>
                <td className="p-2">✅ 3 Exercises</td>
                <td className="p-2">✅ Breakfast + Lunch</td>
                <td className="p-2">📅 Therapy @ 4PM</td>
              </tr>
              <tr>
                <td className="p-2">Maria Gomez</td>
                <td className="p-2">⚠️ 1 Exercise only</td>
                <td className="p-2">❌ Skipped Diet</td>
                <td className="p-2">-</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* AI Exercise History */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-blue-600 font-semibold mb-4">Exercise Reps Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={exerciseHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="reps" stroke="#1976D2" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-blue-600 font-semibold mb-4">Posture Accuracy</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={correctVsIncorrect}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {correctVsIncorrect.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}

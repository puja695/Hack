// src/pages/TherapistListTab.jsx
import { useState } from "react";

export default function TherapistListTab({ setSelectedTherapist }) {
  const [activeTab, setActiveTab] = useState("physical");

  // Therapist categories
  const categories = {
    physical: [
      { name: "Dr. Sarah Lee", specialty: "Physiotherapy", experience: "8 years" },
      { name: "Dr. Rajesh Kumar", specialty: "Neuro Rehab", experience: "12 years" },
      { name: "Dr. Emily Wong", specialty: "Orthopedic Therapy", experience: "6 years" },
      { name: "Dr. John Smith", specialty: "Speech Therapy", experience: "10 years" },
      { name: "Dr. Priya Nair", specialty: "Occupational Therapy", experience: "7 years" },
      { name: "Dr. Ahmed Khan", specialty: "Cardiac Rehab", experience: "15 years" },
      { name: "Dr. Maria Gonzalez", specialty: "Sports Therapy", experience: "9 years" },
      { name: "Dr. Li Wei", specialty: "Acupuncture & Rehab", experience: "11 years" },
      { name: "Dr. James Brown", specialty: "Cognitive Therapy", experience: "14 years" },
      { name: "Dr. Fatima Al-Sayed", specialty: "Pediatric Rehab", experience: "5 years" },
    ],
    mental: [
      { name: "Dr. Ananya Sharma", specialty: "ADHD & Attention Disorders", experience: "9 years" },
      { name: "Dr. Robert Wilson", specialty: "Depression & Anxiety Therapy", experience: "13 years" },
      { name: "Dr. Kavita Menon", specialty: "Trauma & PTSD Recovery", experience: "11 years" },
      { name: "Dr. Ethan Ross", specialty: "Mindfulness & Stress Management", experience: "8 years" },
      { name: "Dr. Naomi Tanaka", specialty: "Teen Mental Health & Counseling", experience: "9 years" },
    ],
    lifestyle: [
      { name: "Dr. Sofia Martins", specialty: "Substance Abuse & Drug Recovery", experience: "15 years" },
      { name: "Dr. Hassan Ali", specialty: "Smoking Cessation & Lung Rehab", experience: "10 years" },
      { name: "Dr. Claire Dubois", specialty: "Alcohol De-addiction & Counseling", experience: "12 years" },
      { name: "Dr. Aisha Noor", specialty: "Sleep Therapy & Insomnia Care", experience: "6 years" },
      { name: "Dr. Luca Bianchi", specialty: "Eating Disorder Recovery", experience: "7 years" },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-4xl mx-auto">
      <h2 className="text-lg font-semibold text-pink-600 mb-4">
        👩‍⚕️ Available Therapists
      </h2>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab("physical")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "physical"
              ? "bg-pink-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-pink-100"
          }`}
        >
          🏋️ Physical Rehab
        </button>
        <button
          onClick={() => setActiveTab("mental")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "mental"
              ? "bg-pink-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-pink-100"
          }`}
        >
          🧠 Mental Health
        </button>
        <button
          onClick={() => setActiveTab("lifestyle")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "lifestyle"
              ? "bg-pink-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-pink-100"
          }`}
        >
          🚭 Lifestyle Recovery
        </button>
      </div>

      {/* Therapist List */}
      <ul className="space-y-4">
        {categories[activeTab].map((t, i) => (
          <li
            key={i}
            className="p-4 border rounded-lg flex justify-between items-center hover:bg-pink-50 transition"
          >
            <div>
              <p className="font-bold">{t.name}</p>
              <p className="text-sm text-gray-600">
                {t.specialty} • {t.experience}
              </p>
            </div>
            <button
              onClick={() => setSelectedTherapist(t.name)}
              className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
            >
              Select
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

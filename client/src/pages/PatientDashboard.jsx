// src/pages/PatientDashboard.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import DietTab from "./DietTab";
import ExercisesTab from "./ExercisesTab";
import MeditationTab from "./MeditationTab";
import TherapyTab from "./TherapyTab";
import MeetingsTab from "./MeetingsTab";
import TherapistListTab from "./TherapistListTab";

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [mood, setMood] = useState("🙂");
  const [dietCompleted, setDietCompleted] = useState(0);
  const [exerciseCompleted, setExerciseCompleted] = useState(0);
  const [reminder, setReminder] = useState("");

  const user = { name: "Alex Patient", profile: "/src/assets/profile.jpg" };

  // ✅ Weekly Diet + Medicines
  const weeklyPlan = {
    Mon: { meals: ["Oats + berries", "Grilled chicken + salad", "Dal + rice + veggies"], medicine: "Vitamin D" },
    Tue: { meals: ["Idli + sambar", "Veg khichdi", "Paneer + roti + salad"], medicine: "Iron Supplement" },
    Wed: { meals: ["Smoothie + nuts", "Egg curry + rice", "Fish + veggies"], medicine: "Omega-3 Capsule" },
    Thu: { meals: ["Poha + sprouts", "Chole + rice", "Roti + dal + sabzi"], medicine: "Calcium Tablet" },
    Fri: { meals: ["Upma + chutney", "Quinoa salad", "Veg pulao + raita"], medicine: "Multivitamin" },
    Sat: { meals: ["Paratha + curd", "Pasta + veggies", "Soup + grilled tofu"], medicine: "Vitamin B12" },
    Sun: { meals: ["Dosa + sambar", "Buddha bowl", "Light khichdi"], medicine: "Probiotic" },
  };

  const todayKey = new Date().toLocaleDateString("en-US", { weekday: "short" });
  const todayPlan = weeklyPlan[todayKey] || { meals: [], medicine: "" };

  // Fake reminders for hackathon demo
  useEffect(() => {
    const reminders = [
      "💊 Time to take your supplements!",
      "🧘 Don’t forget your 5-min meditation",
      "💧 Drink a glass of water!",
    ];
    const random = reminders[Math.floor(Math.random() * reminders.length)];
    setReminder(random);
  }, [activeTab]);

  // Calculate daily wellness score
  const wellnessScore = Math.min(100, dietCompleted * 20 + exerciseCompleted * 25 + 30);

  // 🔹 Render content
  const renderContent = () => {
    switch (activeTab) {
      case "diet":
        return <DietTab />;
      case "exercises":
        return <ExercisesTab />;
      case "meditation":
        return <MeditationTab />;
      case "therapy":
        return <TherapyTab />;
      case "meetings":
        return <MeetingsTab />;
      case "therapists":
        return <TherapistListTab setSelectedTherapist={setSelectedTherapist} />;
      default:
        return (
          <div className="space-y-6 font-poppins">
            
            {/* ✅ Daily Wellness Score */}
            <div className="bg-gradient-to-r from-pink-200 to-pink-100 p-4 rounded-xl shadow text-center">
              <h2 className="font-semibold text-pink-700 mb-2">🌟 Daily Wellness Score</h2>
              <p className="text-2xl font-bold text-pink-600">{wellnessScore}/100</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div
                  className="bg-pink-500 h-3 rounded-full"
                  style={{ width: `${wellnessScore}%` }}
                ></div>
              </div>
            </div>

            {/* 🍽️ Diet Preview */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold text-pink-600 mb-2">🍽️ Today's Diet & Medicine</h2>
              <ul className="space-y-2">
                {todayPlan.meals.map((meal, i) => (
                  <li key={i}>
                    <input
                      type="checkbox"
                      className="mr-2"
                      onChange={(e) =>
                        setDietCompleted((prev) => (e.target.checked ? prev + 1 : prev - 1))
                      }
                    />{" "}
                    {meal}
                  </li>
                ))}
                {todayPlan.medicine && (
                  <li>
                    <input type="checkbox" className="mr-2" /> 💊 {todayPlan.medicine}
                  </li>
                )}
              </ul>
            </div>

            {/* 📅 Meetings */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold text-pink-600 mb-2">📌 Today's Meetings</h2>
              <p>🕓 Therapy session at 4:00 PM</p>
            </div>

            {/* 👩‍⚕️ Therapist */}
            {selectedTherapist && (
              <div className="bg-white p-4 rounded-xl shadow">
                <h2 className="font-semibold text-pink-600 mb-2">👩‍⚕️ Your Therapist</h2>
                <p className="text-gray-700">{selectedTherapist}</p>
              </div>
            )}

            {/* 📝 Mood Tracker */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold text-pink-600 mb-2">📝 Mood Tracker</h2>
              <div className="flex space-x-4 text-2xl">
                {["😃", "🙂", "😐", "😔", "😢"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMood(m)}
                    className={`p-2 rounded-lg ${mood === m ? "bg-pink-200" : "bg-gray-100"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-gray-600">Current mood: {mood}</p>
            </div>

            {/* 🔔 Smart Reminder */}
            <div className="bg-yellow-100 border-l-4 border-yellow-400 p-4 rounded-xl shadow">
              <h2 className="font-semibold text-yellow-700 mb-1">🔔 Reminder</h2>
              <p>{reminder}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 font-[Poppins,sans-serif]">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-white shadow">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">☰</button>
        <div className="flex flex-col items-center">
          <img src={user.profile} alt="Profile" className="w-12 h-12 rounded-full border-2 border-pink-300" />
          <p className="text-sm text-gray-700 font-medium">{user.name}</p>
        </div>
      </header>

      {/* Donation Marquee */}
      <div className="bg-yellow-300 text-black py-2 text-center font-medium overflow-hidden">
        <marquee behavior="scroll" direction="left" scrollamount="6">
          ❤️ REHABIFY is free for everyone. Help us keep it free! &nbsp; | &nbsp;
          <Link to="/donate" className="underline font-semibold text-red-600">
            Support with a Donation
          </Link>
        </marquee>
      </div>

      {/* Sidebar Dropdown */}
      {menuOpen && (
        <nav className="bg-white shadow-md p-4 space-y-2 font-medium">
          <button onClick={() => setActiveTab("home")} className="block w-full text-left">🏠 Home</button>
          <button onClick={() => setActiveTab("diet")} className="block w-full text-left">🥗 Diet</button>
          <button onClick={() => setActiveTab("exercises")} className="block w-full text-left">🏋️‍♂️ Exercises</button>
          <button onClick={() => setActiveTab("meditation")} className="block w-full text-left">🧘‍♀️ Meditation</button>
          <button onClick={() => setActiveTab("therapy")} className="block w-full text-left">🎥 Therapy</button>
          <button onClick={() => setActiveTab("meetings")} className="block w-full text-left">📅 Meetings</button>
          <button onClick={() => setActiveTab("therapists")} className="block w-full text-left">👩‍⚕️ Therapists</button>
        </nav>
      )}

      {/* Main Content */}
      <main className="p-6">{renderContent()}</main>
    </div>
  );
}

// src/pages/DietTab.jsx
import { useEffect, useState } from "react";
import api from "../api";

export default function DietTab() {
  const [diet, setDiet] = useState([]);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/diet/get/${user.id}`);
        setDiet(res.data || []);
      } catch (err) {
        console.error("Error fetching diet:", err);
      }
    })();
  }, [user.id]);

  // ✅ fallback weekly plan (with medicines)
  const defaultPlan = [
    { day: "Mon", plan: ["Oats + berries", "Grilled chicken + salad", "Dal + rice + veggies"], medicine: "Vitamin D" },
    { day: "Tue", plan: ["Idli + sambar", "Veg khichdi", "Paneer + roti + salad"], medicine: "Iron Supplement" },
    { day: "Wed", plan: ["Smoothie + nuts", "Egg curry + rice", "Fish + veggies"], medicine: "Omega-3 Capsule" },
    { day: "Thu", plan: ["Poha + sprouts", "Chole + rice", "Roti + dal + sabzi"], medicine: "Calcium Tablet" },
    { day: "Fri", plan: ["Upma + chutney", "Quinoa salad", "Veg pulao + raita"], medicine: "Multivitamin" },
    { day: "Sat", plan: ["Paratha + curd", "Pasta + veggies", "Soup + grilled tofu"], medicine: "Vitamin B12" },
    { day: "Sun", plan: ["Dosa + sambar", "Buddha bowl", "Light khichdi"], medicine: "Probiotic" },
  ];

  const plan = diet.length ? diet : defaultPlan;

  return (
    <div className="bg-pink-50 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-pink-600 mb-4">🍎 Weekly Diet & Medicines Plan</h2>

      <div className="overflow-auto">
        <table className="min-w-full text-sm rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-pink-200 text-pink-900">
              <th className="p-3 text-left">Day</th>
              <th className="p-3 text-left">Breakfast</th>
              <th className="p-3 text-left">Lunch</th>
              <th className="p-3 text-left">Dinner</th>
              <th className="p-3 text-left">Medicine</th>
            </tr>
          </thead>
          <tbody>
            {plan.map((d, i) => (
              <tr key={i} className="border-t hover:bg-pink-100">
                <td className="p-3 font-semibold">{d.day}</td>
                {d.plan.map((meal, idx) => (
                  <td key={idx} className="p-3">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="form-checkbox text-pink-500" />
                      <span>{meal}</span>
                    </label>
                  </td>
                ))}
                <td className="p-3">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="form-checkbox text-pink-500" />
                    <span>{d.medicine}</span>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

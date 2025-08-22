// src/pages/DonationPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DonationPage() {
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleDonate = () => {
    if (!amount) {
      setMessage("⚠️ Please select or enter an amount.");
      return;
    }
    setMessage(`🎉 Thank you for donating ₹${amount}! You are supporting Rehabify 💖`);
    setTimeout(() => navigate("/"), 2500); // Redirect to home after 2.5s
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 font-[Poppins,sans-serif]">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg w-full text-center">
        <h1 className="text-2xl font-bold text-pink-600 mb-4">💝 Support Rehabify</h1>
        <p className="text-gray-600 mb-6">
          RehabAI is free for patients worldwide. Your donation helps us keep the platform
          running and improve AI therapy features.
        </p>

        {/* Preset Amounts */}
        <div className="flex justify-center gap-3 mb-4">
          {[100, 250, 500, 1000].map((val) => (
            <button
              key={val}
              onClick={() => setAmount(val)}
              className={`px-4 py-2 rounded-lg border ${
                amount === val
                  ? "bg-pink-500 text-white border-pink-500"
                  : "bg-gray-100 border-gray-300 text-gray-700"
              }`}
            >
              ₹{val}
            </button>
          ))}
        </div>

        {/* Custom Amount */}
        <input
          type="number"
          placeholder="Enter custom amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 mb-4 border rounded-lg focus:ring-2 focus:ring-pink-400"
        />

        {/* Donate Button */}
        <button
          onClick={handleDonate}
          className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
        >
          Donate Now
        </button>

        {/* Feedback Message */}
        {message && <p className="mt-4 text-pink-600 font-medium">{message}</p>}
      </div>
    </div>
  );
}

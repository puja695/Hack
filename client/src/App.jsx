// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import PatientDashboard from "./pages/PatientDashboard";
import TherapistDashboard from "./pages/TherapistDashboard";
import DonationPage from "./pages/DonationPage"; // ✅ Donation Page import

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Default route goes to Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboards */}
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/therapist" element={<TherapistDashboard />} />

        {/* ✅ Donation page route */}
        <Route path="/donate" element={<DonationPage />} />
      </Routes>
    </Router>
  );
}

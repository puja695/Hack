// src/pages/MeditationTab.jsx
import { useState } from "react";
import Webcam from "react-webcam";
import CenteredCard from "../components/CenteredCard";

// ✅ Import your local audio file from src/assets
import meditationAudio from "../assets/meditation.mp3.m4a";

export default function MeditationTab() {
  const [musicPlaying, setMusicPlaying] = useState(false);

  return (
    <CenteredCard>
      <h3 className="font-semibold text-pink-600 mb-4">🧘 Meditation Mode</h3>

      {/* Webcam */}
      <Webcam
        style={{ width: "80%", borderRadius: "1rem", margin: "0 auto" }}
      />

      {/* Play/Stop Button */}
      <button
        className={`btn mt-6 px-6 py-2 rounded-lg text-white ${
          musicPlaying ? "bg-red-500" : "bg-green-500"
        }`}
        onClick={() => setMusicPlaying(!musicPlaying)}
      >
        {musicPlaying ? "⏹ Stop Music" : "▶️ Play Music"}
      </button>

      {/* Audio Player */}
      {musicPlaying && (
        <audio autoPlay loop>
          <source src={meditationAudio} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      )}
    </CenteredCard>
  );
}

import { useState } from "react";
import api from "../api";
import CenteredCard from "../components/CenteredCard";

export default function TherapyTab() {
  const [ytUrl, setYtUrl] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");

  const toEmbed = (url) => {
    try {
      const u = new URL(url);
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.hostname.includes("youtu.be")) {
        return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
      }
    } catch (_) {}
    return "";
  };

  return (
    <CenteredCard>
      <h3 className="font-semibold mb-2">Paste YouTube URL from your therapist</h3>
      <div className="flex gap-2">
        <input
          className="input"
          placeholder="https://youtube.com/..."
          value={ytUrl}
          onChange={(e) => setYtUrl(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={() => {
            const e = toEmbed(ytUrl);
            setEmbedUrl(e);
            if (e) api.post("/progress/log", { videoWatched: true });
          }}
        >
          Load
        </button>
      </div>
      {embedUrl ? (
        <div className="mt-4">
          <iframe
            className="w-full h-64 rounded-xl"
            src={embedUrl}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="text-sm text-gray-500 mt-3">Video will appear here.</p>
      )}
    </CenteredCard>
  );
}

// src/pages/MeetingsTab.jsx
import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import api from "../api";

export default function MeetingsTab() {
  const [meetings, setMeetings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/schedule/get/1"); // replace with user.id
        setMeetings(res.data || []);
      } catch (err) {
        console.error("Error fetching meetings:", err);
      }
    })();
  }, []);

  const meetingsForDay = meetings.filter((m) => {
    const meetingDate = new Date(m.date).toDateString();
    return meetingDate === selectedDate.toDateString();
  });

  const tileClassName = ({ date }) => {
    const hasMeeting = meetings.some(
      (m) => new Date(m.date).toDateString() === date.toDateString()
    );
    return hasMeeting ? "bg-pink-200 rounded-full" : null;
  };

  return (
    <div className="flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-lg text-center">
        <h2 className="text-lg font-semibold text-pink-600 mb-4">📅 Your Meetings</h2>

        {/* Centered Calendar */}
        <div className="flex justify-center">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileClassName={tileClassName}
            className="rounded-lg shadow border border-pink-200 p-2"
          />
        </div>

        {/* Meetings for selected date */}
        <div className="mt-6">
          <h3 className="font-semibold text-pink-600 mb-2">
            Meetings on {selectedDate.toDateString()}
          </h3>
          {meetingsForDay.length ? (
            <ul className="space-y-2">
              {meetingsForDay.map((m, i) => (
                <li key={i} className="p-3 bg-pink-50 rounded-lg shadow-sm">
                  <span className="font-medium">{m.title}</span> at {m.time}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No meetings on this day.</p>
          )}
        </div>
      </div>
    </div>
  );
}

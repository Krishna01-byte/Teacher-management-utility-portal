"use client";
import { useState } from "react";

export default function Scheduling() {
  const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM"];
  const [timetable] = useState<Record<string, Record<string, string>>>({
    Monday: {
      "9:00 AM": "Class 10 Mathematics",
      "11:00 AM": "Class 11 Mathematics",
      "2:00 PM": "Class 9 Mathematics"
    },
    Tuesday: {
      "10:00 AM": "Class 11 Mathematics",
      "12:00 PM": "Class 10 Mathematics",
      "3:00 PM": "Class 9 Mathematics"
    },
    // Add more days as needed
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-blue-900 mb-4">Scheduling</h1>
        <p className="text-lg text-blue-800 mb-8">Create timetables, set reminders, and never miss an important event.</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border p-3 bg-blue-50 text-black">Time</th>
                {weekDays.map(day => (
                  <th key={day} className="border p-3 bg-blue-50 text-black">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map(time => (
                <tr key={time}>
                  <td className="border p-3 bg-blue-50 font-medium text-black">{time}</td>
                  {weekDays.map(day => (
                    <td key={`${day}-${time}`} className="border p-3 text-center text-black">
                      {timetable[day]?.[time] || "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
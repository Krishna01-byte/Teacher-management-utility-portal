"use client";
import React, { useState } from "react";

interface ClassDetails {
  subject: string;
  grade: string;
}

type Timetable = {
  [day: string]: {
    [time: string]: ClassDetails;
  };
};

export default function Timetable() {
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM'];
  
  // Initial timetable data
  const [timetable, setTimetable] = useState<Timetable>({
    Monday: {
      "9:00 AM": { subject: "Math", grade: "10" },
      "11:00 AM": { subject: "Science", grade: "11" },
      "2:00 PM": { subject: "English", grade: "9" },
    },
    Tuesday: {
      "10:00 AM": { subject: "History", grade: "10" },
      "12:00 PM": { subject: "Geography", grade: "11" },
      "3:00 PM": { subject: "Art", grade: "9" },
    },
  });

  const [isEditing, setIsEditing] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{ day: string; time: string } | null>(null);
  const [editForm, setEditForm] = useState<ClassDetails>({ subject: "", grade: "" });


  // const [timetable] = useState({
  //   Monday: {
  //     '9:00 AM': 'Class 10 Mathematics',
  //     '11:00 AM': 'Class 11 Mathematics',
  //     '2:00 PM': 'Class 9 Mathematics'
  //   },
  //   Tuesday: {
  //     '10:00 AM': 'Class 11 Mathematics',
  //     '12:00 PM': 'Class 10 Mathematics',
  //     '3:00 PM': 'Class 9 Mathematics'
  //   },
  //   // Add more days as needed
  // });

  const handleEditClick = (day: string, time: string) => {
    const currentClass = timetable[day]?.[time];
    setSelectedCell({ day, time });
    setEditForm(currentClass || { subject: "", grade: "" });
  };

  const handleSave = () => {
    if (selectedCell && editForm.subject && editForm.grade) {
      setTimetable(prev => ({
        ...prev,
        [selectedCell.day]: {
          ...prev[selectedCell.day],
          [selectedCell.time]: editForm
        }
      }));
      setSelectedCell(null);
      setEditForm({ subject: "", grade: "" });
    }
  };

  const handleCancel = () => {
    setSelectedCell(null);
    setEditForm({ subject: "", grade: "" });
  };

  const handleClear = (day: string, time: string) => {
    setTimetable(prev => {
      const newDay = { ...prev[day] };
      delete newDay[time];
      return { ...prev, [day]: newDay };
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-black">Weekly Timetable</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isEditing ? "View Mode" : "Edit Mode"}
          </button>
        </div>
        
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
                    <td
                      key={`${day}-${time}`}
                      className="border p-3 text-center text-black relative"
                      onClick={() => isEditing && handleEditClick(day, time)}
                    >
                      {timetable[day]?.[time] ? (
                        <div className="flex flex-col">
                          <span>{timetable[day][time].subject}</span>
                          <span className="text-sm text-gray-600">Class {timetable[day][time].grade}</span>
                          {isEditing && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClear(day, time);
                              }}
                              className="absolute top-1 right-1 text-red-500 hover:text-red-700"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ) : (
                        isEditing ? (
                          <span className="text-gray-400">Click to add</span>
                        ) : (
                          '-'
                        )
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedCell && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
              <h2 className="text-xl font-bold text-black mb-4">
                Edit Class: {selectedCell.day} at {selectedCell.time}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-black mb-1">Subject</label>
                  <input
                    type="text"
                    value={editForm.subject}
                    onChange={(e) => setEditForm(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded text-black placeholder-black"
                    placeholder="Enter subject name"
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Class/Grade</label>
                  <input
                    type="text"
                    value={editForm.grade}
                    onChange={(e) => setEditForm(prev => ({ ...prev, grade: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded text-black placeholder-black"
                    placeholder="Enter class/grade"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 bg-gray-200 text-black py-2 rounded hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
"use client";
import React, { useState, useEffect } from 'react';

type Student = {
  id: string;
  name: string;
  present: boolean;
};

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('');
  const [currentUserName, setCurrentUserName] = useState('Teacher');
  
  // Load current user from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tmup_user');
      if (raw) {
        const user = JSON.parse(raw);
        setCurrentUserName(user.name || user.email || 'Teacher');
      }
    } catch (e) {
      console.warn('Could not load user from localStorage', e);
    }
  }, []);
  
  // Dummy data - replace with actual API call
  const classes = [
    { id: '1', name: 'Class 10 Mathematics' },
    { id: '2', name: 'Class 11 Physics' },
    { id: '3', name: 'Class 9 Science' },
  ];

  // Dummy student data - replace with actual API call
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Alice Johnson', present: false },
    { id: '2', name: 'Bob Williams', present: false },
    { id: '3', name: 'Charlie Brown', present: false },
  ]);

  const handleAttendanceChange = (studentId: string) => {
    setStudents(students.map(student => 
      student.id === studentId 
        ? { ...student, present: !student.present }
        : student
    ));
  };

  const handleSubmit = async () => {
    // TODO: Add API call to save attendance
    console.log('Saving attendance for:', {
      date: selectedDate,
      class: selectedClass,
      teacher: currentUserName,
      attendance: students
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-black mb-6">Attendance Management</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="date" className="block text-black mb-1">Date</label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-black"
            />
          </div>
          
          <div>
            <label htmlFor="class" className="block text-black mb-1">Select Class</label>
            <select
              id="class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded text-black placeholder-black"
            >
              <option value="">Select a class...</option>
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
          </div>
        </div>

        {selectedClass && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border p-3 text-black bg-gray-100">Student Name</th>
                    <th className="border p-3 text-black bg-gray-100">Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id}>
                      <td className="border p-3 text-black">{student.name}</td>
                      <td className="border p-3">
                        <label className="inline-flex items-center">
                          <input
                            type="checkbox"
                            checked={student.present}
                            onChange={() => handleAttendanceChange(student.id)}
                            className="form-checkbox h-5 w-5 text-blue-600"
                          />
                          <span className="ml-2 text-black">
                            {student.present ? 'Present' : 'Absent'}
                          </span>
                        </label>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Attendance
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
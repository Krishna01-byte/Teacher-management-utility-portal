"use client";
import React, { useState } from 'react';

type Teacher = {
  id: string;
  name: string;
  subject: string;
  employeeId: string;
  contactNumber: string;
  email: string;
  specialization: string;
};

export default function TeacherDetails() {
  const [selectedSubject, setSelectedSubject] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Get subjects from localStorage or use dummy data
  const subjects = JSON.parse(localStorage.getItem('classData') || '[]');

  // Dummy teacher data - replace with actual API call
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: '1',
      name: 'Dr. Sarah Mitchell',
      subject: 'Mathematics',
      employeeId: 'T101',
      contactNumber: '9876543210',
      email: 'sarah@example.com',
      specialization: 'Advanced Mathematics'
    },
    {
      id: '2',
      name: 'Prof. Michael Chen',
      subject: 'Physics',
      employeeId: 'T102',
      contactNumber: '9123456789',
      email: 'michael@example.com',
      specialization: 'Quantum Physics'
    },
  ]);

  const [newTeacher, setNewTeacher] = useState<Omit<Teacher, 'id'>>({
    name: '',
    subject: '',
    employeeId: '',
    contactNumber: '',
    email: '',
    specialization: ''
  });

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add API call to save teacher
    const teacherWithId = {
      ...newTeacher,
      id: Date.now().toString()
    };
    setTeachers([...teachers, teacherWithId]);
    setNewTeacher({
      name: '',
      subject: '',
      employeeId: '',
      contactNumber: '',
      email: '',
      specialization: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-black">Teacher Details</h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add New Teacher
          </button>
        </div>

        <div className="mb-6">
          <label htmlFor="subject" className="block text-black mb-1">Filter by Subject</label>
          <select
            id="subject"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full md:w-1/3 p-2 border border-gray-300 rounded"
          >
            <option value="">All Subjects</option>
            {subjects.map((subj: any) => (
              <option key={subj.id} value={subj.subject}>{subj.subject}</option>
            ))}
          </select>
        </div>

        {showAddForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-bold text-black mb-4">Add New Teacher</h2>
              <form onSubmit={handleAddTeacher} className="space-y-4">
                <div>
                  <label className="block text-black mb-1">Name</label>
                  <input
                    type="text"
                    value={newTeacher.name}
                    onChange={(e) => setNewTeacher({...newTeacher, name: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Subject</label>
                  <input
                    type="text"
                    value={newTeacher.subject}
                    onChange={(e) => setNewTeacher({...newTeacher, subject: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Employee ID</label>
                  <input
                    type="text"
                    value={newTeacher.employeeId}
                    onChange={(e) => setNewTeacher({...newTeacher, employeeId: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Contact Number</label>
                  <input
                    type="tel"
                    value={newTeacher.contactNumber}
                    onChange={(e) => setNewTeacher({...newTeacher, contactNumber: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Email</label>
                  <input
                    type="email"
                    value={newTeacher.email}
                    onChange={(e) => setNewTeacher({...newTeacher, email: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black mb-1">Specialization</label>
                  <input
                    type="text"
                    value={newTeacher.specialization}
                    onChange={(e) => setNewTeacher({...newTeacher, specialization: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Add Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="overflow-x-auto mt-6">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border p-3 text-black bg-gray-100">Name</th>
                <th className="border p-3 text-black bg-gray-100">Subject</th>
                <th className="border p-3 text-black bg-gray-100">Employee ID</th>
                <th className="border p-3 text-black bg-gray-100">Specialization</th>
                <th className="border p-3 text-black bg-gray-100">Contact</th>
                <th className="border p-3 text-black bg-gray-100">Email</th>
                <th className="border p-3 text-black bg-gray-100">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers
                .filter(teacher => !selectedSubject || teacher.subject === selectedSubject)
                .map(teacher => (
                  <tr key={teacher.id}>
                    <td className="border p-3 text-black">{teacher.name}</td>
                    <td className="border p-3 text-black">{teacher.subject}</td>
                    <td className="border p-3 text-black">{teacher.employeeId}</td>
                    <td className="border p-3 text-black">{teacher.specialization}</td>
                    <td className="border p-3 text-black">{teacher.contactNumber}</td>
                    <td className="border p-3 text-black">{teacher.email}</td>
                    <td className="border p-3">
                      <button className="text-blue-600 hover:text-blue-800 mr-2">Edit</button>
                      <button className="text-red-600 hover:text-red-800">Delete</button>
                    </td>
                  </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
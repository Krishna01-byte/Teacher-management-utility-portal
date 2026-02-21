"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddClass() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    className: '',
    subject: '',
    grade: '',
    schedule: '',
    maxStudents: '',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get existing class data from localStorage
    const existingData = localStorage.getItem('classData');
    const classData = existingData ? JSON.parse(existingData) : [];
    
    // Add new class with unique ID
    const newClass = {
      id: Date.now().toString(),
      ...formData
    };
    
    // Save updated data to localStorage
    localStorage.setItem('classData', JSON.stringify([...classData, newClass]));
    
    console.log('Class added successfully:', newClass);
    router.push('/dashboard/class-management');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-black mb-6">Add New Class</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="className" className="block text-black mb-1">Class Name</label>
            <input
              type="text"
              id="className"
              name="className"
              placeholder="Enter class name"
              value={formData.className}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              required
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-black mb-1">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="Enter subject name"
              value={formData.subject}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              required
            />
          </div>

          <div>
            <label htmlFor="grade" className="block text-black mb-1">Grade/Level</label>
            <input
              type="text"
              id="grade"
              name="grade"
              placeholder="Enter grade/level"
              value={formData.grade}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              required
            />
          </div>

          <div>
            <label htmlFor="schedule" className="block text-black mb-1">Schedule (e.g., "Monday 9:00 AM")</label>
            <input
              type="text"
              id="schedule"
              name="schedule"
              placeholder="e.g., Monday 9:00 AM"
              value={formData.schedule}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              required
            />
          </div>

          <div>
            <label htmlFor="maxStudents" className="block text-black mb-1">Maximum Students</label>
            <input
              type="number"
              id="maxStudents"
              name="maxStudents"
              placeholder="Enter maximum number of students"
              value={formData.maxStudents}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-black mb-1">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter class description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded placeholder-black"
              rows={3}
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Add Class
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
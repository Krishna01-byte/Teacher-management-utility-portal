"use client";
import { useState } from 'react';
import Link from 'next/link';

interface ExtraClass {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  subject: string;
  class: string;
  topic: string;
  status: 'pending' | 'approved' | 'rejected';
}

export default function ExtraClasses() {
  const [extraClasses] = useState<ExtraClass[]>([
    {
      id: 1,
      date: '2025-10-15',
      startTime: '15:00',
      endTime: '16:00',
      subject: 'Mathematics',
      class: '10',
      topic: 'Trigonometry',
      status: 'approved'
    },
    {
      id: 2,
      date: '2025-10-20',
      startTime: '14:00',
      endTime: '15:00',
      subject: 'Mathematics',
      class: '11',
      topic: 'Calculus',
      status: 'pending'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-black';
      case 'rejected':
        return 'bg-red-100 text-black';
      default:
        return 'bg-yellow-100 text-black';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Extra Classes</h1>
              <p className="text-lg text-black">Manage your extra class sessions</p>
            </div>
            <Link
              href="/dashboard/extra-classes/apply"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Apply for Extra Class
            </Link>
          </div>

          {/* Extra Classes List */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 text-black font-semibold">Date</th>
                  <th className="text-left p-3 text-black font-semibold">Time</th>
                  <th className="text-left p-3 text-black font-semibold">Subject</th>
                  <th className="text-left p-3 text-black font-semibold">Class</th>
                  <th className="text-left p-3 text-black font-semibold">Topic</th>
                  <th className="text-left p-3 text-black font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {extraClasses.map((extraClass) => (
                  <tr key={extraClass.id} className="border-b hover:bg-blue-50">
                    <td className="p-3 text-black">{extraClass.date}</td>
                    <td className="p-3 text-black">{extraClass.startTime} - {extraClass.endTime}</td>
                    <td className="p-3 text-black">{extraClass.subject}</td>
                    <td className="p-3 text-black">Class {extraClass.class}</td>
                    <td className="p-3 text-black">{extraClass.topic}</td>
                    <td className="p-3">
                      <span className={`inline-block px-3 py-1 rounded-full capitalize ${getStatusColor(extraClass.status)}`}>
                        {extraClass.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {extraClasses.length === 0 && (
            <div className="text-center py-8 text-black">
              No extra classes found. Apply for a new extra class to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
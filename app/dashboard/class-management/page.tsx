"use client";
import Link from "next/link";

export default function ClassManagement() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-black mb-4">Class Management</h1>
          <p className="text-lg text-black mb-8">Organize classes, track attendance, and manage student records efficiently.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-black mb-2">Add/View Classes</h2>
              <p className="text-black mb-4">Create new classes or view existing ones.</p>
              <Link href="/dashboard/class-management/add-class" className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900">Add Class</Link>
            </div>
            <div className="bg-blue-50 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-black mb-2">Take Attendance</h2>
              <p className="text-black mb-4">Mark attendance for your classes.</p>
              <Link href="/dashboard/class-management/attendance" className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900">Take Attendance</Link>
            </div>
            <div className="bg-blue-50 rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-black mb-2">Teacher Details</h2>
              <p className="text-black mb-4">View and manage teacher information.</p>
              <Link href="/dashboard/class-management/teachers" className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900">View Teachers</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
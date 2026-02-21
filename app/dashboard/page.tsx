"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface TeacherData {
  name: string;
  email: string;
  subject: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [teacher, setTeacher] = useState<TeacherData | null>(null);

  useEffect(() => {
    // Try to read logged-in user from localStorage (set on login)
    try {
      const raw = localStorage.getItem('tmup_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setTeacher({
          name: parsed.name || parsed.email || 'Teacher',
          email: parsed.email || '',
          subject: parsed.subject || '—'
        });
        return;
      }
    } catch (e) {
      console.warn('Could not read user from localStorage', e);
    }

    // Fallback mock
    setTeacher({ name: 'Teacher', email: 'you@example.com', subject: 'Mathematics' });
  }, []);

  const handleLogout = async () => {
    try {
      // Call logout API
      await fetch("/api/logout", { method: "POST" });
      // Clear localStorage
      localStorage.removeItem('tmup_user');
      // Redirect to login
      router.push("/login");
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-blue-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl text-white">{teacher?.name?.charAt(0) || 'T'}</span>
                </div>
                <h2 className="text-xl font-bold text-blue-900">{teacher?.name}</h2>
                <p className="text-blue-700">{teacher?.subject}</p>
              </div>
              <nav className="space-y-2">
                <Link href="/dashboard" 
                      className="block w-full text-left px-4 py-2 text-blue-900 font-medium rounded-lg bg-blue-100 hover:bg-blue-200 transition-colors">
                  Dashboard
                </Link>
                <Link href="/dashboard/timetable" 
                      className="block w-full text-left px-4 py-2 text-blue-900 font-medium rounded-lg hover:bg-blue-100 transition-colors">
                  Timetable
                </Link>
                <Link href="/dashboard/extra-classes" 
                      className="block w-full text-left px-4 py-2 text-blue-900 font-medium rounded-lg hover:bg-blue-100 transition-colors">
                  Extra Classes
                </Link>
                <Link href="/dashboard/salary" 
                      className="block w-full text-left px-4 py-2 text-blue-900 font-medium rounded-lg hover:bg-blue-100 transition-colors">
                  Salary Details
                </Link>
                <Link href="/dashboard/profile" 
                      className="block w-full text-left px-4 py-2 text-blue-900 font-medium rounded-lg hover:bg-blue-100 transition-colors">
                  Edit Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-red-700 font-medium rounded-lg hover:bg-red-100 transition-colors"
                >
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
              <h1 className="text-2xl font-bold text-blue-900 mb-6">Welcome, {teacher?.name}!</h1>
              
              {/* Feature Cards - Clickable */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                <Link href="/dashboard/class-management" className="bg-blue-50 rounded-lg p-4 shadow hover:shadow-lg hover:bg-blue-100 transition cursor-pointer block">
                  <h3 className="text-blue-900 font-bold mb-2">Class Management</h3>
                  <p className="text-blue-800 mb-2">Organize classes, track attendance, and manage student records efficiently.</p>
                  <span className="inline-block mt-2 text-blue-700 underline font-semibold">Go to Class Management</span>
                </Link>
                <Link href="/dashboard/scheduling" className="bg-blue-50 rounded-lg p-4 shadow hover:shadow-lg hover:bg-blue-100 transition cursor-pointer block">
                  <h3 className="text-blue-900 font-bold mb-2">Scheduling</h3>
                  <p className="text-blue-800 mb-2">Create timetables, set reminders, and never miss an important event.</p>
                  <span className="inline-block mt-2 text-blue-700 underline font-semibold">Go to Scheduling</span>
                </Link>
                <Link href="/dashboard/resource-sharing" className="bg-blue-50 rounded-lg p-4 shadow hover:shadow-lg hover:bg-blue-100 transition cursor-pointer block">
                  <h3 className="text-blue-900 font-bold mb-2">Resource Sharing</h3>
                  <p className="text-blue-800 mb-2">Share teaching materials and collaborate with fellow educators.</p>
                  <span className="inline-block mt-2 text-blue-700 underline font-semibold">Go to Resource Sharing</span>
                </Link>
              </div>

              {/* Today's Schedule */}
              <div className="mb-8">
                <h2 className="text-xl font-bold text-blue-900 mb-4">Today's Schedule</h2>
                <div className="bg-blue-50 rounded-lg p-4">
                  <ul className="space-y-3">
                    <li className="flex justify-between items-center">
                      <span className="text-blue-800">9:00 AM - 10:00 AM</span>
                      <span className="font-medium text-blue-900">Class 10 Mathematics</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-blue-800">11:00 AM - 12:00 PM</span>
                      <span className="font-medium text-blue-900">Class 11 Mathematics</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-blue-800">2:00 PM - 3:00 PM</span>
                      <span className="font-medium text-blue-900">Class 9 Mathematics</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h2 className="text-xl font-bold text-blue-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link href="/dashboard/extra-classes/apply" 
                        className="bg-blue-800 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-blue-900 transition-colors">
                    Apply for Extra Class
                  </Link>
                  <Link href="/dashboard/timetable" 
                        className="bg-blue-100 text-blue-900 py-3 px-4 rounded-lg text-center font-semibold hover:bg-blue-200 transition-colors">
                    View Full Timetable
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
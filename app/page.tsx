
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 font-sans overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <main className="w-full max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          {/* Hero Section */}
          <div className="mb-16 animate-fadeIn">
            <div className="inline-flex items-center justify-center mb-6 p-3 bg-white/50 backdrop-blur rounded-full border border-white/30">
              <span className="text-4xl">📚</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6 leading-tight">
              Teacher Utility Portal
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Smart, simple and intuitive tools for everyday classroom needs. Manage classes, schedule efficiently, and collaborate seamlessly.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16 animate-slideUp">
            {/* Card 1 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
              <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-8 border border-white/30 hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl mb-6">
                  <span className="text-3xl">📖</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Class Management</h2>
                <p className="text-gray-600 leading-relaxed">
                  Organize classes, track attendance, assign tasks, and manage student records effortlessly.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
              <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-8 border border-white/30 hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl mb-6">
                  <span className="text-3xl">📅</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Scheduling</h2>
                <p className="text-gray-600 leading-relaxed">
                  Plan timetables, set reminders, and manage events smoothly without any hassle.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
              <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-8 border border-white/30 hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl mb-6">
                  <span className="text-3xl">📚</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Resource Hub</h2>
                <p className="text-gray-600 leading-relaxed">
                  Share notes, teaching materials, and collaborate with fellow educators easily.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="/register"
            className="animate-fadeIn inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold px-12 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transform transition-all duration-300"
          >
            Get Started
            <span className="text-xl">→</span>
          </a>
        </main>

        {/* Footer */}
        <footer className="w-full py-8 text-center text-gray-600 text-sm border-t border-white/20 backdrop-blur mt-20">
          <p>&copy; {new Date().getFullYear()} Teacher Utility Portal. Designed for educators, by educators.</p>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}

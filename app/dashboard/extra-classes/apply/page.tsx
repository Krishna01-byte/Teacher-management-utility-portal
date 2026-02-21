"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ExtraClassForm {
  date: string;
  startTime: string;
  endTime: string;
  subject: string;
  class: string;
  topic: string;
  reason: string;
}

export default function ApplyExtraClass() {
  const router = useRouter();
  const [formData, setFormData] = useState<ExtraClassForm>({
    date: '',
    startTime: '',
    endTime: '',
    subject: '',
    class: '',
    topic: '',
    reason: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // Here you would normally submit to an API
      console.log('Submitting:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Extra class application submitted successfully!');
      setTimeout(() => {
        router.push('/dashboard/extra-classes');
      }, 1500);
    } catch (error) {
      setMessage('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-black mb-2">Apply for Extra Class</h1>
          <p className="text-lg text-black mb-6">Request a new extra class session</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-black font-medium mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-medium mb-2">Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none placeholder-black"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-medium mb-2">End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none placeholder-black"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none placeholder-black"
                  required
                  placeholder="Enter subject name"
                />
              </div>

              <div>
                <label className="block text-black font-medium mb-2">Class</label>
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none text-black"
                  required
                >
                  <option value="">Select Class</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10</option>
                  <option value="11">Class 11</option>
                  <option value="12">Class 12</option>
                </select>
              </div>

              <div>
                <label className="block text-black font-medium mb-2">Topic</label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none placeholder-black"
                  required
                  placeholder="e.g., Trigonometry"
                />
              </div>
            </div>

            <div>
              <label className="block text-black font-medium mb-2">Reason for Extra Class</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none placeholder-black"
                rows={4}
                required
                placeholder="Please explain why this extra class is needed"
              ></textarea>
            </div>

            {message && (
              <div className={`p-4 rounded-lg ${message.includes('success') ? 'bg-green-100 text-black' : 'bg-red-100 text-black'}`}>
                {message}
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 bg-gray-200 text-black py-3 rounded-lg font-bold text-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
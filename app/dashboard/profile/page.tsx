"use client";
import { useState } from 'react';

export default function Profile() {
  const [formData, setFormData] = useState(() => {
    // initialize from localStorage if available
    try {
      const raw = localStorage.getItem('tmup_user');
      if (raw) {
        const user = JSON.parse(raw);
        return {
          name: user.name || user.email || 'Teacher',
          email: user.email || '',
          phone: user.phone || '',
          subject: user.subject || 'Mathematics',
          qualification: user.qualification || 'M.Sc. Mathematics',
          experience: user.experience || '0',
          address: user.address || '',
          bio: user.bio || ''
        };
      }
    } catch (e) {
      console.warn('Could not parse stored user', e);
    }

    return {
      name: 'Teacher',
      email: 'you@example.com',
      phone: '1234567890',
      subject: 'Mathematics',
      qualification: 'M.Sc. Mathematics',
      experience: '5',
      address: '123 Main St, City',
      bio: 'Experienced mathematics teacher specializing in high school education.'
    };
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally submit to an API
    console.log('Updating profile:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-blue-900 mb-6">Edit Profile</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-blue-900 font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-900 font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-900 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-900 font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-900 font-medium mb-2">Qualification</label>
                <input
                  type="text"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-blue-900 font-medium mb-2">Years of Experience</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-blue-900 font-medium mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-blue-900 font-medium mb-2">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="w-full p-3 border-2 border-blue-100 rounded-lg focus:border-blue-500 focus:outline-none"
                rows={4}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-800 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-900 transition-colors shadow-lg"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
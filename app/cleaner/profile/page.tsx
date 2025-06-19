'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin } from 'lucide-react';

export default function CleanerProfile() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/cleaner/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        });

        const data = await res.json();
        setFormData({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || '',
        });

        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await fetch('http://127.0.0.1:8000/api/cleaner/profile', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Failed to update profile');

      setMessage('Profile updated successfully!');
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading profile...</div>;
  }

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Cleaner Profile</h1>
      <p className="text-gray-600 mb-6">Manage and update your profile information below.</p>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-green-800 text-4xl font-bold">
            {formData.name.charAt(0)}
          </div>
          <h2 className="text-xl font-semibold mt-2">{formData.name}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <InputField icon={<User />} label="Full Name" name="name" value={formData.name} onChange={handleChange} />

          {/* Email Field */}
          <InputField icon={<Mail />} label="Email" name="email" value={formData.email} onChange={handleChange} />

          {/* Phone Field */}
          <InputField icon={<Phone />} label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />

          {/* Address Field */}
          <InputField icon={<MapPin />} label="Address" name="address" value={formData.address} onChange={handleChange} />

          {message && <p className="text-center text-green-700 font-semibold">{message}</p>}

          <div className="pt-4">
            <button
              type="submit"
              className="bg-green-700 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-green-800 transition"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Helper input field component
function InputField({ icon, label, name, value, onChange }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex items-center border border-gray-300 rounded-md px-3 py-2">
        <div className="text-gray-500 mr-2">{icon}</div>
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full outline-none text-sm"
          placeholder={`Enter your ${label.toLowerCase()}`}
        />
      </div>
    </div>
  );
}

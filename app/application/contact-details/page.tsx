'use client';

import Button from '@/componets/Button';
import Button2 from '@/componets/Button2';
import ProgressIndicator from '@/componets/ProgressIndicator';
import { Mail, Phone, Home } from 'lucide-react';
import { useState } from 'react';

export default function ContactDetailsWithIcons() {
  const [form, setForm] = useState({
    mobile1: '',
    mobile2: '',
    email: '',
    postal: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
       <ProgressIndicator currentStep={3} />
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-green-900">Contact Details</h1>

      <form>
        {/* Mobile 1 */}
        <label className="block mb-2 font-semibold text-gray-500" htmlFor="mobile1">Mobile 1</label>
        <div className="relative mb-4">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="mobile1"
            name="mobile1"
            type="tel"
            placeholder="Enter mobile number"
            value={form.mobile1}
            onChange={handleChange}
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Mobile 2 */}
        <label className="block mb-2 font-semibold text-gray-500" htmlFor="mobile2">Mobile 2</label>
        <div className="relative mb-4">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="mobile2"
            name="mobile2"
            type="tel"
            placeholder="Optional"
            value={form.mobile2}
            onChange={handleChange}
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Email */}
        <label className="block mb-2 font-semibold text-gray-500" htmlFor="email">Email Address</label>
        <div className="relative mb-4">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="email"
            name="email"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Postal */}
        <label className="block mb-2 font-semibold text-gray-500" htmlFor="postal">Postal Address</label>
        <div className="relative mb-6">
          <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="postal"
            name="postal"
            type="text"
            placeholder="P.O. Box 123"
            value={form.postal}
            onChange={handleChange}
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Buttons could go here */}
        <Button2 />
      </form>
    </div>

    </>
  );
}

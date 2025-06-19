'use client';

import { useState } from 'react';
import { User, Users, Phone, Mail, MapPin } from 'lucide-react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';

export default function NextOfKinPage() {
  const [form, setForm] = useState({
    title: '',
    relationship: '',
    firstName: '',
    lastName: '',
    mobile1: '',
    mobile2: '',
    email: '',
    address: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Send data to backend
    alert('Next of Kin details submitted successfully!');
  }

  return (
    <>
      <ProgressIndicator currentStep={4} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-green-900">Next of Kin Details</h1>
        <form onSubmit={handleSubmit}>

          {/* Title Dropdown */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="title">
            Title*
          </label>
          <div className="relative mb-4">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white"
            >
              <option value="">Select Title</option>
              <option value="Mr">Mr</option>
              <option value="Mrs">Mrs</option>
              <option value="Miss">Miss</option>
              <option value="Dr">Dr</option>
            </select>
          </div>

          {/* Relationship Dropdown */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="relationship">
            Relationship Type*
          </label>
          <div className="relative mb-4">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="relationship"
              name="relationship"
              value={form.relationship}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white"
            >
              <option value="">Select Relationship</option>
              <option value="Parent">Parent</option>
              <option value="Sibling">Sibling</option>
              <option value="Spouse">Spouse</option>
              <option value="Guardian">Guardian</option>
              <option value="Auncle">Auncle</option>
              <option value="aunt">Aunt</option>
              <option value="Grandparent">Grandparent</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* First Name */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="firstName">
            First Name*
          </label>
          <div className="relative mb-4">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Last Name */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="lastName">
            Last Name*
          </label>
          <div className="relative mb-4">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Mobile 1 */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="mobile1">
            Mobile 1*
          </label>
          <div className="relative mb-4">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="tel"
              id="mobile1"
              name="mobile1"
              value={form.mobile1}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Mobile 2 */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="mobile2">
            Mobile 2
          </label>
          <div className="relative mb-4">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="tel"
              id="mobile2"
              name="mobile2"
              value={form.mobile2}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Email */}
          <label className="block font-semibold text-gray-600 mb-1" htmlFor="email">
            Email Address (Optional)
          </label>
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Address */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="address">
            Postal Address*
          </label>
          <div className="relative mb-6">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          <Button2 />
        </form>
      </div>
    </>
  );
}

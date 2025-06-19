'use client';

import { useState } from 'react';
import { User, Calendar, Globe, MapPin, IdCard, MoreHorizontal, Venus } from 'lucide-react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';

const countries = [
  'Malawi',
  'Zambia',
  'Tanzania',
  'South Africa',
  'Kenya',
  'Uganda',
  'Nigeria',
  'Ghana',
  'Zimbabwe',
  'Mozambique',
];

const districts = [
  'Balaka', 'Blantyre', 'Chikwawa', 'Chiradzulu', 'Chitipa', 'Dedza', 'Dowa',
  'Karonga', 'Kasungu', 'Likoma', 'Lilongwe', 'Machinga', 'Mangochi', 'Mchinji',
  'Mulanje', 'Mwanza', 'Mzimba', 'Nkhata Bay', 'Nkhotakota', 'Nsanje', 'Ntcheu',
  'Ntchisi', 'Phalombe', 'Rumphi', 'Salima', 'Thyolo', 'Zomba'
];

export default function PersonalDetailsPage() {
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '',
    dob: '',
    nationality: '',
    nationalId: '',
    homeDistrict: '',
    physicalAddress: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }
  
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  try {
    const response = await fetch('/api/personal-details', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const result = await response.json();

    if (result.success) {
      alert('Personal details submitted successfully!');
      // optionally reset form here
      setForm({
        firstName: '',
        middleName: '',
        lastName: '',
        gender: '',
        dob: '',
        nationality: '',
        nationalId: '',
        homeDistrict: '',
        physicalAddress: '',
      });
    } else {
      alert('Failed to submit personal details: ' + result.error);
    }
  } catch (error) {
    alert('An unexpected error occurred');
    console.error(error);
  }
}


  return (
    <>
      <ProgressIndicator currentStep={2} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-green-900">Personal Details</h1>
        <form onSubmit={handleSubmit}>

          {/* First Name */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="firstName">
            First Name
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

          {/* Middle Name */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="middleName">
            Middle Name (Optional)
          </label>
          <div className="relative mb-4">
            <MoreHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="middleName"
              name="middleName"
              value={form.middleName}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Last Name */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="lastName">
            Last Name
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

          {/* Gender */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="gender">
            Gender
          </label>
          <div className="relative mb-4">
            <Venus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date of Birth */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="dob">
            Date of Birth
          </label>
          <div className="relative mb-4">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="date"
              id="dob"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Nationality */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="nationality">
            Nationality
          </label>
          <div className="relative mb-6">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="nationality"
              name="nationality"
              value={form.nationality}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white"
            >
              <option value="">Select Country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {/* National ID */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="nationalId">
            National ID Number
          </label>
          <div className="relative mb-6">
            <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="nationalId"
              name="nationalId"
              value={form.nationalId}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded"
            />
          </div>

          {/* Home District (Dropdown) */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="homeDistrict">
            Home District
          </label>
          <div className="relative mb-6">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="homeDistrict"
              name="homeDistrict"
              value={form.homeDistrict}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded bg-white"
            >
              <option value="">Select District</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          {/* Physical Address */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="physicalAddress">
            Physical Address / Place of Residence
          </label>
          <div className="relative mb-6">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              id="physicalAddress"
              name="physicalAddress"
              value={form.physicalAddress}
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

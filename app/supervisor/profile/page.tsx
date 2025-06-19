'use client';

import { useEffect, useState } from 'react';

type SupervisorData = {
  name: string;
  email: string;
  phone: string;
  nationalId: string;
  gender: string;
  dob: string;
  department: string;
  address: string;
  postalAddress: string;
  photoUrl?: string; // for existing profile image
};

export default function SupervisorProfilePage() {
  const [form, setForm] = useState<SupervisorData>({
    name: '',
    email: '',
    phone: '',
    nationalId: '',
    gender: '',
    dob: '',
    department: '',
    address: '',
    postalAddress: '',
  });

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState<boolean>(true);

  // Simulate fetching supervisor data from an API
  useEffect(() => {
    // Replace with actual API call
    const fetchSupervisorData = async () => {
      const mockData: SupervisorData = {
        name: 'John Doe',
        email: 'johndoe@example.com',
        phone: '0999123456',
        nationalId: '123456789',
        gender: 'Male',
        dob: '1990-01-01',
        department: 'Cleaning Services',
        address: 'Mzuzu University',
        postalAddress: 'P.O. Box 123, Mzuzu',
        photoUrl: '/uploads/john.jpg',
      };

      setForm(mockData);
      setPhotoPreview(mockData.photoUrl || '');
      setLoading(false);
    };

    fetchSupervisorData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name) newErrors.name = 'Full Name is required';
    if (!form.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!form.phone) newErrors.phone = 'Phone number is required';
    if (!form.nationalId) newErrors.nationalId = 'National ID is required';
    if (!form.gender) newErrors.gender = 'Gender is required';
    if (!form.dob) newErrors.dob = 'Date of Birth is required';
    if (!form.department) newErrors.department = 'Department is required';
    if (!form.address) newErrors.address = 'Physical address is required';
    if (!form.postalAddress) newErrors.postalAddress = 'Postal address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (photo) formData.append('photo', photo);

    // Send formData to your backend
    alert('Profile updated successfully!');
    console.log('Submitted data:', Object.fromEntries(formData.entries()));
  };

  if (loading) return <p className="p-6 ml-64">Loading supervisor profile...</p>;

  return (
     <main className="p-6 md:p-10 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-green-800 mb-6">Supervisor Profile</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow max-w-3xl space-y-4"
        encType="multipart/form-data"
      >
        {/* Profile Photo Upload */}
        <div>
          <label className="block text-sm font-medium">Profile Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="mt-1 w-full border rounded px-3 py-2"
          />
          {photoPreview && (
            <img
              src={photoPreview}
              alt="Profile Preview"
              className="mt-3 w-32 h-32 object-cover rounded-full border"
            />
          )}
        </div>

        {/* Form Fields */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
          </div>

          {/* National ID */}
          <div>
            <label className="block text-sm font-medium">National ID</label>
            <input
              type="text"
              name="nationalId"
              value={form.nationalId}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.nationalId && <p className="text-red-500 text-sm">{errors.nationalId}</p>}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium">Department</label>
            <input
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.department && <p className="text-red-500 text-sm">{errors.department}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium">Physical Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
          </div>

          {/* Postal Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium">Postal Address</label>
            <input
              type="text"
              name="postalAddress"
              value={form.postalAddress}
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.postalAddress && (
              <p className="text-red-500 text-sm">{errors.postalAddress}</p>
            )}
          </div>
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            className="bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800"
          >
            Update Profile
          </button>
        </div>
      </form>
    </main>
  );
}

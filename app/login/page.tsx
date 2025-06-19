'use client';

import { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setError('');

  try {
    const res = await fetch('http://127.0.0.1:8000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || 'Login failed');
      return;
    }

    // ✅ Save token and user to localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('applicant', JSON.stringify(data.user));

    // ✅ Redirect based on role
    const role = data.user.role.toLowerCase();

    if (role === 'admin') {
      router.push('/admin/dashboard');
    } else if (role === 'supervisor') {
      router.push('/supervisor/dashboard');
    } else if (role === 'cleaner') {
      router.push('/cleaner/dashboard');
    } else {
      setError('Unknown role');
    }

  } catch (err) {
    setError('Something went wrong');
  }
}

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded shadow"
      >
        <h1 className="text-3xl font-bold mb-6 text-black text-center">
        Cleaning System
  
        </h1>
        <h2 className="text-3xl font-bold mb-6 text-black text-center">Login</h2>

        <label className="block mb-2 font-semibold text-gray-600" htmlFor="email">
          Email
        </label>
        <div className="relative mb-4">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="Your email address"
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <label className="block mb-2 font-semibold text-gray-600" htmlFor="password">
          Password
        </label>
        <div className="relative mb-4">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            id="password"
            name="password"
            type="password"
            required
            value={form.password}
            onChange={handleChange}
            placeholder="Your password"
            className="w-full pl-10 border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {error && (
          <p className="text-red-600 mb-4 font-semibold text-center">{error}</p>
        )}

        <Link href="/forgot" className="text-green-700 hover:underline flex justify-center font-semibold mb-4">
          Forgot password?
        </Link>

        <button
          type="submit"
          className="bg-gray-400 hover:bg-blue-900 text-white font-semibold px-6 py-2 rounded w-full"
        >
          Login
        </button>

        <p className="mt-6 text-center text-gray-600">
          Don't have an account?{' '}
          <Link href="/apply" className="text-green-700 hover:underline font-semibold">
            Sign up now
          </Link>
        </p>
      </form>
    </main>
  );
}

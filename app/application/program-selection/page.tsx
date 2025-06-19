'use client';

import { useState } from 'react';
import {
  BookOpen,
  BookMarked,
  GraduationCap
} from 'lucide-react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';

export default function ProgramSelectionPage() {
  const [form, setForm] = useState({
    studyMode: '',
    firstChoice: '',
    secondChoice: '',
    thirdChoice: '',
    fourthChoice: '',
    fifthChoice: '',
    sixthChoice: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Program selection submitted successfully!');
    console.log(form); // You can replace this with actual submission logic
  }

  const odlPrograms = [
    'Bachelor of Education in Languages',
    'Bachelor of Education in Social and Environmental Sciences',
    'Bachelor of Education in Science',
    'Bachelor of Education in Mathematics',
    'Bachelor of Education in Primary Education',
    'Bachelor of Education in Early Childhood Development',
    'Bachelor of Library and Information Science',
    'Bachelor of Science in Information and Communication Technology (ICT)',
  ];

  return (
    <>
      <ProgressIndicator currentStep={6} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-green-900">Program Selection</h1>
        <form onSubmit={handleSubmit}>
          {/* Study Mode */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="studyMode">
            Study Mode
          </label>
          <div className="relative mb-6">
            <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <select
              id="studyMode"
              name="studyMode"
              value={form.studyMode}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-green-800 rounded"
            >
              <option value="">Select a study mode</option>
              <option value="ODL">ODL</option>
              <option value="Upgrading">Upgrading</option>
              <option value="Postgraduate">Postgraduate</option>
            </select>
          </div>

          {/* Program Choices */}
          {[
            { label: 'First Choice Program', name: 'firstChoice' },
            { label: 'Second Choice Program', name: 'secondChoice' },
            { label: 'Third Choice Program', name: 'thirdChoice' },
            { label: 'Fourth Choice Program', name: 'fourthChoice' },
            { label: 'Fifth Choice Program', name: 'fifthChoice' },
            { label: 'Sixth Choice Program', name: 'sixthChoice' }
          ].map(({ label, name }, index) => (
            <div key={name}>
              <label className="block font-semibold mb-1 text-gray-600" htmlFor={name}>
                {label}
              </label>
              <div className="relative mb-4">
                {(index === 0 || index === 1)
                  ? <BookMarked className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  : <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />}
                <select
                  id={name}
                  name={name}
                  value={form[name as keyof typeof form]}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-green-800 rounded"
                >
                  <option value="">Select a program</option>
                  {odlPrograms.map((program) => (
                    <option key={program} value={program}>{program}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}

          <Button2 />
        </form>
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';
import { Building2, Receipt } from 'lucide-react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';

export default function ApplicationFeesPage() {
  const [form, setForm] = useState({
    depositSlip: null as File | null,
  });

  const bankName = 'National Bank of Malawi';
  const accountNumber = '000123456789';

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, depositSlip: file }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.depositSlip) {
      alert('Please upload your deposit slip.');
      return;
    }
    alert('Deposit slip submitted successfully!');
    console.log('Uploaded File:', form.depositSlip);
    // Here you'd typically send the file to your backend or API
  }

  return (
    <>
      <ProgressIndicator currentStep={9} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 flex justify-center text-green-900">Application Fee Payment</h1>
        <form onSubmit={handleSubmit}>
        

          {/* Deposit Slip Upload */}
          <label className="block font-semibold mb-1 text-gray-600" htmlFor="depositSlip">
            Upload Deposit Slip
          </label>
          <div className="relative mb-6">
            <Receipt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="file"
              id="depositSlip"
              name="depositSlip"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-green-800 rounded file:border-0 file:bg-green-700 file:text-white file:py-1 file:px-3"
            />
          </div>

          <Button2 />
        </form>
      </div>
    </>
  );
}

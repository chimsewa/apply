'use client';

import { useState } from 'react';
import { FileText, CreditCard, Receipt } from 'lucide-react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';

export default function DocumentsUploadPage() {
  const [files, setFiles] = useState({
    msce: null as File | null,
    id: null as File | null,
    paymentProof: null as File | null,
  });

  const [uploadResult, setUploadResult] = useState<any>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles && selectedFiles.length > 0) {
      setFiles((prev) => ({
        ...prev,
        [name]: selectedFiles[0],
      }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const formData = new FormData();
    if (files.msce) formData.append('msce', files.msce);
    if (files.id) formData.append('id', files.id);
    if (files.paymentProof) formData.append('paymentProof', files.paymentProof);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const result = await res.json();
    if (res.ok) {
      setUploadResult(result.record);
      alert('Documents uploaded successfully!');
    } else {
      alert(result.error || 'Upload failed');
    }
  }

  function renderPreview(label: string, filename: string, key: string) {
    const ext = filename.split('.').pop()?.toLowerCase();
    const isImage = ext === 'jpg' || ext === 'jpeg' || ext === 'png';

    return (
      <div key={key} className="mb-4">
        <p className="text-sm text-gray-700">{label}:</p>
        {isImage ? (
          <img
            src={`/uploads/${filename}`}
            alt={label}
            className="w-full max-w-xs border rounded"
          />
        ) : (
          <a
            href={`/uploads/${filename}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            View {label}
          </a>
        )}
      </div>
    );
  }

  return (
    <>
      <ProgressIndicator currentStep={7} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-green-900">Upload Documents</h1>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* MSCE Certificate */}
          <label className="block font-semibold text-gray-500 mb-1" htmlFor="msce">
            MSCE/Equivalent Certificate
          </label>
          <div className="relative mb-4">
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="file"
              name="msce"
              id="msce"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              required
              className="w-full pl-10 border border-green-800 p-2 rounded"
            />
          </div>

          {/* National ID or Passport */}
          <label className="block font-semibold text-gray-500 mb-1" htmlFor="id">
            National ID or Passport
          </label>
          <div className="relative mb-4">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="file"
              name="id"
              id="id"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              required
              className="w-full pl-10 border border-green-800 p-2 rounded"
            />
          </div>

          <Button2 />
        </form>

        {/* Show Uploaded File Preview */}
        {uploadResult && (
          <div className="mt-6 border-t pt-4">
            <h2 className="text-green-800 font-semibold mb-3">Uploaded Files</h2>
            {uploadResult.msce && renderPreview('MSCE Certificate', uploadResult.msce, 'msce')}
            {uploadResult.id && renderPreview('National ID or Passport', uploadResult.id, 'id')}
            {uploadResult.paymentProof && renderPreview('Payment Proof', uploadResult.paymentProof, 'paymentProof')}
          </div>
        )}
      </div>
    </>
  );
}

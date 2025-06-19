'use client';

import { useState } from 'react';
import ProgressIndicator from '@/componets/ProgressIndicator';
import Button2 from '@/componets/Button2';
import Button from '@/componets/Button';

function generateReferenceNumber(): string {
  const prefix = 'MZU';
  const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${date}-${random}`;
}

export default function FinalSubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ref = generateReferenceNumber();
    setReferenceNumber(ref);
    setSubmitted(true);

    // TODO: You can also send the reference number to your backend or store it with the application record
  };

  return (
    <>
      <ProgressIndicator currentStep={8} />
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-green-900">Final Submission</h1>

        {!submitted ? (
          <form onSubmit={handleFinalSubmit}>
            <p className="mb-6 text-gray-600">
              Please review all your information before submitting. Once submitted, you will not be able to edit your application.
            </p>

            <div className="mb-4 p-4 bg-yellow-100 text-yellow-800 rounded">
              <strong>Disclaimer:</strong> Submitting this application confirms that all the information provided is true and correct to the best of your knowledge.
            </div>

            <Button2 />
          </form>
        ) : (
          <div className="text-center text-green-700 font-semibold space-y-4">
            <p>🎉 Your application has been successfully submitted!</p>
            <div className="bg-green-100 border border-green-400 text-green-800 p-4 rounded">
              <p>Your reference number is:</p>
              <p className="text-xl font-bold">{referenceNumber}</p>
              <p className="text-sm text-gray-700 mt-1">Use this reference number when making payment or write it ontop of
                your deposit slip.</p>
                <h3 className='text-orange-700'>Note: The deposited Amount is non refundable!!</h3>
                
            </div>
           
          </div>
        )
        }
      </div>
    </>
  );
}

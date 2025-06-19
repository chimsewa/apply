'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    // Clear session or token (if any)
    localStorage.clear();
    sessionStorage.clear();

    // Redirect to login page
    router.push('/login');
  }, [router]);

  return (
    <div className="p-6">
      <p>Logging you out...</p>
    </div>
  );
}

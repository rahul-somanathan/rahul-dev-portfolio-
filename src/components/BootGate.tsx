'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BootGate() {
  const router = useRouter();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const seen = window.localStorage.getItem('hasBooted');
    if (!seen) router.replace('/boot');
  }, [router]);
  return null;
}

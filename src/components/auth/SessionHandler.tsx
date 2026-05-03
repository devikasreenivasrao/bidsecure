'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';
import { useToast } from '@/store/useToast';
import { useRouter, usePathname } from 'next/navigation';

export function SessionHandler() {
  const { session, logout } = useStore();
  const { addToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (session) {
      if (session.expiresAt < Date.now()) {
        logout();
        addToast({
          title: 'Session Expired',
          description: 'Your session has expired. Please login again.',
          type: 'warning'
        });
        
        // Redirect to login if on a protected route
        if (pathname.includes('/admin') || pathname.includes('/security') || pathname.includes('/dashboard') || pathname.includes('/create')) {
          router.push('/login');
        }
      }
    }
  }, [session, logout, addToast, router, pathname, mounted]);

  return null;
}

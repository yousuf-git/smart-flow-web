'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MobileLayout } from '@/components/layouts/mobile-layout';
import { useAuthStore } from '@/stores/auth.store';
import { FullPageLoader } from '@/components/shared/loading';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, user, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'user')) {
      router.push('/login');
    }
  }, [isAuthenticated, user, isLoading, router]);

  if (isLoading) {
    return <FullPageLoader />;
  }

  if (!isAuthenticated || user?.role !== 'user') {
    return <FullPageLoader text="Redirecting..." />;
  }

  return <MobileLayout>{children}</MobileLayout>;
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';
import { DashboardLayout } from '@/components/layouts/dashboard-layout';
import { FullPageLoader } from '@/components/shared/loading';

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'manager')) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, user, router]);

  if (isLoading) {
    return <FullPageLoader />;
  }

  if (!isAuthenticated || user?.role !== 'manager') {
    return <FullPageLoader />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}

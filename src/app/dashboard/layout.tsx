// src/app/dashboard/layout.tsx
import { redirect } from 'next/navigation';
import { getAuthPayload } from '@/lib/auth';
import AppShell from '@/components/layout/AppShell';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const payload = await getAuthPayload();
  if (!payload) redirect('/auth/login');
  if (payload.role === 'admin') redirect('/admin');

  return <AppShell role="customer">{children}</AppShell>;
}

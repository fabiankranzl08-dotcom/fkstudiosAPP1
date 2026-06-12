// src/app/admin/layout.tsx
import { redirect } from 'next/navigation';
import { getAuthPayload } from '@/lib/auth';
import AppShell from '@/components/layout/AppShell';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const payload = await getAuthPayload();
  if (!payload) redirect('/auth/login');
  if (payload.role !== 'admin') redirect('/dashboard');

  return <AppShell role="admin">{children}</AppShell>;
}

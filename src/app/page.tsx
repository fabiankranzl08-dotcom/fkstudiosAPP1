// src/app/page.tsx
import { redirect } from 'next/navigation';
import { getAuthPayload } from '@/lib/auth';

export default async function HomePage() {
  const payload = await getAuthPayload();
  if (!payload) redirect('/auth/login');
  if (payload.role === 'admin') redirect('/admin');
  redirect('/dashboard');
}

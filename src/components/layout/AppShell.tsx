// src/components/layout/AppShell.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, FolderOpen, Bell, Settings,
  LogOut, Menu, X, Users, Shield,
} from 'lucide-react';
import type { UserRole } from '@/types';
import clsx from 'clsx';

interface NavItem { href: string; label: string; icon: React.ReactNode; }

const customerNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { href: '/dashboard/projects', label: 'Projekte', icon: <FolderOpen size={18} /> },
  { href: '/dashboard/notifications', label: 'Benachrichtigungen', icon: <Bell size={18} /> },
  { href: '/dashboard/settings', label: 'Einstellungen', icon: <Settings size={18} /> },
];

const adminNav: NavItem[] = [
  { href: '/admin', label: 'Übersicht', icon: <Shield size={18} /> },
  { href: '/admin/customers', label: 'Kunden', icon: <Users size={18} /> },
  { href: '/admin/projects', label: 'Projekte', icon: <FolderOpen size={18} /> },
  { href: '/admin/notifications', label: 'Benachrichtigungen', icon: <Bell size={18} /> },
];

export default function AppShell({
  children,
  role,
}: {
  children: React.ReactNode;
  role: UserRole;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = role === 'admin' ? adminNav : customerNav;

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/auth/login');
  }

  return (
    <div className="min-h-dvh flex flex-col md:flex-row bg-brand-black">
      {/* ── Sidebar (desktop) ─────────────────────────────────── */}
      <aside className="hidden md:flex flex-col w-60 border-r border-brand-border bg-brand-dark sticky top-0 h-screen">
        <div className="p-6 border-b border-brand-border">
          <span className="font-display text-lg font-bold text-gradient">
            VIDEO<span className="text-brand-text/50 font-light">PRO</span>
          </span>
          {role === 'admin' && (
            <span className="ml-2 text-xs bg-brand-gold/20 text-brand-gold px-2 py-0.5 rounded-full">
              Admin
            </span>
          )}
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all',
                pathname === item.href
                  ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20'
                  : 'text-brand-muted hover:text-brand-text hover:bg-brand-card'
              )}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm text-brand-muted hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut size={18} /> Abmelden
          </button>
        </div>
      </aside>

      {/* ── Mobile header ──────────────────────────────────────── */}
      <header className="md:hidden sticky top-0 z-50 bg-brand-dark/95 backdrop-blur border-b border-brand-border safe-top">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="font-display font-bold text-gradient">VIDEOPRO</span>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-brand-muted p-1">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-brand-border p-3 space-y-1 animate-fade-in">
            {nav.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all',
                  pathname === item.href
                    ? 'bg-brand-gold/10 text-brand-gold'
                    : 'text-brand-muted hover:text-brand-text'
                )}
              >
                {item.icon} {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm text-brand-muted hover:text-red-400 transition-all"
            >
              <LogOut size={18} /> Abmelden
            </button>
          </nav>
        )}
      </header>

      {/* ── Content ───────────────────────────────────────────── */}
      <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 max-w-5xl">
        {children}
      </main>

      {/* ── Mobile bottom nav ──────────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-brand-dark/95 backdrop-blur border-t border-brand-border safe-bottom z-50">
        <div className="flex">
          {nav.slice(0, 4).map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'flex-1 flex flex-col items-center gap-0.5 py-3 text-xs transition-all',
                pathname === item.href ? 'text-brand-gold' : 'text-brand-muted'
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

// src/app/auth/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Anmelden' };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex items-center justify-center p-4 bg-brand-black">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-gold/3 rounded-full blur-3xl" />
      </div>
      <div className="relative w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="font-display text-2xl font-bold text-gradient tracking-wide">
            VIDEO<span className="text-brand-text/60 font-light">PRO</span>
          </span>
          <p className="text-brand-muted text-sm mt-1">Kundenportal</p>
        </div>
        {children}
      </div>
    </div>
  );
}

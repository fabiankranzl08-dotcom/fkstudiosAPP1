// src/app/auth/forgot-password/page.tsx
'use client';
import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: implement email reset in Ausbaustufe 2
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card text-center space-y-4">
        <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto">
          <Mail className="text-brand-gold" size={20} />
        </div>
        <h2 className="font-display text-lg font-semibold">E-Mail gesendet</h2>
        <p className="text-brand-muted text-sm">
          Falls ein Konto mit dieser E-Mail existiert, erhalten Sie in Kürze eine Nachricht mit einem Reset-Link.
        </p>
        <Link href="/auth/login" className="btn-ghost inline-flex">
          <ArrowLeft size={16} /> Zurück zur Anmeldung
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1 className="font-display text-xl font-semibold mb-2">Passwort zurücksetzen</h1>
      <p className="text-brand-muted text-sm mb-6">
        Geben Sie Ihre E-Mail ein und wir senden Ihnen einen Reset-Link.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">E-Mail</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
            placeholder="name@firma.at" className="w-full" />
        </div>
        <button type="submit" className="btn-primary w-full">
          <Mail size={16} /> Reset-Link senden
        </button>
      </form>
      <div className="mt-4 text-center">
        <Link href="/auth/login" className="text-sm text-brand-muted hover:text-brand-gold transition-colors inline-flex items-center gap-1">
          <ArrowLeft size={14} /> Zurück zur Anmeldung
        </Link>
      </div>
    </div>
  );
}

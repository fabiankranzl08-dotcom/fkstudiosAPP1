// src/app/auth/login/page.tsx
'use client';
import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LogIn } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error || 'Anmeldung fehlgeschlagen'); return; }
      router.push(json.data.role === 'admin' ? '/admin' : '/dashboard');
    } catch {
      setError('Netzwerkfehler. Bitte erneut versuchen.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h1 className="font-display text-xl font-semibold mb-6">Anmelden</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">E-Mail</label>
          <input
            type="email" required autoComplete="email"
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="name@firma.at" className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">Passwort</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'} required
              value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" className="w-full pr-12"
            />
            <button
              type="button" onClick={() => setShowPw(!showPw)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          <LogIn size={16} />
          {loading ? 'Anmelden…' : 'Anmelden'}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-brand-border text-center space-y-2">
        <Link href="/auth/forgot-password" className="text-sm text-brand-muted hover:text-brand-gold transition-colors">
          Passwort vergessen?
        </Link>
        <p className="text-sm text-brand-muted">
          Noch kein Konto?{' '}
          <Link href="/auth/register" className="text-brand-gold hover:underline">
            Registrieren
          </Link>
        </p>
      </div>
    </div>
  );
}

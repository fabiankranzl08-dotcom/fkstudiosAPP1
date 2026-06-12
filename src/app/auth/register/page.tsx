// src/app/auth/register/page.tsx
'use client';
import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', password: '', confirm: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwörter stimmen nicht überein.'); return; }
    if (form.password.length < 8) { setError('Passwort muss mindestens 8 Zeichen haben.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          password: form.password,
        }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error || 'Registrierung fehlgeschlagen'); return; }
      router.push('/dashboard');
    } catch {
      setError('Netzwerkfehler. Bitte erneut versuchen.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h1 className="font-display text-xl font-semibold mb-6">Konto erstellen</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-brand-muted mb-1.5">Vorname</label>
            <input type="text" required value={form.first_name} onChange={set('first_name')}
              placeholder="Max" className="w-full" />
          </div>
          <div>
            <label className="block text-sm text-brand-muted mb-1.5">Nachname</label>
            <input type="text" required value={form.last_name} onChange={set('last_name')}
              placeholder="Mustermann" className="w-full" />
          </div>
        </div>
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">E-Mail</label>
          <input type="email" required value={form.email} onChange={set('email')}
            placeholder="name@firma.at" className="w-full" />
        </div>
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">Passwort</label>
          <input type="password" required value={form.password} onChange={set('password')}
            placeholder="Mindestens 8 Zeichen" className="w-full" />
        </div>
        <div>
          <label className="block text-sm text-brand-muted mb-1.5">Passwort bestätigen</label>
          <input type="password" required value={form.confirm} onChange={set('confirm')}
            placeholder="Passwort wiederholen" className="w-full" />
        </div>

        {error && (
          <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          <UserPlus size={16} />
          {loading ? 'Registrieren…' : 'Konto erstellen'}
        </button>
      </form>

      <p className="mt-6 pt-5 border-t border-brand-border text-center text-sm text-brand-muted">
        Bereits registriert?{' '}
        <Link href="/auth/login" className="text-brand-gold hover:underline">Anmelden</Link>
      </p>
    </div>
  );
}

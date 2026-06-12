// src/app/admin/page.tsx
import { Metadata } from 'next';
import { query } from '@/lib/db';
import type { User, Project } from '@/types';

export const metadata: Metadata = { title: 'Admin – Übersicht' };

export default async function AdminPage() {
  const [users, projects] = await Promise.all([
    query<User>('SELECT id, first_name, last_name, email, role, is_active, created_at FROM users ORDER BY created_at DESC'),
    query<Project>('SELECT * FROM projects ORDER BY updated_at DESC LIMIT 10'),
  ]);

  const customerCount = users.filter(u => u.role === 'customer').length;
  const activeProjects = projects.filter(p => p.status !== 'completed').length;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold">Admin-Bereich</h1>
        <p className="text-brand-muted text-sm mt-1">Übersicht aller Kunden und Projekte</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Kunden gesamt', value: customerCount },
          { label: 'Projekte gesamt', value: projects.length },
          { label: 'Aktive Projekte', value: activeProjects },
          { label: 'Benutzer gesamt', value: users.length },
        ].map(s => (
          <div key={s.label} className="card text-center py-4">
            <p className="text-2xl font-display font-bold text-gradient">{s.value}</p>
            <p className="text-xs text-brand-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent customers */}
      <section>
        <h2 className="font-display text-lg font-semibold mb-4">Neue Kunden</h2>
        <div className="card p-0 overflow-hidden divide-y divide-brand-border">
          {users.filter(u => u.role === 'customer').slice(0, 5).map(u => (
            <div key={u.id} className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="text-sm font-medium">{u.first_name} {u.last_name}</p>
                <p className="text-xs text-brand-muted">{u.email}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${u.is_active ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                {u.is_active ? 'Aktiv' : 'Inaktiv'}
              </span>
            </div>
          ))}
          {users.filter(u => u.role === 'customer').length === 0 && (
            <p className="px-5 py-8 text-center text-brand-muted text-sm">Noch keine Kunden registriert.</p>
          )}
        </div>
      </section>

      {/* Recent projects */}
      <section>
        <h2 className="font-display text-lg font-semibold mb-4">Letzte Projekte</h2>
        <div className="card p-0 overflow-hidden divide-y divide-brand-border">
          {projects.slice(0, 5).map(p => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-brand-muted">{p.type}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-brand-gold">{p.progress_percent}%</p>
                <p className="text-xs text-brand-muted">{p.status}</p>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <p className="px-5 py-8 text-center text-brand-muted text-sm">Noch keine Projekte vorhanden.</p>
          )}
        </div>
      </section>
    </div>
  );
}

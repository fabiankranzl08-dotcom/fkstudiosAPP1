// src/app/dashboard/page.tsx
import { Metadata } from 'next';
import { getAuthPayload } from '@/lib/auth';
import { query } from '@/lib/db';
import type { Project, Notification } from '@/types';
import DashboardGreeting from '@/components/dashboard/DashboardGreeting';
import ProjectCard from '@/components/project/ProjectCard';
import NotificationItem from '@/components/dashboard/NotificationItem';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  const payload = await getAuthPayload();
  if (!payload) return null;

  const [projects, notifications] = await Promise.all([
    query<Project>(
      'SELECT * FROM projects WHERE user_id = ? ORDER BY updated_at DESC LIMIT 6',
      [payload.userId]
    ),
    query<Notification>(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
      [payload.userId]
    ),
  ]);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="space-y-8 animate-fade-in">
      <DashboardGreeting firstName={payload.email.split('@')[0]} />

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Projekte gesamt', value: projects.length },
          { label: 'In Bearbeitung', value: projects.filter(p => p.status !== 'completed').length },
          { label: 'Abgeschlossen', value: projects.filter(p => p.status === 'completed').length },
          { label: 'Benachrichtigungen', value: unreadCount },
        ].map(stat => (
          <div key={stat.label} className="card text-center py-4">
            <p className="text-2xl font-display font-bold text-gradient">{stat.value}</p>
            <p className="text-xs text-brand-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Projects */}
      <section>
        <h2 className="font-display text-lg font-semibold mb-4">Meine Projekte</h2>
        {projects.length === 0 ? (
          <div className="card text-center py-12 text-brand-muted">
            <p className="text-brand-muted">Noch keine Projekte vorhanden.</p>
            <p className="text-sm mt-1">Ihr Ansprechpartner legt Ihr Projekt demnächst an.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* Notifications */}
      {notifications.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">Letzte Benachrichtigungen</h2>
          <div className="card divide-y divide-brand-border p-0 overflow-hidden">
            {notifications.map(n => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

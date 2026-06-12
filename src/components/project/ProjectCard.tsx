// src/components/project/ProjectCard.tsx
import Link from 'next/link';
import type { Project } from '@/types';
import { PROJECT_MILESTONES, PROJECT_TYPES } from '@/types';
import { Calendar, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

const statusColors: Record<string, string> = {
  inquiry: 'bg-blue-400/10 text-blue-400',
  planning: 'bg-yellow-400/10 text-yellow-400',
  pre_production: 'bg-orange-400/10 text-orange-400',
  production: 'bg-purple-400/10 text-purple-400',
  rough_cut: 'bg-indigo-400/10 text-indigo-400',
  revision: 'bg-pink-400/10 text-pink-400',
  color_grading: 'bg-teal-400/10 text-teal-400',
  sound_design: 'bg-cyan-400/10 text-cyan-400',
  final_approval: 'bg-green-400/10 text-green-400',
  completed: 'bg-brand-gold/10 text-brand-gold',
  concept: 'bg-violet-400/10 text-violet-400',
};

export default function ProjectCard({ project }: { project: Project }) {
  const statusLabel = PROJECT_MILESTONES.find(m => m.key === project.status)?.label ?? project.status;
  const typeLabel = PROJECT_TYPES.find(t => t.key === project.type)?.label ?? project.type;

  return (
    <Link
      href={`/dashboard/projects/${project.id}`}
      className="card hover:border-brand-gold/30 transition-all duration-200 group block"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-brand-muted">{typeLabel}</p>
          <h3 className="font-display font-semibold text-brand-text group-hover:text-brand-gold transition-colors mt-0.5">
            {project.name}
          </h3>
        </div>
        <span className={clsx('text-xs px-2.5 py-1 rounded-full font-medium', statusColors[project.status] || 'bg-brand-border text-brand-muted')}>
          {statusLabel}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-brand-muted mb-1.5">
          <span>Fortschritt</span>
          <span>{project.progress_percent}%</span>
        </div>
        <div className="h-1.5 bg-brand-border rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-brand rounded-full transition-all duration-700"
            style={{ width: `${project.progress_percent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        {project.delivery_date && (
          <div className="flex items-center gap-1.5 text-xs text-brand-muted">
            <Calendar size={11} />
            {new Date(project.delivery_date).toLocaleDateString('de-AT')}
          </div>
        )}
        <ChevronRight size={14} className="text-brand-muted group-hover:text-brand-gold transition-colors ml-auto" />
      </div>
    </Link>
  );
}

// src/components/dashboard/NotificationItem.tsx
import type { Notification } from '@/types';
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import clsx from 'clsx';

const icons = {
  info: { icon: <Info size={14} />, color: 'text-blue-400' },
  success: { icon: <CheckCircle size={14} />, color: 'text-green-400' },
  warning: { icon: <AlertTriangle size={14} />, color: 'text-yellow-400' },
  error: { icon: <XCircle size={14} />, color: 'text-red-400' },
};

export default function NotificationItem({ notification: n }: { notification: Notification }) {
  const { icon, color } = icons[n.type];

  return (
    <div className={clsx('flex items-start gap-3 px-5 py-4', !n.is_read && 'bg-brand-gold/3')}>
      {!n.is_read && (
        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-2 flex-shrink-0" />
      )}
      {n.is_read && <div className="w-1.5" />}
      <span className={clsx('mt-0.5 flex-shrink-0', color)}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-brand-text">{n.title}</p>
        <p className="text-xs text-brand-muted mt-0.5 line-clamp-2">{n.message}</p>
      </div>
      <time className="text-xs text-brand-muted flex-shrink-0">
        {new Date(n.created_at).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })}
      </time>
    </div>
  );
}

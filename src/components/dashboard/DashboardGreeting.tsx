// src/components/dashboard/DashboardGreeting.tsx
export default function DashboardGreeting({ firstName }: { firstName: string }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Guten Morgen' : hour < 18 ? 'Guten Tag' : 'Guten Abend';

  return (
    <div>
      <h1 className="font-display text-2xl md:text-3xl font-bold">
        {greeting}, <span className="text-gradient capitalize">{firstName}</span>
      </h1>
      <p className="text-brand-muted text-sm mt-1">
        Willkommen in Ihrem Kundenportal.
      </p>
    </div>
  );
}

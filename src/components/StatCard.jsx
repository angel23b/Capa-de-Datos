import GlassCard from './GlassCard';

export default function StatCard({ value, label, detail, icon }) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-3xl font-black tracking-tight text-[color:var(--app-text)]">{value}</p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--app-text-muted)]">
            {label}
          </p>
          {detail ? <p className="mt-3 text-sm leading-6 text-[color:var(--app-text-muted)]">{detail}</p> : null}
        </div>
        {icon ? <div className="text-2xl text-[color:var(--app-primary)]">{icon}</div> : null}
      </div>
    </GlassCard>
  );
}
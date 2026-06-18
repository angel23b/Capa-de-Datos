export default function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`mb-8 flex flex-col gap-3 ${alignmentClass}`}>
      {eyebrow ? (
        <span className="inline-flex rounded-full border border-[color:var(--app-border)] bg-[color:var(--app-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">
          {eyebrow}
        </span>
      ) : null}
      <div className="max-w-3xl space-y-3">
        <h2 className="text-3xl font-black tracking-tight text-[color:var(--app-text)] md:text-5xl">{title}</h2>
        {description ? (
          <p className="text-base leading-7 text-[color:var(--app-text-muted)] md:text-lg">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
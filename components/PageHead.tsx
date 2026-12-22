export function PageHead({
  label,
  title,
  intro,
  count,
}: {
  label: string;
  title: string;
  intro: string;
  count?: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span className="text-signal">■</span> {label}
        {count && <span className="text-faint">· {count}</span>}
      </p>
      <h1 className="mt-5 text-[clamp(2.2rem,5.5vw,3.75rem)] font-light leading-[1.02] tracking-[-0.035em]">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
    </header>
  );
}

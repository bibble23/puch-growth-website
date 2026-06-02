type SectionHeaderProps = {
  number: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-10 grid max-w-5xl gap-3 md:grid-cols-[auto_1fr] md:items-start md:gap-7">
      <p className="section-number">{number}</p>
      <div>
        <h2 className="section-headline">{title}</h2>
        {subtitle ? <p className="mt-5 max-w-3xl text-[1.05rem] text-[var(--muted)]">{subtitle}</p> : null}
      </div>
    </header>
  );
}

interface SectionFrameProps {
  id: string;
  number: string;
  title: string;
  description: string;
}

export function SectionFrame({
  id,
  number,
  title,
  description,
}: SectionFrameProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-5 border-t border-border/70 py-12 sm:grid-cols-[5rem_1fr] sm:gap-8 sm:py-16"
      id={id}
    >
      <p aria-hidden="true" className="font-mono text-sm text-accent">
        {number}
      </p>
      <div>
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl" id={headingId}>
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          {description}
        </p>
      </div>
    </section>
  );
}

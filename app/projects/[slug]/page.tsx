import Link from "next/link";

export default function ProjectCaseStudyPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 py-10 sm:px-8 sm:py-16">
      <Link
        className="w-fit text-sm text-muted transition-colors hover:text-foreground"
        href="/#work"
      >
        <span aria-hidden="true">← </span>Back to selected work
      </Link>
      <article className="mt-20 border-t border-border/70 pt-8 sm:mt-28">
        <p className="font-mono text-sm text-accent">PROJECT CASE STUDY</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
          Case study
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          Detailed project content will be connected to its published Sanity
          entry in a later milestone.
        </p>
      </article>
    </main>
  );
}

import { SiteHeader } from "@/components/layout/site-header";
import { SectionFrame } from "@/components/sections/section-frame";

export default function Home() {
  return (
    <>
      <a
        className="sr-only rounded bg-surface px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        href="#main-content"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-6 sm:px-8" id="main-content">
        <section
          aria-labelledby="intro-heading"
          className="border-b border-border/70 py-10 sm:py-14"
          id="intro"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-accent">
            PERSONAL DEVELOPER PORTFOLIO
          </p>
          <h1
            className="mt-5 max-w-4xl text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-6xl"
            id="intro-heading"
          >
            A considered collection of work and ideas.
          </h1>
        </section>

        <section
          aria-labelledby="hero-heading"
          className="flex min-h-[24rem] flex-col items-start justify-center gap-6 py-16 sm:min-h-[30rem] sm:py-24"
          id="hero"
        >
          <p className="font-mono text-sm text-accent">01 / OVERVIEW</p>
          <h2
            className="max-w-3xl text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl"
            id="hero-heading"
          >
            Building thoughtful digital experiences.
          </h2>
          <a
            className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm text-foreground transition-colors hover:border-accent/70 hover:text-accent"
            href="#work"
          >
            Explore selected work <span aria-hidden="true" className="ml-2">↓</span>
          </a>
        </section>

        <div className="pb-8 sm:pb-12">
          <SectionFrame
            description="Background, interests, and approach."
            id="about"
            number="02"
            title="About"
          />
          <SectionFrame
            description="Selected projects, with room for dedicated case studies."
            id="work"
            number="03"
            title="Work"
          />
          <SectionFrame
            description="Tools and technologies used to make things."
            id="tech-stack"
            number="04"
            title="Tech stack"
          />
          <SectionFrame
            description="Professional learning and credentials."
            id="certificates"
            number="05"
            title="Certificates"
          />
          <SectionFrame
            description="Education and academic experience."
            id="academics"
            number="06"
            title="Academics"
          />
          <SectionFrame
            description="A simple place to find contact details and relevant links."
            id="contact"
            number="07"
            title="Contact"
          />
        </div>
      </main>
      <footer className="border-t border-border/70">
        <p className="mx-auto max-w-6xl px-6 py-6 text-sm text-muted sm:px-8">
          Personal developer portfolio
        </p>
      </footer>
    </>
  );
}

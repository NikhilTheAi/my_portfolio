const navigationItems = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#tech-stack", label: "Tech stack" },
  { href: "#certificates", label: "Certificates" },
  { href: "#academics", label: "Academics" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border/70">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 sm:px-8">
        <a
          className="font-mono text-sm font-medium tracking-wide text-foreground"
          href="#intro"
        >
          PORTFOLIO<span className="text-accent">.</span>
        </a>
        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="transition-colors hover:text-foreground"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

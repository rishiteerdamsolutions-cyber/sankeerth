export function Footer() {
  return (
    <footer className="border-t border-white/8 py-8">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              S<span className="text-cyber-blue">.</span> Sundrugu
            </span>
            <span className="text-xs text-text-muted">
              — Cybersecurity & AI Executive
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com/in/sankeerth"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-text-muted hover:text-cyber-blue transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:hello@sankeerth.com"
              className="text-xs text-text-muted hover:text-cyber-blue transition-colors"
            >
              Email
            </a>
            <span className="text-xs text-text-muted">
              United States
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

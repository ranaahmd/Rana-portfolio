"use client";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/60 bg-ink/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-tight text-paper focus-ring"
        >
          rana<span className="text-amber">.</span>dev
        </a>
        <ul className="hidden items-center gap-7 font-mono text-[0.78rem] text-ash md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-amber focus-ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full border border-amber/40 px-4 py-1.5 font-mono text-[0.72rem] uppercase tracking-wider text-amber transition-colors hover:bg-amber hover:text-ink focus-ring"
        >
          Say hello
        </a>
      </nav>
    </header>
  );
}

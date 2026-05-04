import { useState } from "react";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function Navbar({ name, theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-slate-50/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <Container className="py-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="text-lg font-semibold tracking-tight text-stone-950 dark:text-slate-50">
            {name}
          </a>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="inline-flex rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-sky-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 md:hidden"
              onClick={() => setIsOpen((value) => !value)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              Menu
            </button>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-stone-600 transition-colors duration-200 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {isOpen ? (
          <nav className="mt-4 grid gap-2 border-t border-slate-200 pt-4 dark:border-slate-800 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-sm text-stone-600 transition-colors duration-200 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </Container>
    </header>
  );
}

export default Navbar;

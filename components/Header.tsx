"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/#catalogo", label: "Bondis" },
  { href: "/guia", label: "Guía" },
  { href: "/sobre", label: "Proyecto" },
];

export function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("pbsu-theme", next ? "dark" : "light");
    } catch {
      /* noop */
    }
    setDark(next);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-asfalto-700/60 dark:bg-asfalto-950/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden>
            <rect width="64" height="64" rx="14" fill="#0d1424" />
            <rect x="10" y="14" width="44" height="30" rx="6" fill="#ffd23f" />
            <rect x="14" y="18" width="12" height="10" rx="2" fill="#0d1424" />
            <rect x="29" y="18" width="10" height="10" rx="2" fill="#0d1424" />
            <rect x="42" y="18" width="8" height="10" rx="2" fill="#0d1424" />
            <rect x="10" y="32" width="44" height="6" fill="#38a9e0" />
            <circle cx="21" cy="47" r="6" fill="#0d1424" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="45" cy="47" r="6" fill="#0d1424" stroke="#e2e8f0" strokeWidth="2" />
          </svg>
          <span className="min-w-0">
            <span className="block truncate text-sm font-black leading-tight">
              Bondis AR
            </span>
            <span className="block truncate text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Proton Bus Simulator Urbano
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href.split("#")[0]) && l.href !== "/#catalogo";
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-amarillo-400 text-asfalto-950"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-asfalto-800"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/BrianDev18/Pbsu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Repositorio en GitHub"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-asfalto-800"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.575.106.785-.25.785-.556 0-.274-.01-1-.015-1.965-3.197.695-3.87-1.54-3.87-1.54-.523-1.33-1.277-1.684-1.277-1.684-1.044-.714.08-.7.08-.7 1.155.082 1.762 1.186 1.762 1.186 1.026 1.758 2.693 1.25 3.35.955.104-.743.401-1.25.73-1.538-2.553-.29-5.236-1.277-5.236-5.684 0-1.256.449-2.283 1.184-3.088-.119-.29-.514-1.46.112-3.044 0 0 .965-.31 3.163 1.18a10.98 10.98 0 0 1 5.76 0c2.196-1.49 3.16-1.18 3.16-1.18.627 1.584.232 2.754.114 3.044.736.805 1.183 1.832 1.183 3.088 0 4.42-2.687 5.39-5.247 5.674.413.355.78 1.056.78 2.13 0 1.538-.014 2.778-.014 3.156 0 .308.207.667.79.554A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-asfalto-800"
          >
            {dark ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v3m0 14v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                <path d="M21.5 14.1A8.6 8.6 0 0 1 9.9 2.5a8.6 8.6 0 1 0 11.6 11.6Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

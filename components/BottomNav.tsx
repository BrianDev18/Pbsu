"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    href: "/",
    label: "Inicio",
    icon: (
      <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-8.5Z" />
    ),
  },
  {
    href: "/#catalogo",
    label: "Bondis",
    icon: (
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5V17a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17V6.5ZM7.5 7h9M7.5 11h9M7.5 15h2M14.5 15h2M7 18.5v1.5M17 18.5v1.5" />
    ),
  },
  {
    href: "/favoritos",
    label: "Favoritos",
    icon: (
      <path d="m12 20.3-1.4-1.3C5.4 14.4 2 11.3 2 7.6 2 4.5 4.4 2 7.5 2c1.7 0 3.4.8 4.5 2.1A6 6 0 0 1 16.5 2C19.6 2 22 4.5 22 7.6c0 3.7-3.4 6.8-8.6 11.4L12 20.3Z" />
    ),
  },
  {
    href: "/guia",
    label: "Guía",
    icon: (
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5v-16ZM4 19V5.5M8 7h7M8 11h7" />
    ),
  },
  {
    href: "/sobre",
    label: "Info",
    icon: (
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v1m0 4v1" />
    ),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md safe-bottom dark:border-asfalto-700/60 dark:bg-asfalto-950/95 md:hidden"
    >
      <ul className="mx-auto flex max-w-lg">
        {items.map((it) => {
          const active =
            it.href === "/#catalogo"
              ? false
              : it.href === "/"
                ? pathname === "/"
                : pathname.startsWith(it.href);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition ${
                  active
                    ? "text-amarillo-500 dark:text-amarillo-400"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill={it.label === "Favoritos" && active ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth={active ? 2.2 : 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {it.icon}
                </svg>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

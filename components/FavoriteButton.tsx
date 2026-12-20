"use client";

import { useEffect, useState } from "react";
import { isFav, onFavsChange, toggleFav } from "@/lib/store";
import { toast } from "@/lib/store";

export function FavoriteButton({
  slug,
  nombre,
  variant = "icon",
}: {
  slug: string;
  nombre: string;
  variant?: "icon" | "full";
}) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(isFav(slug));
    return onFavsChange(() => setFav(isFav(slug)));
  }, [slug]);

  function onClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleFav(slug);
    setFav(next);
    toast(next ? `♥ ${nombre} guardado en favoritos` : `${nombre} quitado de favoritos`);
  }

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={fav}
        className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition active:scale-95 ${
          fav
            ? "bg-rojo-bondi text-white"
            : "btn-ghost"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill={fav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
          <path d="m12 20.3-1.4-1.3C5.4 14.4 2 11.3 2 7.6 2 4.5 4.4 2 7.5 2c1.7 0 3.4.8 4.5 2.1A6 6 0 0 1 16.5 2C19.6 2 22 4.5 22 7.6c0 3.7-3.4 6.8-8.6 11.4L12 20.3Z" />
        </svg>
        {fav ? "Guardado" : "Guardar"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={fav ? "Quitar de favoritos" : "Guardar en favoritos"}
      aria-pressed={fav}
      className="rounded-full bg-white/90 p-2 text-slate-700 shadow-md backdrop-blur transition active:scale-90 dark:bg-asfalto-900/90 dark:text-slate-200"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${fav ? "text-rojo-bondi" : ""}`}
        fill={fav ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="m12 20.3-1.4-1.3C5.4 14.4 2 11.3 2 7.6 2 4.5 4.4 2 7.5 2c1.7 0 3.4.8 4.5 2.1A6 6 0 0 1 16.5 2C19.6 2 22 4.5 22 7.6c0 3.7-3.4 6.8-8.6 11.4L12 20.3Z" />
      </svg>
    </button>
  );
}

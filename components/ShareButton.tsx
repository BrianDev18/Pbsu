"use client";

import { toast } from "@/lib/store";

export function ShareButton({ title }: { title: string }) {
  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("🔗 Enlace copiado al portapapeles");
    } catch {
      /* el usuario canceló */
    }
  }

  return (
    <button type="button" onClick={share} className="btn-ghost">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 7l-4-4-4 4M12 3v13" />
      </svg>
      Compartir
    </button>
  );
}

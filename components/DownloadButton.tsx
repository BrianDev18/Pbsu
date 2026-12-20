"use client";

import { useState } from "react";
import type { Bus } from "@/data/types";
import { addLocalDownload, toast } from "@/lib/store";

export function DownloadButton({ bus }: { bus: Bus }) {
  const [busy, setBusy] = useState(false);

  async function download() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/download/${bus.slug}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${bus.slug}-v${bus.version}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      addLocalDownload(bus.slug);
      toast(`⬇ ¡Pack de ${bus.nombre} descargado! Instalalo con la guía.`);
    } catch {
      toast("No se pudo descargar el pack. Probá de nuevo en unos segundos.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={download}
      disabled={busy}
      className="btn-primary w-full disabled:opacity-60"
    >
      {busy ? (
        <>
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <path d="M21 12a9 9 0 1 1-6.2-8.5" strokeLinecap="round" />
          </svg>
          Preparando pack…
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 20h16" />
          </svg>
          Descargar mod para el juego
        </>
      )}
    </button>
  );
}

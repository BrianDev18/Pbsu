import { useId } from "react";
import type { Bus } from "@/data/types";
import { busArtInner } from "@/lib/skin";

/**
 * Vista previa del bondi. Dibujo compartido con la API de descarga
 * (que exporta la misma pieza como skin.svg dentro del pack).
 */
export function BusArt({ bus, className }: { bus: Bus; className?: string }) {
  const uid = useId().replace(/:/g, "") || "bus";

  return (
    <svg
      viewBox="0 0 840 340"
      className={className}
      role="img"
      aria-label={`Vista previa del bondi ${bus.linea} — ${bus.nombre}`}
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      dangerouslySetInnerHTML={{ __html: busArtInner(bus, uid) }}
    />
  );
}

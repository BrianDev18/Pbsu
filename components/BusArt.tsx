import { useId } from "react";
import type { Bus } from "@/data/types";
import { busArtInner } from "@/lib/skin";

export type BusView = "lateral" | "frontal" | "detalle";

function viewBoxFor(view: BusView): string {
  switch (view) {
    case "frontal":
      return "0 44 460 296";
    case "detalle":
      return "496 108 344 224";
    default:
      return "0 0 840 340";
  }
}

/**
 * Vista previa del bondi. Dibujo compartido con la API de descarga
 * (que exporta la misma pieza como textura dentro del pack).
 * `view` permite hacer zoom a regiones para la galería de la ficha.
 */
export function BusArt({
  bus,
  className,
  view = "lateral",
}: {
  bus: Bus;
  className?: string;
  view?: BusView;
}) {
  const uid = useId().replace(/:/g, "") || "bus";

  return (
    <svg
      viewBox={viewBoxFor(view)}
      className={className}
      role="img"
      aria-label={`Vista previa del bondi ${bus.linea} — ${bus.nombre}`}
      fontFamily="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      dangerouslySetInnerHTML={{ __html: busArtInner(bus, uid) }}
    />
  );
}

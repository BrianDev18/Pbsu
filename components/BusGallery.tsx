"use client";

import { useState } from "react";
import type { Bus } from "@/data/types";
import { BusArt, type BusView } from "./BusArt";

const VIEWS: { id: BusView; label: string; caption: string }[] = [
  { id: "lateral", label: "Lateral", caption: "Vista principal / lateral" },
  { id: "frontal", label: "Frontal", caption: "Frontal, parabrisas y puerta" },
  { id: "detalle", label: "Detalle", caption: "Cartel de línea y livery" },
];

export function BusGallery({ bus }: { bus: Bus }) {
  const [view, setView] = useState<BusView>("lateral");
  const active = VIEWS.find((v) => v.id === view) ?? VIEWS[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 dark:from-asfalto-800 dark:to-asfalto-900">
        <BusArt bus={bus} view={view} className="w-full" />
        <span className="absolute bottom-3 left-3 rounded-lg bg-asfalto-950/85 px-2.5 py-1 text-[11px] font-black text-white backdrop-blur">
          {active.caption}
        </span>
        <span className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-black text-asfalto-950 backdrop-blur dark:bg-asfalto-950/90 dark:text-amarillo-400">
          🇦🇷 {bus.provincia}
        </span>
      </div>

      <div className="flex gap-2" role="tablist" aria-label="Vistas del bondi">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={`flex-1 rounded-xl px-3 py-2 text-xs font-black transition ${
              view === v.id
                ? "bg-asfalto-950 text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950"
                : "bg-white text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100 dark:bg-asfalto-800 dark:text-slate-300 dark:ring-asfalto-600"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}

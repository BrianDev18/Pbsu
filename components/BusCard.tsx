import Link from "next/link";
import type { Bus } from "@/data/types";
import { VARIANT_LABEL } from "@/data/types";
import { formatDescargas } from "@/lib/format";
import { BusArt } from "./BusArt";
import { FavoriteButton } from "./FavoriteButton";

export function BusCard({ bus, rank }: { bus: Bus; rank?: number }) {
  const estadoColor =
    bus.estado === "Actual"
      ? "bg-verde-bondi/15 text-verde-bondi dark:bg-verde-bondi/20"
      : "bg-slate-500/15 text-slate-600 dark:text-slate-300";

  return (
    <Link
      href={`/bondis/${bus.slug}`}
      className="group card relative flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg dark:hover:shadow-amber-400/10"
    >
      {/* Número de posición (destacados) */}
      {rank !== undefined && (
        <span className="absolute left-3 top-3 z-10 rounded-lg bg-asfalto-950/85 px-2 py-1 text-xs font-black text-amarillo-400 backdrop-blur">
          #{rank}
        </span>
      )}

      <div className="relative bg-gradient-to-b from-slate-100 to-slate-200 dark:from-asfalto-800 dark:to-asfalto-900">
        <BusArt bus={bus} className="w-full" />
        <div className="absolute right-3 top-3">
          <FavoriteButton slug={bus.slug} nombre={bus.nombre} />
        </div>
        {bus.nuevo && (
          <span className="absolute bottom-2 left-3 rounded-md bg-celeste-bondi px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">
            Nuevo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-amarillo-500 dark:text-amarillo-400">
              🇦🇷 Línea {bus.linea} · {bus.ciudad}
            </p>
            <h3 className="mt-0.5 line-clamp-2 text-sm font-extrabold leading-snug">
              {bus.nombre}
            </h3>
          </div>
          <span className={`chip shrink-0 ${estadoColor}`}>{bus.estado}</span>
        </div>

        <dl className="grid grid-cols-1 gap-1 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex gap-1.5">
            <dt className="font-bold text-slate-500 dark:text-slate-500">Empresa:</dt>
            <dd className="truncate font-semibold">{bus.empresa}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-bold text-slate-500 dark:text-slate-500">Dueño:</dt>
            <dd className="truncate font-semibold">{bus.dueno}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-bold text-slate-500 dark:text-slate-500">Chasis:</dt>
            <dd className="truncate font-semibold">
              {bus.chasis} · {bus.carroceria}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-2.5 text-xs dark:border-asfalto-700">
          <span className="flex items-center gap-1 font-bold text-amarillo-500 dark:text-amarillo-400">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
              <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
            </svg>
            {bus.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1 font-bold text-slate-500 dark:text-slate-400">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
            </svg>
            {formatDescargas(bus.descargas)}
          </span>
          <span className="chip bg-slate-100 text-slate-600 dark:bg-asfalto-800 dark:text-slate-300">
            {VARIANT_LABEL[bus.variant]}
          </span>
        </div>
      </div>
    </Link>
  );
}

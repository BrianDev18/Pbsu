"use client";

import { useMemo, useState } from "react";
import type { Bus } from "@/data/types";
import { BusCard } from "./BusCard";
import { getFavs, onFavsChange } from "@/lib/store";
import { useEffect } from "react";

type SortKey = "destacados" | "descargas" | "rating" | "nuevos" | "az";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "destacados", label: "Destacados" },
  { key: "descargas", label: "Más descargados" },
  { key: "rating", label: "Mejor valorados" },
  { key: "nuevos", label: "Más nuevos" },
  { key: "az", label: "A – Z" },
];

export function BusGrid({
  buses,
  onlyFavorites = false,
  emptyMessage = "No encontramos bondis con esos filtros.",
}: {
  buses: Bus[];
  onlyFavorites?: boolean;
  emptyMessage?: string;
}) {
  const [q, setQ] = useState("");
  const [provincia, setProvincia] = useState("");
  const [estado, setEstado] = useState<"Todos" | "Actual" | "Clásico">("Todos");
  const [combustible, setCombustible] = useState("");
  const [compat, setCompat] = useState("");
  const [sort, setSort] = useState<SortKey>("destacados");
  const [favs, setFavs] = useState<string[]>([]);

  useEffect(() => setFavs(getFavs()), []);
  useEffect(() => onFavsChange(() => setFavs(getFavs())), []);

  const provincias = useMemo(
    () => Array.from(new Set(buses.map((b) => b.provincia))).sort(),
    [buses],
  );

  const list = useMemo(() => {
    let out = [...buses];
    if (onlyFavorites) out = out.filter((b) => favs.includes(b.slug));
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      out = out.filter((b) =>
        [
          b.nombre,
          b.linea,
          b.empresa,
          b.dueno,
          b.chasis,
          b.carroceria,
          b.provincia,
          b.ciudad,
          b.autorMod,
          b.ruta,
          ...b.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term),
      );
    }
    if (provincia) out = out.filter((b) => b.provincia === provincia);
    if (estado !== "Todos") out = out.filter((b) => b.estado === estado);
    if (combustible) out = out.filter((b) => b.combustible === combustible);
    if (compat) out = out.filter((b) => b.compat.includes(compat as "Android" | "PC"));

    switch (sort) {
      case "descargas":
        out.sort((a, b) => b.descargas - a.descargas);
        break;
      case "rating":
        out.sort((a, b) => b.rating - a.rating);
        break;
      case "nuevos":
        out.sort((a, b) => b.anio - a.anio);
        break;
      case "az":
        out.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
        break;
      default:
        out.sort(
          (a, b) =>
            Number(!!b.destacado) - Number(!!a.destacado) ||
            b.descargas - a.descargas,
        );
    }
    return out;
  }, [buses, favs, q, provincia, estado, combustible, compat, sort, onlyFavorites]);

  const active =
    q || provincia || estado !== "Todos" || combustible || compat || sort !== "destacados";

  function clear() {
    setQ("");
    setProvincia("");
    setEstado("Todos");
    setCombustible("");
    setCompat("");
    setSort("destacados");
  }

  const selectCls =
    "h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-amarillo-500 dark:border-asfalto-600 dark:bg-asfalto-800 dark:text-slate-200";

  return (
    <div className="flex flex-col gap-4">
      {/* Buscador */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="m21 21-4.3-4.3M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por línea, empresa, chasis, dueño, ciudad…"
            aria-label="Buscar bondis"
            className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:border-amarillo-500 dark:border-asfalto-600 dark:bg-asfalto-800 dark:text-white"
          />
        </div>

        {/* Chips de estado */}
        <div className="flex flex-wrap items-center gap-2">
          {(["Todos", "Actual", "Clásico"] as const).map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEstado(e)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                estado === e
                  ? "bg-asfalto-950 text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950"
                  : "bg-white text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100 dark:bg-asfalto-800 dark:text-slate-300 dark:ring-asfalto-600"
              }`}
            >
              {e === "Todos" ? "Todos los bondis" : e === "Actual" ? "Actuales" : "Clásicos"}
            </button>
          ))}
          <span className="ml-auto text-xs font-bold text-slate-500 dark:text-slate-400">
            {list.length} resultado{list.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Selects */}
        <div className="flex flex-wrap gap-2">
          <select value={provincia} onChange={(e) => setProvincia(e.target.value)} aria-label="Provincia" className={selectCls}>
            <option value="">Todas las provincias</option>
            {provincias.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select value={combustible} onChange={(e) => setCombustible(e.target.value)} aria-label="Combustible" className={selectCls}>
            <option value="">Todos los combustibles</option>
            <option value="Diésel">Diésel</option>
            <option value="Eléctrico">Eléctrico</option>
          </select>
          <select value={compat} onChange={(e) => setCompat(e.target.value)} aria-label="Plataforma" className={selectCls}>
            <option value="">Android y PC</option>
            <option value="Android">Solo Android</option>
            <option value="PC">Solo PC</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Ordenar" className={selectCls}>
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                Orden: {s.label}
              </option>
            ))}
          </select>
          {active && (
            <button
              type="button"
              onClick={clear}
              className="h-10 rounded-xl px-3 text-xs font-black text-rojo-bondi hover:bg-rojo-bondi/10"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Grilla */}
      {list.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="text-4xl" aria-hidden>
            🚌
          </span>
          <p className="font-bold text-slate-600 dark:text-slate-300">{emptyMessage}</p>
          <button type="button" onClick={clear} className="btn-primary">
            Ver todos los bondis
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <BusCard key={b.slug} bus={b} />
          ))}
        </div>
      )}
    </div>
  );
}

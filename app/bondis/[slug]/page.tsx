import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSES, getBus } from "@/data/buses";
import { VARIANT_LABEL } from "@/data/types";
import { BusArt } from "@/components/BusArt";
import { BusCard } from "@/components/BusCard";
import { DownloadButton } from "@/components/DownloadButton";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ShareButton } from "@/components/ShareButton";
import { DownloadCount } from "@/components/DownloadCount";
import { formatDescargas } from "@/lib/format";

export function generateStaticParams() {
  return BUSES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bus = getBus(slug);
  if (!bus) return { title: "Bondi no encontrado" };
  return {
    title: `Línea ${bus.linea} — ${bus.nombre}`,
    description: `${bus.nombre} de la línea ${bus.linea} (${bus.ciudad}). ${bus.descripcion.slice(0, 140)}…`,
  };
}

export default async function BondiPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bus = getBus(slug);
  if (!bus) notFound();

  const relacionados = BUSES.filter(
    (b) => b.slug !== bus.slug && (b.provincia === bus.provincia || b.carroceria === bus.carroceria),
  ).slice(0, 3);

  const ficha: [string, string][] = [
    ["Línea", bus.linea],
    ["Empresa", bus.empresa],
    ["Dueño en el juego", bus.dueno],
    ["Chasis", bus.chasis],
    ["Carrocería", bus.carroceria],
    ["Motor", bus.motor],
    ["Año", String(bus.anio)],
    ["Estado", bus.estado],
    ["Plazas", `${bus.pasajeros}`],
    ["Largo", `${bus.largoM} m`],
    ["Combustible", bus.combustible],
    ["Transmisión", bus.transmision],
    ["Potencia", `${bus.potenciaHp} HP`],
    ["Velocidad máx.", `${bus.velocidadMax} km/h`],
    ["Provincia", `${bus.provincia} — ${bus.ciudad}`],
    ["Recorrido típico", bus.ruta],
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb */}
      <nav aria-label="Miga de pan" className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-amarillo-500">
          Inicio
        </Link>
        <span aria-hidden>›</span>
        <Link href="/#catalogo" className="hover:text-amarillo-500">
          Catálogo
        </Link>
        <span aria-hidden>›</span>
        <span className="text-slate-700 dark:text-slate-200">Línea {bus.linea}</span>
      </nav>

      {/* Vista previa */}
      <section className="card overflow-hidden">
        <div className="bg-gradient-to-b from-slate-100 to-slate-200 dark:from-asfalto-800 dark:to-asfalto-900">
          <BusArt bus={bus} className="w-full" />
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3 p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip bg-asfalto-950 text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950">
                Línea {bus.linea}
              </span>
              <span className="chip bg-celeste-bondi/15 text-celeste-bondi dark:bg-celeste-bondi/20">
                {VARIANT_LABEL[bus.variant]}
              </span>
              <span className="chip bg-verde-bondi/15 text-verde-bondi">
                {bus.estado}
              </span>
              {bus.compat.map((c) => (
                <span
                  key={c}
                  className="chip bg-slate-100 text-slate-600 dark:bg-asfalto-800 dark:text-slate-300"
                >
                  {c === "Android" ? "🤖" : "🖥️"} {c}
                </span>
              ))}
            </div>
            <h1 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
              {bus.nombre}
            </h1>
            <p className="mt-1 text-sm font-bold text-slate-500 dark:text-slate-400">
              {bus.ciudad}, {bus.provincia} · {bus.empresa} · Mod de {bus.autorMod}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ShareButton title={`Bondi Línea ${bus.linea} — ${bus.nombre}`} />
            <FavoriteButton slug={bus.slug} nombre={bus.nombre} variant="full" />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Descripción + detalles */}
        <section className="flex flex-col gap-4 lg:col-span-2">
          <div className="card p-5">
            <h2 className="mb-2 text-lg font-black">Descripción</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
              {bus.descripcion}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {bus.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-asfalto-800 dark:text-slate-300"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h2 className="mb-3 text-lg font-black">✨ Características del mod</h2>
            <ul className="flex flex-col gap-2">
              {bus.detalles.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-verde-bondi" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha técnica */}
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-black">📋 Ficha técnica</h2>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {ficha.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-3 border-b border-dashed border-slate-200 pb-2 text-sm dark:border-asfalto-700"
                >
                  <dt className="font-bold text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="text-right font-extrabold text-slate-800 dark:text-slate-100">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Livery */}
          <div className="card p-5">
            <h2 className="mb-1 text-lg font-black">🎨 Livery — {bus.livery.nombre}</h2>
            <p className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Paleta exacta usada en la skin del mod
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                ["Base", bus.livery.base],
                ["Franja", bus.livery.stripe1],
                ["Detalle", bus.livery.stripe2],
                ["Acentos", bus.livery.accent],
                ["Techo", bus.livery.roof],
                ["Cartel", bus.livery.panel],
              ].map(([label, hex]) => (
                <div key={label} className="flex items-center gap-2 rounded-xl bg-slate-100 py-1.5 pl-1.5 pr-3 dark:bg-asfalto-800">
                  <span
                    className="h-8 w-8 rounded-lg ring-1 ring-black/10"
                    style={{ backgroundColor: hex as string }}
                    aria-hidden
                  />
                  <span className="text-xs">
                    <span className="block font-black">{label}</span>
                    <span className="block font-mono text-slate-500 dark:text-slate-400">
                      {hex as string}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Panel de descarga */}
        <aside className="flex flex-col gap-4">
          <div className="card sticky top-20 flex flex-col gap-4 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Pack del mod
                </p>
                <p className="text-2xl font-black">{bus.tamanoMb} MB</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Versión
                </p>
                <p className="text-2xl font-black">v{bus.version}</p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-100 p-3 text-center dark:bg-asfalto-800">
              <DownloadCount bus={bus} />
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                descargas · ★ {bus.rating.toFixed(1)}
              </p>
            </div>

            <DownloadButton bus={bus} />

            <ul className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li className="flex gap-1.5">
                <span aria-hidden>📦</span> Incluye manifest, skin SVG, ficha y leeme
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🤖</span> Android:{" "}
                <code className="font-mono">…/files/mods/{bus.slug}/</code>
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🖥️</span> PC:{" "}
                <code className="font-mono">…/mods/{bus.slug}/</code>
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>👤</span> Dueño: {bus.dueno}
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🛠️</span> Autor: {bus.autorMod}
              </li>
            </ul>

            <Link href="/guia" className="btn-ghost w-full">
              📖 Ver guía de instalación
            </Link>
          </div>
        </aside>
      </div>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-black">También te puede gustar</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((b) => (
              <BusCard key={b.slug} bus={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSES, getBus } from "@/data/buses";
import { VARIANT_LABEL } from "@/data/types";
import { BusCard } from "@/components/BusCard";
import { BusGallery } from "@/components/BusGallery";
import { DownloadButton } from "@/components/DownloadButton";
import { DownloadCount } from "@/components/DownloadCount";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ShareButton } from "@/components/ShareButton";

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
    description: `${bus.nombre} de la línea ${bus.linea} (${bus.ciudad}) para Proton Bus Simulator Urbano. ${bus.descripcion.slice(0, 140)}…`,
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
    ["Fabricante / chasis", bus.chasis],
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

  const sobreReal = `Este bondi replica una ${bus.carroceria} sobre chasis ${bus.chasis}, la configuración con la que rueda por ${bus.ciudad} (${bus.provincia}) la línea ${bus.linea}. Motor ${bus.motor.toLowerCase()} con ${bus.pasajeros} plazas y una carrocería de ${bus.largoM} m: el combo típico del transporte urbano argentino. ${
    bus.estado === "Clásico"
      ? "Es un modelo de época, conservado para el modo colección del simulador."
      : "Es una unidad actual, en servicio hoy mismo en la línea."
  }`;

  const faq = [
    {
      q: `¿Este mod de la línea ${bus.linea} funciona en Android y en PC?`,
      a: `Sí. El pack es un .zip con la estructura real de PBSU y sirve para Proton Bus Simulator Urbano en Android (7.0+) y en PC (Windows). Formato: .zip, sin comprimidos raros.`,
    },
    {
      q: "¿Cómo se instala?",
      a: `Extraé el zip en ${bus.compat.includes("Android") ? "Android/data/com.viamep.pbsu/files/buses/" : ""}${bus.compat.includes("PC") ? " o " : ""}Documentos/Proton Bus Mods/buses/ — el .ini queda directo en buses/ y la carpeta del bus al lado. También podés usar el botón + del juego. La guía completa está en la sección Guía.`,
    },
    {
      q: "¿Por qué el bus no aparece en la lista de vehículos?",
      a: "El pack incluye el .ini, la estructura y las texturas del livery, pero no el modelo 3D (.3ds): esos modelos los crean los modders en Blender 2.79. Para completarlo, agregá el modelo en la carpeta models/ y descomentá las líneas del .ini (todo explicado en el LEEME.md del zip).",
    },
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

      {/* Hero: galería + descarga (estilo protonbusmods) */}
      <section className="card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.5fr_1fr]">
          <div className="p-4 sm:p-5">
            <BusGallery bus={bus} />
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 p-5 dark:border-asfalto-700 lg:border-l lg:border-t-0">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip bg-asfalto-950 text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950">
                  Línea {bus.linea}
                </span>
                <span className="chip bg-celeste-bondi/15 text-celeste-bondi dark:bg-celeste-bondi/20">
                  {VARIANT_LABEL[bus.variant]}
                </span>
                <span className="chip bg-verde-bondi/15 text-verde-bondi">{bus.estado}</span>
                <span className="chip bg-slate-100 text-slate-600 dark:bg-asfalto-800 dark:text-slate-300">
                  🇦🇷 {bus.ciudad}
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
                {bus.nombre}
              </h1>
              <p className="mt-1 text-sm font-bold text-slate-500 dark:text-slate-400">
                Por {bus.autorMod} · {bus.empresa} · {bus.provincia}
              </p>
            </div>

            {/* Stats tipo sitio real */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-slate-100 py-2 text-center dark:bg-asfalto-800">
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                  <DownloadCount bus={bus} />
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Descargas</p>
              </div>
              <div className="rounded-xl bg-slate-100 py-2 text-center dark:bg-asfalto-800">
                <p className="text-sm font-black text-amarillo-500 dark:text-amarillo-400">
                  ★ {bus.rating.toFixed(1)}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Rating</p>
              </div>
              <div className="rounded-xl bg-slate-100 py-2 text-center dark:bg-asfalto-800">
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {bus.tamanoMb} MB
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">v{bus.version}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="chip bg-verde-bondi/15 text-verde-bondi">✓ .zip verificado</span>
              <span className="chip bg-slate-100 text-slate-600 dark:bg-asfalto-800 dark:text-slate-300">
                {bus.compat.join(" + ")}
              </span>
            </div>

            <DownloadButton bus={bus} />

            <div className="flex gap-2">
              <ShareButton title={`Bondi Línea ${bus.linea} — ${bus.nombre}`} />
              <FavoriteButton slug={bus.slug} nombre={bus.nombre} variant="full" />
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Contenido principal */}
        <section className="flex flex-col gap-4 lg:col-span-2">
          {/* Highlights */}
          <div className="card p-5">
            <h2 className="mb-2 text-lg font-black">Descripción</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
              {bus.descripcion}
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {bus.detalles.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-verde-bondi" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {bus.tags.map((t) => (
                <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-asfalto-800 dark:text-slate-300">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Compatibilidad (tabla estilo sitio real) */}
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-black">Compatibilidad y formato</h2>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {[
                ["Juego", "Proton Bus Simulator Urbano (PBSU)"],
                ["Plataformas", bus.compat.join(", ")],
                ["Formato", ".zip (.ini + carpeta)"],
                ["Texturas", "PNG optimizado"],
                ["Carpeta destino", "buses/"],
                ["Instalador", "Botón + del juego (v1309+)"],
                ["Versión del pack", `v${bus.version}`],
                ["Modelo 3D", "No incluido (.3ds aparte)"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-3 border-b border-dashed border-slate-200 pb-2 text-sm dark:border-asfalto-700"
                >
                  <dt className="font-bold text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="text-right font-extrabold text-slate-800 dark:text-slate-100">{v}</dd>
                </div>
              ))}
            </dl>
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
                  <dd className="text-right font-extrabold text-slate-800 dark:text-slate-100">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sobre el modelo real */}
          <div className="card p-5">
            <h2 className="mb-2 text-lg font-black">🇦🇷 Sobre el modelo real</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
              {sobreReal}
            </p>
          </div>

          {/* Livery */}
          <div className="card p-5">
            <h2 className="mb-1 text-lg font-black">🎨 Livery — {bus.livery.nombre}</h2>
            <p className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Paleta exacta usada en las texturas PNG del pack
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

          {/* FAQ */}
          <div className="card p-5">
            <h2 className="mb-3 text-lg font-black">Preguntas frecuentes</h2>
            <div className="flex flex-col gap-3">
              {faq.map((f) => (
                <details key={f.q} className="group rounded-xl bg-slate-50 p-3.5 dark:bg-asfalto-800">
                  <summary className="cursor-pointer list-none text-sm font-extrabold marker:hidden">
                    <span className="mr-2 inline-block text-amarillo-500 transition group-open:rotate-90 dark:text-amarillo-400">
                      ▶
                    </span>
                    {f.q}
                  </summary>
                  <p className="mt-2 pl-6 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Créditos */}
          <div className="card p-5">
            <h2 className="mb-2 text-lg font-black">Créditos</h2>
            <ul className="flex flex-col gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
              <li> autor del mod: <strong className="text-slate-800 dark:text-slate-100">{bus.autorMod}</strong></li>
              <li>Dueño en el juego: <strong className="text-slate-800 dark:text-slate-100">{bus.dueno}</strong></li>
              <li>Estructura del pack y texturas: <strong className="text-slate-800 dark:text-slate-100">Bondis AR</strong></li>
              <li>Respetá los créditos al redistribuir o repintar.</li>
            </ul>
          </div>
        </section>

        {/* Panel lateral del pack */}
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

            <ul className="flex flex-col gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li className="flex gap-1.5">
                <span aria-hidden>📦</span> .zip con <code className="font-mono">{bus.slug}.ini</code> + carpeta del bus
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🖼️</span> <code className="font-mono">textures/livery.png</code> y{" "}
                <code className="font-mono">skins/preview.png</code>
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🤖</span> Android:{" "}
                <code className="font-mono">…/com.viamep.pbsu/files/buses/</code>
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🖥️</span> PC:{" "}
                <code className="font-mono">Documentos/Proton Bus Mods/buses/</code>
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>👤</span> Dueño: {bus.dueno}
              </li>
              <li className="flex gap-1.5">
                <span aria-hidden>🛠️</span> Autor: {bus.autorMod}
              </li>
            </ul>

            <DownloadButton bus={bus} />

            <Link href="/guia" className="btn-ghost w-full">
              📖 Ver guía de instalación
            </Link>
          </div>
        </aside>
      </div>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-black">Más de la comunidad</h2>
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

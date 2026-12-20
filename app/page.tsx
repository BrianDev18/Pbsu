import Link from "next/link";
import { BUSES } from "@/data/buses";
import { BusCard } from "@/components/BusCard";
import { BusGrid } from "@/components/BusGrid";
import { formatDescargas } from "@/lib/format";

const destacados = BUSES.filter((b) => b.destacado).slice(0, 6);
const totalDescargas = BUSES.reduce((s, b) => s + b.descargas, 0);
const provincias = new Set(BUSES.map((b) => b.provincia)).size;
const electricos = BUSES.filter((b) => b.combustible === "Eléctrico").length;

const steps = [
  {
    n: "1",
    t: "Elegí tu bondi",
    d: "Buscá por línea, provincia, chasis o empresa. Mirá la vista previa, la ficha y el dueño en el juego.",
  },
  {
    n: "2",
    t: "Descargá el pack .zip",
    d: "Un zip con el .ini de definición (secciones [config], [folders], [doors]), las texturas PNG del livery y el leeme con las instrucciones reales.",
  },
  {
    n: "3",
    t: "Instalalo en PBSU",
    d: "Extraelo en la carpeta buses de Proton Bus Simulator Urbano (Android/data/com.viamep.pbsu/files/buses o Documentos/Proton Bus Mods/buses) y listo.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden rounded-3xl bg-asfalto-950 text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 0%, #38a9e0 0%, transparent 45%), radial-gradient(circle at 90% 20%, #ffd23f 0%, transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative px-6 pb-8 pt-10 sm:px-10 sm:pt-14">
          <span className="chip bg-amarillo-400 text-asfalto-950">
            🇦🇷 {BUSES.length} bondis · Android + PC
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl">
            Los bondis argentinos de{" "}
            <span className="text-amarillo-400">Proton Bus Simulator Urbano</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-slate-300 sm:text-base">
            Catálogo completo con vista previa, ficha técnica, empresa, dueño en el
            juego y <strong className="text-white">descarga del pack .zip con la
            estructura real de mod</strong> para Proton Bus Simulator Urbano (PBSU).
            Todo en tu teléfono o en la compu.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="#catalogo" className="btn-primary">
              🚌 Explorar catálogo
            </Link>
            <Link
              href="/guia"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition active:scale-95"
            >
              📖 Cómo instalarlo
            </Link>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 sm:max-w-lg">
            {[
              { k: `${BUSES.length}`, v: "bondis" },
              { k: `${provincias}`, v: "provincias" },
              { k: formatDescargas(totalDescargas), v: "descargas" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl bg-white/10 px-3 py-3 text-center backdrop-blur">
                <dt className="text-xl font-black text-amarillo-400 sm:text-2xl">{s.k}</dt>
                <dd className="text-[11px] font-bold uppercase tracking-wide text-slate-300">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Franja de ruta animada */}
        <div className="road-stripes h-2 w-full opacity-90" aria-hidden />
      </section>

      {/* ---------- DESTACADOS ---------- */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-black sm:text-2xl">⭐ Destacados de la semana</h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Los favoritos de la comunidad
            </p>
          </div>
          <Link href="#catalogo" className="shrink-0 text-sm font-black text-amarillo-500 hover:underline dark:text-amarillo-400">
            Ver todos →
          </Link>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
          {destacados.map((b, i) => (
            <div key={b.slug} className="w-[19rem] shrink-0 snap-start sm:w-[21rem]">
              <BusCard bus={b} rank={i + 1} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CÓMO FUNCIONA ---------- */}
      <section className="grid gap-4 sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="card flex flex-col gap-2 p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-asfalto-950 text-sm font-black text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950">
              {s.n}
            </span>
            <h3 className="font-extrabold">{s.t}</h3>
            <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
              {s.d}
            </p>
          </div>
        ))}
      </section>

      {/* ---------- CATÁLOGO ---------- */}
      <section id="catalogo" className="scroll-mt-20">
        <div className="mb-4">
          <h2 className="text-xl font-black sm:text-2xl">🚌 Catálogo completo</h2>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Filtrá por provincia, estado, combustible o plataforma
          </p>
        </div>
        <BusGrid buses={BUSES} />
      </section>

      {/* ---------- PLATAFORMAS ---------- */}
      <section className="card flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
        <div className="flex gap-3" aria-hidden>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-verde-bondi/15 text-2xl">
            🤖
          </span>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-celeste-bondi/15 text-2xl">
            🖥️
          </span>
        </div>
        <div className="flex-1">
          <h3 className="font-extrabold">Funciona en Android y en PC</h3>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Todos los packs traen el .ini y las texturas con las rutas reales de
            PBSU. En Android va en{" "}
            <code className="font-mono text-xs">Android/data/com.viamep.pbsu/files/buses</code>{" "}
            y en PC en{" "}
            <code className="font-mono text-xs">Documentos/Proton Bus Mods/buses</code>{" "}
            (o con el botón <strong>+</strong> dentro del juego).{" "}
            {electricos} de los bondis son eléctricos, silenciosos y con HUD de batería.
          </p>
        </div>
        <Link href="/guia" className="btn-primary shrink-0">
          Ver guía paso a paso
        </Link>
      </section>
    </div>
  );
}

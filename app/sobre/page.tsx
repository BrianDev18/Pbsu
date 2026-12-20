import type { Metadata } from "next";
import Link from "next/link";
import { BUSES } from "@/data/buses";

export const metadata: Metadata = {
  title: "Sobre el proyecto",
  description:
    "Bondis AR: catálogo de packs de bondis argentinos para Proton Bus Simulator Urbano (PBSU). Quiénes somos, tecnología y cómo colaborar.",
};

const features = [
  ["Vista previa real", "Cada bondi se dibuja con su livery exacto en SVG, sin fotos."],
  ["Ficha completa", "Chasis, carrocería, motor, plazas, potencia, recorrido y más."],
  ["Dueño y empresa", "Sabés quién lo maneja en el juego antes de descargarlo."],
  ["Descarga en 1 toque", "Pack .zip con manifest, skin, ficha y leeme."],
  ["Android y PC", "Guía de instalación para las dos plataformas."],
  ["Favoritos", "Armá tu garaje personal; queda guardado en tu dispositivo."],
  ["Buscador y filtros", "Por línea, provincia, chasis, combustible, estado y más."],
  ["PWA instalable", "Se puede agregar al inicio de tu celular como una app."],
];

export default function SobrePage() {
  const total = BUSES.reduce((s, b) => s + b.descargas, 0);
  const provincias = new Set(BUSES.map((b) => b.provincia)).size;

  return (
    <div className="flex flex-col gap-8">
      <section className="relative overflow-hidden rounded-3xl bg-asfalto-950 p-6 text-white sm:p-10">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 10%, #ffd23f 0%, transparent 40%), radial-gradient(circle at 10% 90%, #38a9e0 0%, transparent 45%)",
          }}
          aria-hidden
        />
        <div className="relative">
          <h1 className="text-2xl font-black sm:text-4xl">
            Bondis AR <span className="text-amarillo-400">· Pbsu</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-300 sm:text-base">
            Un catálogo de la comunidad para{" "}
            <strong className="text-white">Proton Bus Simulator Urbano (PBSU)</strong>: los
            bondis argentinos que te encontrás en la calle, con su livery, su
            historia, su dueño en el juego y un pack .zip con la estructura real
            de mod para instalar en Android o en PC. Hecho con mucha murga y
            ganas de ruta.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              `${BUSES.length} bondis`,
              `${provincias} provincias`,
              `${total.toLocaleString("es-AR")} descargas`,
              "100% gratis",
            ].map((c) => (
              <span key={c} className="chip bg-white/10 text-white ring-1 ring-white/20">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="road-stripes absolute inset-x-0 bottom-0 h-1.5 opacity-90" aria-hidden />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-black">🛠 Qué incluye la web</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(([t, d]) => (
            <div key={t} className="card flex gap-3 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amarillo-400 text-sm font-black text-asfalto-950">
                ✓
              </span>
              <div>
                <h3 className="text-sm font-extrabold">{t}</h3>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-2 text-lg font-black">⚙ Tecnología</h2>
          <ul className="flex flex-col gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <li>Next.js 15 (App Router) + React 19</li>
            <li>TypeScript estricto</li>
            <li>Tailwind CSS 4</li>
            <li>Packs .zip generados en el servidor (JSZip)</li>
            <li>Vistas previas 100% SVG, sin imágenes externas</li>
            <li>Desplegado en Vercel · código en GitHub</li>
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="mb-2 text-lg font-black">🤝 Colaborar</h2>
          <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
            ¿Tenés un bondi para sumar, encontraste un error o querés mejorar una
            skin? El proyecto es abierto: revisá el código, proponé cambios o abrí
            un issue con tu idea.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/BrianDev18/Pbsu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Ver en GitHub
            </a>
            <Link href="/guia" className="btn-ghost">
              Guía de instalación
            </Link>
          </div>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="mb-2 text-lg font-black">⚖ Aviso</h2>
        <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
          Proyecto de fans sin fines de lucro. “Proton Bus Simulator Urbano”
          (PBSU) es una marca de MEP / viamep y las marcas de las empresas de
          transporte pertenecen a sus respectivos propietarios. Los datos de
          líneas y liveries son recreaciones para el simulador; cualquier
          parecido con la realidad es homenaje. Los packs son preparados por
          autores de la comunidad (cada uno figura en su ficha).
        </p>
      </section>
    </div>
  );
}

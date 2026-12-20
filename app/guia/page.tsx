import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guía de instalación",
  description:
    "Cómo instalar los packs de bondis en ProntoBus Simulator Urbano: Android y PC, paso a paso.",
};

const androidSteps = [
  {
    t: "Descargá el pack",
    d: "Tocá el botón “Descargar mod para el juego” en la ficha del bondi. Vas a recibir un archivo .zip.",
  },
  {
    t: "Abrí el gestor de archivos",
    d: "Usá Mis Archivos, ZArchiver o el que tengas. Necesitás acceso a las carpetas internas del teléfono.",
  },
  {
    t: "Andá a la carpeta de mods",
    d: "Ubicá Android/data/com.prontobus.surbano/files/mods/. Si la carpeta mods no existe, creala.",
  },
  {
    t: "Extraé el zip ahí",
    d: "Descomprimí el contenido. Debería quedar una carpeta con el nombre del bondi, por ejemplo linea-102-rosario…/",
  },
  {
    t: "Activalo en el juego",
    d: "Abrí ProntoBus Simulator Urbano → menú Mods → marcá el mod → ¡listo! El bondi aparece en la sala de vehículos.",
  },
];

const pcSteps = [
  {
    t: "Descargá el pack",
    d: "Desde la ficha del bondi, “Descargar mod para el juego”. Guardá el .zip en cualquier lugar.",
  },
  {
    t: "Descomprimí",
    d: "Clic derecho → Extraer todo (Windows) o doble clic (macOS/Linux).",
  },
  {
    t: "Copiá la carpeta a mods",
    d: "Windows: Documentos\\ProntoBus Simulator Urbano\\mods\\ · macOS/Linux: ~/ProntoBus Simulator Urbano/mods/",
  },
  {
    t: "Abrí el simulador",
    d: "Andá al menú Mods y activá el pack. Si no aparece, reiniciá el juego.",
  },
  {
    t: "Conducí",
    d: "Seleccioná el bondi en la sala de vehículos, elegí la línea y a recorrer la ciudad.",
  },
];

const faqs = [
  {
    q: "¿El mod funciona en mi versión del juego?",
    a: "Los packs están preparados para ProntoBus Simulator Urbano v1.4 o superior, en Android 8+ y en PC (Windows 10/11, macOS y Linux).",
  },
  {
    q: "¿Puedo usar varios bondis a la vez?",
    a: "Sí. Cada pack es independiente: podés tener todos los que quieras en la carpeta mods y activarlos desde el menú del juego.",
  },
  {
    q: "¿Qué archivos trae cada pack?",
    a: "manifest.json (metadatos), ficha.json (especificaciones), skin.svg y preview.svg (la pintura del bondi) y LEEME.md con las instrucciones.",
  },
  {
    q: "Android no me deja entrar a Android/data…",
    a: "Es una restricción de los archivos modernos. Usá un gestor con permisos totales (ZArchiver, Mis Archivos) o conectá el teléfono a la PC y copiá la carpeta por USB.",
  },
  {
    q: "¿Se puede jugar en el mismo bondi en Android y en PC?",
    a: "Sí: el pack es idéntico, solo cambia la carpeta de destino. Los progresos del juego, en cambio, se guardan por dispositivo.",
  },
  {
    q: "¿Costiene dinero?",
    a: "No. Todos los packs del catálogo son gratuitos y de la comunidad.",
  },
];

export default function GuiaPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="chip bg-amarillo-400 text-asfalto-950">Guía rápida</span>
        <h1 className="mt-3 text-2xl font-black sm:text-4xl">
          Instalá tus bondis en 5 pasos
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-slate-600 dark:text-slate-400">
          Sirve para todos los packs del catálogo, en Android y en PC. Si algo no
          queda claro, abajo tenés las preguntas frecuentes.
        </p>
      </div>

      {/* Android */}
      <section className="card overflow-hidden">
        <header className="flex items-center gap-3 bg-verde-bondi px-5 py-4 text-white">
          <span className="text-3xl" aria-hidden>
            🤖
          </span>
          <div>
            <h2 className="text-lg font-black">Android</h2>
            <p className="text-xs font-bold opacity-90">
              Telétablet · ProntoBus Simulator Urbano
            </p>
          </div>
        </header>
        <ol className="flex flex-col gap-0 p-5">
          {androidSteps.map((s, i) => (
            <li key={s.t} className="relative flex gap-4 pb-6 last:pb-0">
              {i < androidSteps.length - 1 && (
                <span
                  className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-0.5 bg-slate-200 dark:bg-asfalto-700"
                  aria-hidden
                />
              )}
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-asfalto-950 text-sm font-black text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-extrabold">{s.t}</h3>
                <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {s.d}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-5 mb-5 rounded-xl bg-asfalto-950 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wide text-amarillo-400">
            Ruta exacta
          </p>
          <code className="block break-all font-mono text-xs leading-relaxed text-slate-300">
            Android/data/com.prontobus.surbano/files/mods/
            <span className="text-amarillo-400">NOMBRE_DEL_BONDI/</span>
            <br />
            manifest.json · ficha.json · skin.svg · preview.svg · LEEME.md
          </code>
        </div>
      </section>

      {/* PC */}
      <section className="card overflow-hidden">
        <header className="flex items-center gap-3 bg-celeste-bondi px-5 py-4 text-white">
          <span className="text-3xl" aria-hidden>
            🖥️
          </span>
          <div>
            <h2 className="text-lg font-black">PC</h2>
            <p className="text-xs font-bold opacity-90">
              Windows · macOS · Linux
            </p>
          </div>
        </header>
        <ol className="flex flex-col gap-0 p-5">
          {pcSteps.map((s, i) => (
            <li key={s.t} className="relative flex gap-4 pb-6 last:pb-0">
              {i < pcSteps.length - 1 && (
                <span
                  className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-0.5 bg-slate-200 dark:bg-asfalto-700"
                  aria-hidden
                />
              )}
              <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-asfalto-950 text-sm font-black text-amarillo-400 dark:bg-amarillo-400 dark:text-asfalto-950">
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-extrabold">{s.t}</h3>
                <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {s.d}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-5 mb-5 rounded-xl bg-asfalto-950 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wide text-amarillo-400">
            Rutas exactas
          </p>
          <code className="block break-all font-mono text-xs leading-relaxed text-slate-300">
            Windows: Documentos\ProntoBus Simulator Urbano\mods\
            <span className="text-amarillo-400">NOMBRE_DEL_BONDI\</span>
            <br />
            macOS/Linux: ~/ProntoBus Simulator Urbano/mods/
            <span className="text-amarillo-400">NOMBRE_DEL_BONDI/</span>
          </code>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="mb-4 text-xl font-black">Preguntas frecuentes</h2>
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-4">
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
      </section>

      <div className="card flex flex-col items-center gap-3 p-6 text-center">
        <h2 className="text-lg font-black">¿Listo para arrancar el motor?</h2>
        <Link href="/#catalogo" className="btn-primary">
          Ir al catálogo de bondis
        </Link>
      </div>
    </div>
  );
}

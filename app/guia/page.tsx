import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guía de instalación",
  description:
    "Cómo instalar los packs de bondis en Proton Bus Simulator Urbano (PBSU): Android y PC, paso a paso, con las rutas reales.",
};

const androidSteps = [
  {
    t: "Descargá el pack .zip",
    d: "Tocá “Descargar mod para el juego” en la ficha del bondi. Vas a recibir un archivo .zip con el .ini y la carpeta del bus.",
  },
  {
    t: "Opción fácil: botón + del juego",
    d: "Desde la v1309, PBSU tiene un botón “+” (instalador de mods) en el menú de vehículos: elegí “Compartir/Abrir con” el zip o seleccionalo con el selector de archivos del sistema. El juego lo instala solo.",
  },
  {
    t: "Opción manual: extraer en buses",
    d: "Con ZArchiver o Mis Archivos, extraé el contenido del zip en Android/data/com.viamep.pbsu/files/buses/. Deben quedar DOS cosas ahí dentro: el archivo .ini y la carpeta del bus.",
  },
  {
    t: "Revisá que el .ini quede en buses/",
    d: "Estructura correcta: buses/<bondi>.ini y buses/<bondi>/ (con textures/ y skins/). Es importante: el .ini NO va dentro de la carpeta del bus, sino directo en buses/.",
  },
  {
    t: "Abrí el juego",
    d: "Reiniciá Proton Bus Simulator Urbano: el bondi aparece en la lista de vehículos de la garaja. En Android no uses carpetas personalizadas: el sistema restringe Android/data en versiones recientes.",
  },
];

const pcSteps = [
  {
    t: "Descargá el pack .zip",
    d: "Desde la ficha del bondi. Guardá el archivo en cualquier lugar de tu PC.",
  },
  {
    t: "Descomprimí",
    d: "Clic derecho → Extraer todo (Windows) o doble clic (macOS/Linux). Van a ver el archivo .ini y la carpeta del bus.",
  },
  {
    t: "Copiá ambos a la carpeta buses",
    d: "Llevá el .ini Y la carpeta a Documentos/Proton Bus Mods/buses/. En PC también podés configurar una ruta personalizada de mods desde los ajustes del juego.",
  },
  {
    t: "O usá el botón +",
    d: "PBSU en PC también acepta el instalador con “+”: seleccioná el zip directamente y el juego lo copia en su carpeta.",
  },
  {
    t: "Abrí el simulador",
    d: "Reiniciá Proton Bus Simulator Urbano y el bondi aparece en la lista de vehículos.",
  },
];

const faqs = [
  {
    q: "¿Qué archivos trae cada pack?",
    a: "El .zip trae: <bondi>.ini (definición con las secciones [config], [folders] y [doors]), la carpeta <bondi>/ con textures/livery.png y skins/preview.png (texturas del livery en PNG), manifest.json y LEEME.md con las instrucciones.",
  },
  {
    q: "¿Por qué el bus no aparece en la lista de vehículos?",
    a: "Porque el pack incluye la estructura real y las texturas, pero no el modelo 3D (.3ds): esos modelos se crean en Blender 2.79 y son obra de los modders. Para completar el mod, agregá el modelo en <bondi>/models/ y descomentá las líneas models1, lights1, wheels1 y sounds1 del .ini (están explicadas en el LEEME.md).",
  },
  {
    q: "¿En qué versiones del juego funciona?",
    a: "Proton Bus Simulator Urbano (PBSU) v1309 o superior, en Android 7.0+ y en PC (Windows). Requiere un dispositivo con 4 GB de RAM o más para mods pesados y mapas personalizados.",
  },
  {
    q: "¿Y si Android no me deja entrar a Android/data?",
    a: "Es una restricción de los archivos modernos de Android. Usá un gestor con permisos totales (ZArchiver), o la vía más fácil: el botón “+” / “Compartir con” el juego, que instala el zip sin navegar carpetas.",
  },
  {
    q: "¿Puedo instalar varios bondis a la vez?",
    a: "Sí. Cada pack es independiente: todos los .ini y las carpetas conviven en la carpeta buses y el juego los lista todos.",
  },
  {
    q: "¿Se puede repintar o editar el pack?",
    a: "Sí. Las texturas PNG del livery están en textures/ y las skins en skins/: podés pintar tu propia versión y respetar los créditos del autor original.",
  },
];

export default function GuiaPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <span className="chip bg-amarillo-400 text-asfalto-950">Guía oficial de la web</span>
        <h1 className="mt-3 text-2xl font-black sm:text-4xl">
          Instalá tus bondis en Proton Bus Simulator Urbano
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-slate-600 dark:text-slate-400">
          Paso a paso para todos los packs del catálogo, en Android y en PC, con
          las rutas reales de PBSU. Si algo no queda claro, abajo tenés las
          preguntas frecuentes.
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
              Proton Bus Simulator Urbano · v1309+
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
            Ruta exacta (el .ini va directo en buses/)
          </p>
          <code className="block break-all font-mono text-xs leading-relaxed text-slate-300">
            Android/data/com.viamep.pbsu/files/buses/
            <br />
            <span className="text-amarillo-400">├── NOMBRE_DEL_BONDI.ini</span>
            <br />
            <span className="text-amarillo-400">└── NOMBRE_DEL_BONDI/</span>
            <br />
            {"    "}├── textures/livery.png
            <br />
            {"    "}├── skins/preview.png
            <br />
            {"    "}├── manifest.json
            <br />
            {"    "}└── LEEME.md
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
              Windows · macOS · Linux (vía ProtonBusSimulator)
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
            Ruta exacta (misma estructura que en Android)
          </p>
          <code className="block break-all font-mono text-xs leading-relaxed text-slate-300">
            Documentos\Proton Bus Mods\buses\
            <br />
            <span className="text-amarillo-400">├── NOMBRE_DEL_BONDI.ini</span>
            <br />
            <span className="text-amarillo-400">└── NOMBRE_DEL_BONDI\</span>
            <br />
            {"    "}├── textures\livery.png
            <br />
            {"    "}└── skins\preview.png
            <br />
            <span className="text-slate-500">
              (también configurable en Ajustes → ruta de mods, o con el botón +)
            </span>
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

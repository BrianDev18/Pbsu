import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card mx-auto mt-10 flex max-w-md flex-col items-center gap-4 p-8 text-center">
      <span className="text-5xl" aria-hidden>
        🚌💨
      </span>
      <h1 className="text-2xl font-black">Este bondi no pasa por acá</h1>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
        La ruta que buscaste no existe o fue retirada de circulación.
      </p>
      <Link href="/" className="btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
}

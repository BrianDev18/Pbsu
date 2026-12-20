const KEY_FAVS = "pbsu:favoritos";
const KEY_DL = "pbsu:descargas";
const EVT_FAVS = "pbsu:favs";
const EVT_TOAST = "pbsu:toast";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* modo privado */
  }
}

/* ---------- Favoritos ---------- */

export function getFavs(): string[] {
  return read<string[]>(KEY_FAVS, []);
}

export function isFav(slug: string): boolean {
  return getFavs().includes(slug);
}

export function toggleFav(slug: string): boolean {
  const favs = getFavs();
  const next = favs.includes(slug)
    ? favs.filter((s) => s !== slug)
    : [...favs, slug];
  write(KEY_FAVS, next);
  window.dispatchEvent(new CustomEvent(EVT_FAVS));
  return next.includes(slug);
}

export function onFavsChange(cb: () => void): () => void {
  window.addEventListener(EVT_FAVS, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT_FAVS, cb);
    window.removeEventListener("storage", cb);
  };
}

/* ---------- Descargas locales ---------- */

export function getLocalDownloads(slug: string): number {
  return read<Record<string, number>>(KEY_DL, {})[slug] ?? 0;
}

export function addLocalDownload(slug: string): number {
  const all = read<Record<string, number>>(KEY_DL, {});
  const next = (all[slug] ?? 0) + 1;
  all[slug] = next;
  write(KEY_DL, all);
  return next;
}

export function getTotalDownloads(base: number, slug: string): number {
  return base + getLocalDownloads(slug);
}

/* ---------- Toasts ---------- */

export function toast(message: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVT_TOAST, { detail: message }));
}

export const TOAST_EVENT = EVT_TOAST;

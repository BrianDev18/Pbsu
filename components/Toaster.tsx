"use client";

import { useEffect, useState } from "react";
import { TOAST_EVENT } from "@/lib/store";

type Item = { id: number; message: string };

let seq = 0;

export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const onToast = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      const id = ++seq;
      setItems((prev) => [...prev.slice(-2), { id, message }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => window.removeEventListener(TOAST_EVENT, onToast);
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      {items.map((t) => (
        <div
          key={t.id}
          className="toast-in pointer-events-auto max-w-sm rounded-xl bg-asfalto-900 px-4 py-3 text-sm font-bold text-white shadow-2xl ring-1 ring-white/10 dark:bg-white dark:text-asfalto-950 dark:ring-black/10"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

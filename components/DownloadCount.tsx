"use client";

import { useEffect, useState } from "react";
import type { Bus } from "@/data/types";
import { formatDescargas } from "@/lib/format";
import { getTotalDownloads } from "@/lib/store";

export function DownloadCount({ bus }: { bus: Bus }) {
  const [total, setTotal] = useState(bus.descargas);

  useEffect(() => {
    setTotal(getTotalDownloads(bus.descargas, bus.slug));
  }, [bus.descargas, bus.slug]);

  return (
    <p className="text-lg font-black text-amarillo-500 dark:text-amarillo-400">
      {formatDescargas(total)}
    </p>
  );
}

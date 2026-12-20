import type { Metadata } from "next";
import { BUSES } from "@/data/buses";
import { BusGrid } from "@/components/BusGrid";

export const metadata: Metadata = {
  title: "Mis favoritos",
  description: "Los bondis que guardaste en Bondis AR.",
};

export default function FavoritosPage() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-black sm:text-3xl">⭐ Mis favoritos</h1>
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          Los bondis que guardaste con el corazón. Se quedan en tu dispositivo.
        </p>
      </div>
      <BusGrid
        buses={BUSES}
        onlyFavorites
        emptyMessage="Todavía no guardaste ningún bondi. Tocá el corazón de una tarjeta para sumarlo acá."
      />
    </div>
  );
}

export type BusVariant = "clasico" | "moderno" | "articulado" | "micro" | "electrico";

export type BusEstado = "Actual" | "Clásico";

export type Livery = {
  /** Color base de la carrocería */
  base: string;
  /** Franja principal */
  stripe1: string;
  /** Franja secundaria / detalle */
  stripe2: string;
  /** Color de acentos (parantes, espejos, luces) */
  accent: string;
  /** Color del techo */
  roof: string;
  /** Fondo del cartel de línea */
  panel: string;
  /** Texto del cartel de línea */
  panelText: string;
  pattern: "diagonal" | "wave" | "blocks" | "arrow" | "plain" | "ripple";
  /** Nombre decorativo del livery, ej: "Celeste y amarillo banda" */
  nombre: string;
};

export type Bus = {
  slug: string;
  /** Nombre completo del bondi */
  nombre: string;
  /** Línea / ruta */
  linea: string;
  /** Empresa operadora (en el juego) */
  empresa: string;
  /** Dueño del bondi dentro del juego */
  dueno: string;
  /** Autor del mod */
  autorMod: string;
  provincia: string;
  ciudad: string;
  chasis: string;
  carroceria: string;
  motor: string;
  anio: number;
  variant: BusVariant;
  estado: BusEstado;
  livery: Livery;
  pasajeros: number;
  largoM: number;
  combustible: "Diésel" | "Eléctrico" | "Híbrido";
  transmision: string;
  velocidadMax: number;
  potenciaHp: number;
  compat: ("Android" | "PC")[];
  version: string;
  tamanoMb: number;
  /** Descargas base que se muestran en el catálogo */
  descargas: number;
  /** Rating 0–5 */
  rating: number;
  /** Descripción larga */
  descripcion: string;
  /** Características / detalles del mod */
  detalles: string[];
  /** Recorrido típico */
  ruta: string;
  tags: string[];
  destacado?: boolean;
  nuevo?: boolean;
};

export const PROVINCIAS = [
  "CABA",
  "Buenos Aires",
  "Santa Fe",
  "Córdoba",
  "Mendoza",
  "Tucumán",
  "Salta",
  "Jujuy",
  "Neuquén",
  "Río Negro",
  "Entre Ríos",
  "Corrientes",
  "Chaco",
  "Misiones",
  "Santiago del Estero",
  "San Juan",
  "Santa Cruz",
] as const;

export const VARIANT_LABEL: Record<BusVariant, string> = {
  clasico: "Clásico",
  moderno: "Moderno",
  articulado: "Articulado",
  micro: "Micro rural",
  electrico: "Eléctrico",
};

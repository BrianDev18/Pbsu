import JSZip from "jszip";
import { NextResponse } from "next/server";
import { getBus } from "@/data/buses";
import { busArtSvg } from "@/lib/skin";

export const runtime = "nodejs";

function leeme(bus: NonNullable<ReturnType<typeof getBus>>): string {
  return `# ${bus.nombre} — Línea ${bus.linea}
Pack de mods para **ProntoBus Simulator Urbano** (Android y PC)

## Ficha rápida
| Campo | Valor |
|---|---|
| Línea | ${bus.linea} |
| Empresa | ${bus.empresa} |
| Dueño en el juego | ${bus.dueno} |
| Chasis | ${bus.chasis} |
| Carrocería | ${bus.carroceria} |
| Motor | ${bus.motor} |
| Año | ${bus.anio} |
| Plazas | ${bus.pasajeros} |
| Largo | ${bus.largoM} m |
| Combustible | ${bus.combustible} |
| Velocidad máx. | ${bus.velocidadMax} km/h |
| Recorrido típico | ${bus.ruta} |
| Versión del mod | ${bus.version} |
| Compatibilidad | ${bus.compat.join(" y ")} |
| Autor del mod | ${bus.autorMod} |

## Instalación en Android (ProntoBus Simulator Urbano)
1. Descargá el archivo .zip desde la web.
2. Abrí un gestor de archivos (Mis Archivos, ZArchiver, etc.).
3. Ubicá la carpeta: \`Android/data/com.prontobus.surbano/files/mods/\`
4. Extraé el contenido del zip ahí mismo (si la carpeta no existe, creala).
5. Abrí ProntoBus Simulator Urbano → menú **Mods** → activá "${bus.nombre}".
6. ¡Listo! El bondi aparece en la sala de vehículos.

## Instalación en PC (Windows / macOS / Linux)
1. Descomprimí el zip.
2. Copiá la carpeta \`${bus.slug}/\` dentro de:
   - Windows: \`Documentos\\ProntoBus Simulator Urbano\\mods\\\`
   - macOS/Linux: \`~/ProntoBus Simulator Urbano/mods/\`
3. Abrí el juego → **Mods** → activá el mod.
4. Si el juego no lo muestra, reiniciá el simulador.

## Contenido del pack
- \`manifest.json\` — metadatos del mod (id, versión, compatibilidad).
- \`ficha.json\` — especificaciones técnicas del vehículo.
- \`skin.svg\` — livery vectorial del bondi (vista lateral).
- \`preview.svg\` — vista previa para la galería del juego.
- \`LEEME.md\` — este archivo.

## Soporte
Si algo no funciona, revisá la guía en la web o abrí un issue en el repositorio
del proyecto: https://github.com/BrianDev18/Pbsu

> Proyecto de fans. ProntoBus Simulator Urbano es una marca de sus respectivos
> propietarios. Este pack es contenido creado por la comunidad (${bus.autorMod}).
`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const bus = getBus(slug);
  if (!bus) {
    return NextResponse.json({ error: "Bondi no encontrado" }, { status: 404 });
  }

  const skinSvg = `<?xml version="1.0" encoding="UTF-8"?>\n${busArtSvg(bus)}`;

  const manifest = {
    modId: `pbsu.${bus.slug}`,
    nombre: bus.nombre,
    linea: bus.linea,
    empresa: bus.empresa,
    dueno: bus.dueno,
    version: bus.version,
    juego: "ProntoBus Simulator Urbano",
    compat: bus.compat,
    autor: bus.autorMod,
    creadoPara: "simulador-urbano",
    archivos: {
      skin: "skin.svg",
      preview: "preview.svg",
      ficha: "ficha.json",
    },
    instalacion: {
      android: `Android/data/com.prontobus.surbano/files/mods/${bus.slug}/`,
      pc: `Documentos/ProntoBus Simulator Urbano/mods/${bus.slug}/`,
    },
  };

  const ficha = {
    slug: bus.slug,
    nombre: bus.nombre,
    linea: bus.linea,
    provincia: bus.provincia,
    ciudad: bus.ciudad,
    chasis: bus.chasis,
    carroceria: bus.carroceria,
    motor: bus.motor,
    anio: bus.anio,
    estado: bus.estado,
    variante: bus.variant,
    pasajeros: bus.pasajeros,
    largoM: bus.largoM,
    combustible: bus.combustible,
    transmision: bus.transmision,
    potenciaHp: bus.potenciaHp,
    velocidadMaxKmh: bus.velocidadMax,
    ruta: bus.ruta,
    livery: bus.livery,
    descripcion: bus.descripcion,
    detalles: bus.detalles,
    rating: bus.rating,
  };

  const zip = new JSZip();
  const folder = zip.folder(bus.slug);
  if (!folder) throw new Error("No se pudo crear la carpeta del pack");
  folder.file("manifest.json", JSON.stringify(manifest, null, 2));
  folder.file("ficha.json", JSON.stringify(ficha, null, 2));
  folder.file("skin.svg", skinSvg);
  folder.file("preview.svg", skinSvg);
  folder.file("LEEME.md", leeme(bus));

  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${bus.slug}-v${bus.version}.zip"`,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=3600",
    },
  });
}

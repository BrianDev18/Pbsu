import JSZip from "jszip";
import sharp from "sharp";
import { NextResponse } from "next/server";
import { getBus } from "@/data/buses";
import type { Bus } from "@/data/types";
import { busArtSvg } from "@/lib/skin";

export const runtime = "nodejs";

const JUEGO = "Proton Bus Simulator Urbano";
const PKG = "com.viamep.pbsu";
const ANDROID_PATH = `Android/data/${PKG}/files/buses`;
const PC_PATH = "Documentos/Proton Bus Mods/buses";

/**
 * Definición del mod en el formato real de PBSU:
 * el .ini va DIRECTO en la carpeta buses/ (junto a la carpeta baseDir),
 * con las secciones [config], [folders] y [doors] que lee el juego.
 * Las líneas del modelo 3D quedan documentadas/pendientes (ver LEEME).
 */
function iniFile(bus: Bus): string {
  return `; ============================================================
; ${JUEGO} (PBSU) — definición de mod de bus
; Generado por Bondis AR · https://bondis-ar.vercel.app
; Archivo: ${bus.slug}.ini
; ============================================================

[config]
baseDir=${bus.slug}
name=${bus.nombre} — Linea ${bus.linea}
author=${bus.autorMod}
game=pbsu

; --- Modelo 3D y configs (agregar dentro de la carpeta ${bus.slug}/) ---
; Descomentá estas líneas cuando tengas los archivos (ver LEEME.md):
; models1=models/models.ini
; lights1=models/lights.ini
; wheels1=models/wheels.ini
; sounds1=models/sounds.ini
; engine1auto=models/engine_auto.ini
; engine1manual=models/engine_manual.ini

[folders]
skins=skins
textures=textures

[doors]
; Definí las portas según el modelo 3D:
; rightdoor1=doors/rightdoor1.ini
; rightdoor2=doors/rightdoor2.ini
; leftdoor1=doors/leftdoor1.ini
`;
}

function leeme(bus: Bus): string {
  return `# ${bus.nombre} — Línea ${bus.linea}
Pack de mod para **${JUEGO}** (PBSU) — Android y PC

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
| Combustible | ${bus.combustible} |
| Recorrido típico | ${bus.ruta} |
| Versión del pack | ${bus.version} |
| Plataformas | ${bus.compat.join(" y ")} |
| Autor | ${bus.autorMod} |

## Instalación en Android
1. Descargá el .zip.
2. **Opción fácil:** dentro del juego, tocá el botón **+** (instalador de mods
   v1309+) o usá “Compartir/Abrir con → Proton Bus Simulator Urbano”.
3. **Opción manual:** extraé el contenido del zip en:
   \`${ANDROID_PATH}/\`
4. Deben quedar DOS elementos en esa carpeta:
   - \`${bus.slug}.ini\` (directo en \`buses/\`)
   - la carpeta \`${bus.slug}/\` con \`textures/\` y \`skins/\`
5. Reiniciá el juego → el pack aparece en la lista de vehículos.

## Instalación en PC (Windows)
1. Descomprimí el zip.
2. Copiá **el .ini y la carpeta** a:
   \`${PC_PATH}/\`
3. Alternativa: configurá una ruta personalizada de mods en los ajustes del
   juego, o instalá con el botón **+**.
4. Reiniciá Proton Bus Simulator Urbano.

## Contenido del pack
- \`${bus.slug}.ini\` — definición del mod (\`[config]\`, \`[folders]\`, \`[doors]\`)
- \`${bus.slug}/textures/livery.png\` — textura del livery (PNG)
- \`${bus.slug}/skins/preview.png\` — vista previa (PNG)
- \`${bus.slug}/manifest.json\` — metadatos del pack
- \`${bus.slug}/LEEME.md\` — este archivo

## ⚠️ Nota sobre el modelo 3D
Este pack trae la **estructura real** del mod y las **texturas del livery**,
pero **no incluye el modelo 3D (.3ds)**: esos modelos se crean en Blender 2.79
y son obra de los modders de la comunidad. Para que el bus sea conducible:

1. Descargá o creá el modelo del bus (Blender 2.79 → exportar .3ds).
2. Copialo en \`${bus.slug}/models/\` junto con sus configs
   (\`models.ini\`, \`lights.ini\`, \`wheels.ini\`, \`sounds.ini\`).
3. Descomentá las líneas \`models1\`, \`lights1\`, \`wheels1\`, \`sounds1\`,
   \`engine1auto\` y \`engine1manual\` en el \`.ini\`.

Los packs completos (con modelo) los publica la comunidad en sitios como
protonbusmods.com.

## Créditos
- Pack y estructura: **Bondis AR** (https://bondis-ar.vercel.app)
- Autor del mod: **${bus.autorMod}**
- Dueño en el juego: ${bus.dueno}
- Texturas del livery: generadas para la línea ${bus.linea} de ${bus.ciudad}

> Proyecto de fans sin fines de lucro. “${JUEGO}” es una marca de MEP/viamep.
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

  // Textura PNG del livery renderizada desde el SVG (sharp)
  const svgBuffer = Buffer.from(busArtSvg(bus));
  const png = await sharp(svgBuffer, { density: 300 })
    .resize(1600, 644, { fit: "fill" })
    .png({ compressionLevel: 9 })
    .toBuffer();

  const manifest = {
    modId: `pbsu.${bus.slug}`,
    nombre: bus.nombre,
    linea: bus.linea,
    empresa: bus.empresa,
    dueno: bus.dueno,
    version: bus.version,
    juego: JUEGO,
    juegoPaquete: PKG,
    compat: bus.compat,
    autor: bus.autorMod,
    formato: "zip",
    instalacion: {
      android: `${ANDROID_PATH}/  (ini + carpeta)`,
      pc: `${PC_PATH}/  (ini + carpeta)`,
      rapida: "Botón + dentro del juego (v1309+)",
    },
    archivos: {
      definicion: `${bus.slug}.ini`,
      textura: `${bus.slug}/textures/livery.png`,
      preview: `${bus.slug}/skins/preview.png`,
    },
    notaModelo3D: "Este pack no incluye el modelo .3ds; ver LEEME.md",
  };

  const zip = new JSZip();
  // El .ini va en la RAÍZ del zip: al extraer en buses/, queda directo ahí.
  zip.file(`${bus.slug}.ini`, iniFile(bus));

  const folder = zip.folder(bus.slug);
  if (!folder) throw new Error("No se pudo crear la carpeta del pack");
  folder.file("textures/livery.png", png);
  folder.file("skins/preview.png", png);
  folder.file("manifest.json", JSON.stringify(manifest, null, 2));
  folder.file("LEEME.md", leeme(bus));

  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${bus.slug}-pbsu-v${bus.version}.zip"`,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=3600",
    },
  });
}

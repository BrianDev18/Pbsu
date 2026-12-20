# 🚌 Bondis AR — Proton Bus Simulator Urbano (PBSU)

Web de la comunidad con **catálogo de bondis argentinos** para **Proton Bus
Simulator Urbano** (PBSU, de MEP), jugable en **Android** y **PC**.

Cada bondi tiene vista previa (galería lateral/frontal/detalle), descripción,
ficha técnica, empresa, **dueño en el juego**, valoración y **descarga del
pack .zip con la estructura real de mod** de PBSU.

## ✨ Funcionalidades

- **Catálogo** de bondis actuales y clásicos argentinos: urbanos, articulados,
  micros rurales y eléctricos.
- **Galería SVG** generada con el livery exacto de cada unidad (vistas lateral,
  frontal y detalle del cartel de línea).
- **Ficha completa**: chasis, carrocería, motor, año, plazas, potencia,
  combustible, recorrido típico, empresa, **dueño en el juego** y autor del mod.
- **Descarga del pack** por bondi, con estructura real de PBSU:
  - `<bondi>.ini` → definición con las secciones `[config]`, `[folders]`, `[doors]`
  - `<bondi>/textures/livery.png` → textura del livery (PNG)
  - `<bondi>/skins/preview.png` → vista previa (PNG)
  - `<bondi>/manifest.json` y `<bondi>/LEEME.md`
- **Buscador y filtros**: línea, provincia, estado (actual/clásico),
  combustible, plataforma (Android/PC) y ordenamiento.
- **Favoritos** guardados en el dispositivo.
- **Guía de instalación** con las rutas reales + FAQ.
- **Interfaz mobile-first** (barra tipo app en Android), tema oscuro/claro y
  **PWA instalable**.

## 📲 Instalación de los packs en el juego

**Android** (`Proton Bus Simulator Urbano` v1309+)

1. Descargá el `.zip` desde la ficha del bondi.
2. Opción fácil: botón **+** dentro del juego (o “Compartir/Abrir con” PBSU).
3. Opción manual: extraé en `Android/data/com.viamep.pbsu/files/buses/`.
4. Deben quedar **dos** elementos ahí: el `<bondi>.ini` y la carpeta `<bondi>/`.

**PC (Windows)**

1. Descomprimí el pack.
2. Copiá el `.ini` y la carpeta a `Documentos/Proton Bus Mods/buses/`
   (también configurable como ruta custom en los ajustes del juego, o con el
   botón **+**).
3. Abrí el juego → el pack aparece en la lista de vehículos.

> ⚠️ Los packs incluyen la estructura real y las texturas PNG del livery, pero
> **no el modelo 3D (.3ds)**: esos modelos los crean los modders en Blender 2.79.
> El `LEEME.md` explica cómo agregar el modelo y descomentar las líneas del `.ini`.

## 🛠 Tecnologías

| Capa      | Stack                                       |
| --------- | ------------------------------------------- |
| Framework | Next.js 15 (App Router) + React 19          |
| Lenguaje  | TypeScript estricto                         |
| Estilos   | Tailwind CSS 4                              |
| Packs     | JSZip + sharp (PNG del livery en runtime)   |
| Íconos    | sharp                                       |
| Hosting   | Vercel                                      |

## 📦 Estructura del repositorio

```
app/                  # páginas (App Router)
  bondis/[slug]/      # ficha de cada bondi (galería, specs, FAQ, créditos)
  guia/               # guía de instalación Android/PC (rutas reales PBSU)
  favoritos/          # tus bondis guardados
  sobre/              # info del proyecto
  api/download/       # genera el .zip del pack (.ini + PNG)
components/           # tarjetas, grid, galería, botones, navegación, BusArt
data/                 # catálogo de bondis (buses.ts) y tipos
lib/                  # generador SVG del livery, favoritos, toasts
scripts/              # generación de íconos PWA
public/               # íconos y favicon
```

## 🚀 Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm start          # servir el build
npm run icons      # regenerar íconos PWA
```

## 🤝 Contribuir

1. Fork del repositorio y rama nueva.
2. Agregá tu bondi en `data/buses.ts` respetando el tipo `Bus`.
3. `npm run build` para verificar.
4. Pull request.

## ⚖ Aviso

Proyecto de fans sin fines de lucro. “Proton Bus Simulator Urbano” (PBSU) es
marca de MEP/viamep; las marcas de las empresas de transporte pertenecen a sus
respectivos propietarios.

# 🚌 Bondis AR — ProntoBus Simulator Urbano

Web oficial del catálogo de **bondis argentinos** para **ProntoBus Simulator Urbano**
(juego de simulador urbano para **Android** y **PC**).

Cada bondi tiene vista previa, descripción, ficha técnica, empresa, **dueño en el
juego**, valoración y **descarga directa del mod** (pack `.zip` listo para instalar).

## ✨ Funcionalidades

- **Catálogo completo** de bondis actuales y clásicos argentinos (urbanos, rurales,
  articulados y eléctricos).
- **Vista previa SVG** generada con el livery exacto de cada unidad (sin fotos).
- **Ficha técnica**: chasis, carrocería, motor, año, plazas, potencia, combustible,
  recorrido típico, etc.
- **Dueño, empresa y autor del mod** en cada ficha.
- **Descarga del pack** por bondi: `manifest.json`, `ficha.json`, `skin.svg`,
  `preview.svg` y `LEEME.md` con las instrucciones.
- **Buscador y filtros**: línea, provincia, estado (actual/clásico), combustible,
  plataforma (Android/PC) y ordenamiento.
- **Favoritos** guardados en el dispositivo.
- **Guía de instalación** paso a paso para Android y PC + FAQ.
- **Interfaz mobile-first** (barra de navegación tipo app en Android), tema
  oscuro/claro y **PWA instalable** (se agrega al inicio del celular).

## 🛠 Tecnologías

| Capa      | Stack                              |
| --------- | ---------------------------------- |
| Framework | Next.js 15 (App Router) + React 19 |
| Lenguaje  | TypeScript estricto                |
| Estilos   | Tailwind CSS 4                     |
| Packs     | JSZip (generados en el servidor)   |
| Íconos    | sharp                              |
| Hosting   | Vercel                             |

## 📦 Estructura

```
app/                  # páginas (App Router)
  bondis/[slug]/      # ficha de cada bondi
  guia/               # guía de instalación Android/PC
  favoritos/          # tus bondis guardados
  sobre/              # info del proyecto
  api/download/       # genera el .zip del mod
components/           # tarjetas, grid, botones, navegación, BusArt (SVG)
data/                 # catálogo de bondis (buses.ts) y tipos
lib/                  # favoritos, descargas y toasts (localStorage)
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

## 📲 Instalación de los packs en el juego

**Android**

1. Descargá el `.zip` desde la ficha del bondi.
2. Extraelo en `Android/data/com.prontobus.surbano/files/mods/<bondi>/`.
3. Abrí el juego → **Mods** → activalo.

**PC**

1. Descomprimí el pack.
2. Copiá la carpeta a `Documentos/ProntoBus Simulator Urbano/mods/<bondi>/`
   (en macOS/Linux: `~/ProntoBus Simulator Urbano/mods/`).
3. Abrí el juego → **Mods** → activalo.

## 🤝 Contribuir

1. Fork del repositorio y rama nueva.
2. Agregá tu bondi en `data/buses.ts` respetando el tipo `Bus`.
3. `npm run build` para verificar.
4. Pull request.

## ⚖ Aviso

Proyecto de fans sin fines de lucro. “ProntoBus Simulator Urbano” y las marcas de
las empresas de transporte pertenecen a sus respectivos propietarios.

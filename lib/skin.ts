import type { Bus } from "@/data/types";

/**
 * Generador de la vista previa SVG del bondi como string puro.
 * Lo usan tanto las tarjetas (componente BusArt) como la API de descarga
 * (para exportar la skin.svg dentro del pack), sin depender de react-dom/server.
 */

type Pane = { x: number; w: number };

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function panes(from: number, to: number, step = 78, w = 66): Pane[] {
  const out: Pane[] = [];
  for (let x = from; x + w <= to; x += step) out.push({ x, w });
  return out;
}

export function busArtInner(bus: Bus, uid: string): string {
  const L = bus.livery;
  const v = bus.variant;

  const isArtic = v === "articulado";
  const isMicro = v === "micro";
  const isClasico = v === "clasico";

  const frontPath = isArtic
    ? "M112,72 H430 V246 H68 a16,16 0 0 1 -16,-16 V156 C52,120 72,88 112,72 Z"
    : isMicro
      ? "M100,76 H540 a16,16 0 0 1 16,16 V244 a14,14 0 0 1 -14,14 H60 a14,14 0 0 1 -14,-14 V150 C46,116 64,88 100,76 Z"
      : isClasico
        ? "M104,76 H776 a16,16 0 0 1 16,16 V244 a14,14 0 0 1 -14,14 H64 a14,14 0 0 1 -14,-14 V150 C50,116 68,88 104,76 Z"
        : "M112,72 H776 a22,22 0 0 1 22,22 V246 a16,16 0 0 1 -16,16 H68 a16,16 0 0 1 -16,-16 V156 C52,120 72,88 112,72 Z";

  const rearPath =
    "M486,72 H776 a22,22 0 0 1 22,22 V246 a16,16 0 0 1 -16,16 H486 Z";

  const wheels = isArtic
    ? [210, 600, 730]
    : isMicro
      ? [170, 448]
      : isClasico
        ? [205, 680]
        : [210, 688];
  const wheelR = isMicro ? 46 : 54;

  const bodyEnd = isMicro ? 556 : 800;
  const bandTop = 178;
  const bandH = 38;
  const skirtTop = 234;
  const plateX = isArtic ? 654 : isMicro ? 396 : 648;
  const plateY = 156;
  const plateW = isArtic ? 118 : isMicro ? 110 : 124;
  const plateH = 54;
  const lineText = esc(bus.linea.length > 3 ? bus.linea.slice(0, 3) : bus.linea);

  const windshield = isMicro
    ? "M58,148 C58,122 70,102 96,92 L152,92 L152,150 L58,150 Z"
    : "M66,150 C66,124 78,104 108,94 L174,94 L174,152 L66,152 Z";

  const sidePanes: Pane[] = isArtic
    ? [...panes(254, 428), ...panes(576, 796)]
    : isMicro
      ? panes(246, 540, 74, 60)
      : panes(254, 772);

  const doors = isArtic
    ? [
        { x: 186, w: 58 },
        { x: 490, w: 54 },
      ]
    : isMicro
      ? [{ x: 176, w: 54 }]
      : [
          { x: 186, w: 58 },
          { x: 470, w: 58 },
        ];

  const roofEnd = isMicro ? 540 : 776;
  const empCenter = isMicro ? 305 : 357;
  const empLabel = esc(
    bus.empresa.length > 18 ? `${bus.empresa.slice(0, 17)}…` : bus.empresa,
  );
  const badgeCx = isArtic ? 610 : isMicro ? 530 : plateX - 42;

  const bodyPaths = isArtic ? [frontPath, rearPath] : [frontPath];

  /* ---------- patrones de franja ---------- */
  let patternSvg = "";
  if (L.pattern === "diagonal") {
    for (let i = 0; i < 14; i++) {
      patternSvg += `<path d="M${60 + i * 64},${bandTop + bandH} l30,-${bandH} h26 l-30,${bandH} Z" fill="${L.stripe2}" opacity="0.95"/>`;
    }
  } else if (L.pattern === "blocks") {
    for (let i = 0; i < 10; i++) {
      patternSvg += `<rect x="${70 + i * 76}" y="${bandTop}" width="38" height="${bandH}" fill="${L.stripe2}" opacity="0.95"/>`;
    }
  } else if (L.pattern === "arrow") {
    for (let i = 0; i < 8; i++) {
      patternSvg += `<path d="M${90 + i * 92},${bandTop} l34,${bandH / 2} l-34,${bandH / 2} h22 l34,-${bandH / 2} l-34,-${bandH / 2} Z" fill="${L.stripe2}" opacity="0.9"/>`;
    }
  } else if (L.pattern === "wave") {
    patternSvg += `<path d="M40,${bandTop + 22} q30,-16 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0" fill="none" stroke="${L.stripe2}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (L.pattern === "ripple") {
    for (const dy of [7, 19, 31]) {
      patternSvg += `<rect x="40" y="${bandTop + dy}" width="${bodyEnd - 20}" height="4" fill="${L.stripe2}" opacity="0.85"/>`;
    }
  }

  /* ---------- ventanillas ---------- */
  let panesSvg = "";
  for (const p of sidePanes) {
    panesSvg += `<rect x="${p.x}" y="94" width="${p.w}" height="58" rx="6" fill="url(#glass-${uid})" stroke="${L.accent}" stroke-width="2.5"/>`;
  }

  /* ---------- puertas ---------- */
  let doorsSvg = "";
  for (const d of doors) {
    doorsSvg +=
      `<rect x="${d.x}" y="94" width="${d.w}" height="158" rx="8" fill="url(#glass-${uid})" stroke="${L.accent}" stroke-width="3"/>` +
      `<line x1="${d.x + d.w / 2}" y1="98" x2="${d.x + d.w / 2}" y2="248" stroke="${L.accent}" stroke-width="3"/>` +
      `<line x1="${d.x + 3}" y1="172" x2="${d.x + d.w - 3}" y2="172" stroke="${L.accent}" stroke-width="3"/>`;
  }

  /* ---------- ruedas ---------- */
  let wheelsSvg = "";
  for (const cx of wheels) {
    wheelsSvg += `<circle cx="${cx}" cy="262" r="${wheelR}" fill="#0f172a"/>`;
    wheelsSvg += `<circle cx="${cx}" cy="262" r="${wheelR - 8}" fill="#1f2937"/>`;
    wheelsSvg += `<circle cx="${cx}" cy="262" r="${wheelR - 22}" fill="#cbd5e1"/>`;
    wheelsSvg += `<circle cx="${cx}" cy="262" r="10" fill="#64748b"/>`;
    for (const a of [0, 60, 120, 180, 240, 300]) {
      const rad = (a * Math.PI) / 180;
      wheelsSvg += `<circle cx="${cx + Math.cos(rad) * (wheelR - 32)}" cy="${262 + Math.sin(rad) * (wheelR - 32)}" r="3" fill="#94a3b8"/>`;
    }
  }

  const clipPaths = bodyPaths
    .map((p) => `<path d="${p}"/>`)
    .join("");

  /* ---------- segmento trasero del articulado ---------- */
  let rearSvg = "";
  if (isArtic) {
    rearSvg =
      `<path d="${rearPath}" fill="${L.base}"/>` +
      `<g clip-path="url(#body-${uid})">` +
      `<rect x="486" y="${bandTop}" width="330" height="${bandH}" fill="${L.stripe1}"/>` +
      `<rect x="486" y="${skirtTop}" width="330" height="30" fill="${L.accent}"/>` +
      `<path d="M486,76 H776" stroke="${L.roof}" stroke-width="8" fill="none"/>` +
      `</g>` +
      `<rect x="430" y="76" width="56" height="178" fill="#475569"/>` +
      Array.from({ length: 8 })
        .map(
          (_, i) =>
            `<rect x="433" y="${84 + i * 22}" width="50" height="8" rx="3" fill="#1e293b"/>`,
        )
        .join("");
  }

  return `
<defs>
  <clipPath id="body-${uid}">${clipPaths}</clipPath>
  <linearGradient id="glass-${uid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#cfeafc"/>
    <stop offset="1" stop-color="#93c5ec"/>
  </linearGradient>
</defs>
<ellipse cx="420" cy="322" rx="372" ry="10" fill="#0f172a" opacity="0.14"/>
<path d="${frontPath}" fill="${L.base}"/>
<g clip-path="url(#body-${uid})">
  <rect x="40" y="${bandTop}" width="${bodyEnd - 20}" height="${bandH}" fill="${L.stripe1}"/>
  ${patternSvg}
  <rect x="52" y="${skirtTop}" width="${bodyEnd - 70}" height="30" fill="${L.accent}"/>
  <path d="M112,76 H${roofEnd}" stroke="${L.roof}" stroke-width="8" fill="none"/>
</g>
${rearSvg}
<path d="${windshield}" fill="url(#glass-${uid})" stroke="${L.accent}" stroke-width="3"/>
<rect x="76" y="102" width="88" height="30" rx="4" fill="#0f172a"/>
<text x="120" y="124" text-anchor="middle" font-size="19" font-weight="800" fill="${L.panelText}">${lineText}</text>
${panesSvg}
${doorsSvg}
<text x="${empCenter}" y="${bandTop + 26}" text-anchor="middle" font-size="17" font-weight="800" fill="#ffffff" opacity="0.98">${empLabel}</text>
<rect x="${plateX}" y="${plateY}" width="${plateW}" height="${plateH}" rx="8" fill="${L.panel}" stroke="${L.accent}" stroke-width="2"/>
<text x="${plateX + plateW / 2}" y="${plateY + 38}" text-anchor="middle" font-size="${lineText.length > 2 ? 27 : 32}" font-weight="900" fill="${L.panelText}">${lineText}</text>
<rect x="54" y="214" width="30" height="17" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
<rect x="46" y="114" width="22" height="10" rx="3" fill="${L.accent}"/>
${
  isClasico
    ? `<circle cx="78" cy="204" r="13" fill="#fde68a" stroke="#92400e" stroke-width="3"/><rect x="330" y="64" width="130" height="12" rx="5" fill="${L.roof}" stroke="${L.accent}" stroke-width="2"/>`
    : ""
}
${
  v === "electrico"
    ? `<circle cx="${badgeCx}" cy="${bandTop + 19}" r="15" fill="#22c55e"/><path d="M${badgeCx + 3},${bandTop + 10} l-8,11 h6 l-3,9 l9,-12 h-6 Z" fill="#ffffff"/>`
    : ""
}
${
  isMicro
    ? `<g stroke="#64748b" stroke-width="5" stroke-linecap="round" fill="none"><path d="M150,60 H500"/><path d="M170,60 v14 M300,60 v14 M470,60 v14"/></g>`
    : ""
}
${wheelsSvg}
<line x1="24" y1="317" x2="816" y2="317" stroke="#94a3b8" stroke-width="3" stroke-dasharray="18 14" opacity="0.6"/>
`.trim();
}

/** SVG completo (con <svg> raíz), listo para guardar como archivo. */
export function busArtSvg(bus: Bus, uid = "skin"): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 340" ` +
    `role="img" aria-label="Vista previa del bondi ${esc(bus.linea)} — ${esc(bus.nombre)}" ` +
    `font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">` +
    busArtInner(bus, uid) +
    `</svg>`
  );
}

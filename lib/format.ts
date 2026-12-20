const nf = new Intl.NumberFormat("es-AR");

export function formatNumber(n: number): string {
  return nf.format(n);
}

export function formatDescargas(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(".", ",")} k`;
  return nf.format(n);
}

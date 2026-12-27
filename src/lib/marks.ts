// Hand-drawn marks, as inline SVG strings: a loose circle, an underline and a
// curved arrow. Each path uses pathLength="1" so CSS can draw it on.
const svg = (vb: string, d: string, extra = '') =>
  `<svg viewBox="${vb}" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.split('|').map((p) => `<path pathLength="1" d="${p}"/>`).join('')}${extra}</svg>`;

export const circle = svg('0 0 200 80', 'M150 10 C 110 2, 40 4, 14 26 C -4 44, 30 72, 100 74 C 168 76, 202 54, 190 32 C 180 14, 140 6, 92 9');
export const underline = svg('0 0 200 14', 'M3 9 C 40 3, 70 12, 110 7 C 140 4, 170 6, 197 10');
export const arrowCurve = svg('0 0 90 70', 'M84 6 C 60 4, 26 14, 14 54|M6 40 L 14 56 L 28 44');

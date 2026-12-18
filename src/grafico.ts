// Deterministic SVG chart of the demo draft board.
import { demo } from "./core.ts";
export function graficoSvg(): string {
  const vals = demo().hero.values;
  const labels = demo().hero.labels;
  let bars = "";
  vals.forEach((v, i) => {
    const h = (220 * v) / 5;
    const x = 150 + i * 260;
    bars += `<rect x="${x}" y="${(300 - h).toFixed(0)}" width="150" height="${h.toFixed(0)}" rx="14" fill="#facc15" opacity="${(0.55 + 0.35 * i).toFixed(2)}"/>`;
    bars += `<text x="${x + 75}" y="332" text-anchor="middle" fill="#e7edf7" font-size="17">${labels[i]}</text>`;
    bars += `<text x="${x + 75}" y="${(286 - h).toFixed(0)}" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="bold">${v.toFixed(0)}/5</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 370"><rect width="720" height="370" fill="#0a0d14"/><text x="40" y="46" fill="#f3f6fb" font-size="24" font-weight="bold">ARA 1769 — draft picks and bans ready</text>${bars}</svg>\n`;
}

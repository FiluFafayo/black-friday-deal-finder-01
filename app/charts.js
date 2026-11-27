// Hand-rolled inline SVG charts, built from the deal data. No chart library.
import { DEALS, discountPct, saved, money } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Distribution of discounts: how many deals fall in each discount band.
export function discountBars() {
  const bands = [
    { label: "10–19%", min: 10, max: 19 },
    { label: "20–29%", min: 20, max: 29 },
    { label: "30–39%", min: 30, max: 39 },
    { label: "40–49%", min: 40, max: 49 },
    { label: "50%+", min: 50, max: 100 },
  ];
  const counts = bands.map((b) => DEALS.filter((d) => { const p = discountPct(d); return p >= b.min && p <= b.max; }).length);
  const max = Math.max(...counts, 1);
  const W = 520, H = 170, padL = 64, padB = 26, padT = 22, bw = (W - padL - 16) / bands.length;
  let bars = "";
  bands.forEach((b, i) => {
    const h = Math.max(2, ((H - padT - padB) * counts[i]) / max);
    const x = padL + i * bw + 10, y = H - padB - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 20).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="#c2410c"/>`
      + `<text x="${(x + (bw - 20) / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" class="chart-num" text-anchor="middle">${counts[i]}</text>`
      + `<text x="${(x + (bw - 20) / 2).toFixed(1)}" y="${H - 8}" class="chart-lab" text-anchor="middle">${b.label}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Discount distribution: ${counts.join(", ")} deals per band" class="chart">${bars}</svg>`;
}

// Donut of verdicts: new low / strong / routine / inflated.
export function verdictDonut() {
  const order = ["new-low", "strong", "routine", "inflated"];
  const colors = { "new-low": "#1a7f4b", strong: "#2f6f6a", routine: "#b45309", inflated: "#b91c1c" };
  const labels = { "new-low": "New low", strong: "Strong price", routine: "Routine sale", inflated: "Inflated list" };
  const counts = order.map((v) => DEALS.filter((d) => d.verdict === v).length);
  const total = DEALS.length;
  const R = 62, C = 2 * Math.PI * R;
  let off = 0, segs = "";
  counts.forEach((c, i) => {
    const frac = c / total;
    const dash = Math.max(frac * C - 2, 0);
    segs += `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${colors[order[i]]}" stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${(C - dash).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" />`;
    off += frac * C;
  });
  const legend = order.map((v, i) => `<li><span class="dot" style="background:${colors[v]}"></span>${labels[v]} — <b>${counts[i]}</b></li>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 160 160" role="img" aria-label="Verdict mix" class="donut">${segs}<text x="80" y="74" class="donut-big" text-anchor="middle">${total}</text><text x="80" y="94" class="donut-small" text-anchor="middle">deals checked</text></svg><ul class="legend">${legend}</ul></div>`;
}

// Biggest savings, ranked — horizontal bars.
export function topSavingsBars(n = 6) {
  const top = [...DEALS].sort((a, b) => saved(b) - saved(a)).slice(0, n);
  const max = saved(top[0]);
  const W = 520, rowH = 30, H = rowH * top.length + 8;
  let rows = "";
  top.forEach((d, i) => {
    const w = ((W - 190) * saved(d)) / max;
    const y = 8 + i * rowH;
    const short = d.name.length > 34 ? d.name.slice(0, 33) + "…" : d.name;
    rows += `<text x="0" y="${y + 14}" class="chart-lab">${esc(short)}</text>`
      + `<rect x="190" y="${y}" width="${w.toFixed(1)}" height="18" rx="3" fill="#1a7f4b"/>`
      + `<text x="${(196 + w).toFixed(1)}" y="${y + 14}" class="chart-num">${money(saved(d))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biggest dollar savings" class="chart">${rows}</svg>`;
}

// One deal's price picture: usual price bar vs sale price bar.
export function priceBars(d) {
  const W = 520, H = 96;
  const wWas = W - 120, wSale = (wWas * d.sale) / d.was;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Usual ${money(d.was)} versus sale ${money(d.sale)}" class="chart">`
    + `<text x="0" y="22" class="chart-lab">Usual price</text><rect x="120" y="8" width="${wWas}" height="20" rx="3" fill="#9aa3ad"/><text x="${W - 4}" y="23" class="chart-num" text-anchor="end">${money(d.was)}</text>`
    + `<text x="0" y="58" class="chart-lab">Sale price</text><rect x="120" y="44" width="${wSale.toFixed(1)}" height="20" rx="3" fill="#c2410c"/><text x="${(126 + wSale).toFixed(1)}" y="59" class="chart-num">${money(d.sale)}</text>`
    + `<text x="0" y="90" class="chart-lab">You save ${money(saved(d))} — ${discountPct(d)}% off</text></svg>`;
}

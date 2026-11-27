// Page renderers: overview dashboard, browse list, deal detail, compare, method.
import { DEALS, CHECKED, VERDICTS, CATEGORIES, STORES, discountPct, saved, money, compareGroups } from "./data.js";
import { discountBars, verdictDonut, topSavingsBars, priceBars } from "./charts.js";

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function verdictBadge(v) { return `<span class="verdict v-${v}">${VERDICTS[v].label}</span>`; }

export function dealCard(d) {
  return `<article class="card">
    <div class="card-top"><span class="cat">${esc(d.cat)}</span><span class="store">${esc(d.store)}</span></div>
    <h3 class="card-name"><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <p class="price"><span class="sale">${money(d.sale)}</span> <span class="was">${money(d.was)}</span> <span class="pct">−${discountPct(d)}%</span></p>
    <p class="save-line">You save ${money(saved(d))}</p>
    <p class="verdict-line">${verdictBadge(d.verdict)} <span class="evidence">${esc(d.evidence)}</span></p>
    <p class="meta">Checked ${CHECKED} · ${esc(d.source)}</p>
    <p class="card-actions"><a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a> <a class="btn ghost" href="#/deal/${d.id}">Details</a></p>
  </article>`;
}

function statsStrip() {
  const totalSaved = DEALS.reduce((a, d) => a + saved(d), 0);
  const biggest = Math.max(...DEALS.map(discountPct));
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  return `<section class="stats" aria-label="Finder at a glance">
    <div class="stat"><span class="stat-num">${DEALS.length}</span><span class="stat-lab">deals checked</span></div>
    <div class="stat"><span class="stat-num">${STORES.length}</span><span class="stat-lab">stores</span></div>
    <div class="stat"><span class="stat-num">${money(totalSaved)}</span><span class="stat-lab">total savings if you bought one of each</span></div>
    <div class="stat"><span class="stat-num">−${biggest}%</span><span class="stat-lab">biggest discount</span></div>
    <div class="stat"><span class="stat-num">${newLows}</span><span class="stat-lab">new lows</span></div>
  </section>`;
}

export function overviewView() {
  const best = [...DEALS].sort((a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a)).slice(0, 8);
  return `
  <section class="hero">
    <h1>Real Black Friday deals, checked one by one.</h1>
    <p class="lede">No inflated “was” prices, no mystery markdowns. Every deal below was read at its store on ${CHECKED}, with the saving worked out from the two prices shown — and an honest verdict on whether it is really a deal.</p>
    <p class="hero-actions"><a class="btn big" href="#/browse">Browse all ${DEALS.length} deals</a> <a class="btn big ghost" href="#/compare">Compare the same product</a></p>
  </section>
  ${statsStrip()}
  <section class="charts-row">
    <div class="panel"><h2>How deep are the discounts?</h2>${discountBars()}<p class="panel-note">Deals grouped by discount size. Most real Black Friday cuts land between 30% and 60% off.</p></div>
    <div class="panel"><h2>Is it really a deal?</h2>${verdictDonut()}<p class="panel-note">Our verdict on every deal, from the evidence on its own page.</p></div>
    <div class="panel"><h2>Biggest dollar savings</h2>${topSavingsBars(6)}<p class="panel-note">Where the most money stays in your pocket.</p></div>
  </section>
  <section>
    <h2>Deepest discounts first</h2>
    <div class="grid">${best.map(dealCard).join("")}</div>
    <p class="more"><a class="btn" href="#/browse">See all ${DEALS.length} deals →</a></p>
  </section>`;
}

export function browseView(state) {
  const q = (state.q || "").toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.cat !== "all" && d.cat !== state.cat) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.minPct > 0 && discountPct(d) < state.minPct) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    return true;
  });
  const sorts = {
    discount: (a, b) => discountPct(b) - discountPct(a),
    saving: (a, b) => saved(b) - saved(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
    verdict: (a, b) => ({ "new-low": 0, strong: 1, routine: 2, inflated: 3 }[a.verdict] - { "new-low": 0, strong: 1, routine: 2, inflated: 3 }[b.verdict]),
  };
  list = [...list].sort(sorts[state.sort] || sorts.discount);
  const opt = (v, cur, label) => `<option value="${v}"${v === cur ? " selected" : ""}>${label}</option>`;
  return `
  <section class="page-head"><h1>Browse deals</h1><p class="lede">Search, filter and sort — every control below changes this list.</p></section>
  <section class="filters" aria-label="Search and filters">
    <label>Search <input id="f-q" type="search" placeholder="Search products, stores…" value="${esc(state.q || "")}"></label>
    <label>Category <select id="f-cat"><option value="all">All categories</option>${CATEGORIES.map((c) => opt(c, state.cat, c)).join("")}</select></label>
    <label>Store <select id="f-store"><option value="all">All stores</option>${STORES.map((s) => opt(s, state.store, s)).join("")}</select></label>
    <label>Min. discount <select id="f-min">${[0, 20, 30, 40, 50, 60].map((n) => opt(String(n), String(state.minPct), n === 0 ? "Any discount" : n + "% off or more")).join("")}</select></label>
    <label>Verdict <select id="f-verdict"><option value="all">Any verdict</option>${Object.entries(VERDICTS).map(([v, o]) => opt(v, state.verdict, o.label)).join("")}</select></label>
    <label>Sort by <select id="f-sort">${opt("discount", state.sort, "Biggest discount")}${opt("saving", state.sort, "Biggest saving")}${opt("verdict", state.sort, "Best verdict first")}${opt("priceAsc", state.sort, "Price: low to high")}${opt("priceDesc", state.sort, "Price: high to low")}</select></label>
  </section>
  <p class="count" id="count-line" aria-live="polite">Showing <b>${list.length}</b> of ${DEALS.length} deals${q ? ` for “${esc(state.q)}”` : ""}</p>
  <div class="grid" id="deal-grid">${list.length ? list.map(dealCard).join("") : `<p class="empty">No deals match. Loosen a filter or clear the search.</p>`}</div>`;
}

export function detailView(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return `<section class="page-head"><h1>Deal not found</h1><p class="lede">That deal is not in this finder. <a href="#/browse">Browse all deals</a>.</p></section>`;
  const related = DEALS.filter((x) => x.cat === d.cat && x.id !== d.id).slice(0, 3);
  return `
  <section class="page-head"><p class="crumb"><a href="#/browse">← All deals</a> · ${esc(d.cat)} · ${esc(d.store)}</p>
  <h1>${esc(d.name)}</h1></section>
  <section class="detail">
    <div class="detail-main">
      <p class="price big"><span class="sale">${money(d.sale)}</span> <span class="was">${money(d.was)}</span> <span class="pct">−${discountPct(d)}%</span></p>
      <p class="save-line big">You save ${money(saved(d))} on this deal.</p>
      ${priceBars(d)}
      <p class="verdict-line big">${verdictBadge(d.verdict)} <span class="evidence">${esc(d.evidence)}</span></p>
      <p class="meta">Price checked ${CHECKED}. Source: ${esc(d.source)}.</p>
      <p class="hero-actions"><a class="btn big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a> <a class="btn big ghost" href="#/compare">Compare across stores</a></p>
      <p class="fine">Prices move fast during Black Friday week — the store's live page is the final word.</p>
    </div>
    <aside class="detail-side">
      <h2>About this verdict</h2>
      <p>${esc(VERDICTS[d.verdict].note)}</p>
      <h2>At a glance</h2>
      <dl class="facts">
        <div><dt>Store</dt><dd>${esc(d.store)}</dd></div>
        <div><dt>Category</dt><dd>${esc(d.cat)}</dd></div>
        <div><dt>Sale price</dt><dd>${money(d.sale)}</dd></div>
        <div><dt>Usual price</dt><dd>${money(d.was)}</dd></div>
        <div><dt>Discount</dt><dd>${discountPct(d)}% off</dd></div>
        <div><dt>Checked</dt><dd>${CHECKED}</dd></div>
      </dl>
    </aside>
  </section>
  ${related.length ? `<section><h2>More ${esc(d.cat)} deals</h2><div class="grid">${related.map(dealCard).join("")}</div></section>` : ""}`;
}

export function compareView(groupIdx) {
  const groups = compareGroups();
  const g = groups[groupIdx] || groups[0];
  const best = Math.min(...g.map((d) => d.sale));
  const tabs = groups.map((gr, i) => `<button class="tab${gr === g ? " on" : ""}" data-group="${i}">${esc(gr[0].name.length > 42 ? gr[0].name.slice(0, 41) + "…" : gr[0].name)}</button>`).join("");
  const rows = g.map((d) => `<tr class="${d.sale === best ? "best-row" : ""}"><td>${esc(d.store)}</td><td class="num">${money(d.sale)}</td><td class="num">${money(d.was)}</td><td class="num">−${discountPct(d)}%</td><td class="num">${money(saved(d))}</td><td>${verdictBadge(d.verdict)}</td><td><a href="${esc(d.url)}" target="_blank" rel="noopener">View ↗</a> · <a href="#/deal/${d.id}">Details</a></td></tr>`).join("");
  return `
  <section class="page-head"><h1>Compare the same product</h1><p class="lede">One product, every store we checked. The cheapest price is highlighted — and the verdict column says whether the cheapest is actually the best deal.</p></section>
  <div class="tabs" role="tablist">${tabs}</div>
  <h2 class="compare-name">${esc(g[0].name)}</h2>
  <table class="compare-table">
    <thead><tr><th>Store</th><th class="num">Sale</th><th class="num">Usual</th><th class="num">Off</th><th class="num">You save</th><th>Verdict</th><th>Link</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="panel-note">Cheapest: <b>${esc(g.find((d) => d.sale === best).store)} at ${money(best)}</b>. ${g.length > 2 ? "Three stores, one product — the spread is only " + money(Math.max(...g.map((d) => d.sale)) - best) + "." : "Two stores, one product — the gap is " + money(Math.max(...g.map((d) => d.sale)) - best) + "."}</p>
  <p class="fine">All prices checked ${CHECKED}. Sources are on each deal's own page.</p>`;
}

export function howView() {
  return `
  <section class="page-head"><h1>How we check</h1><p class="lede">A deal finder is only as good as its checking. Here is exactly what happens before a deal appears on this site.</p></section>
  <section class="how">
    <div class="panel"><h2>1 · Find it</h2><p>We read the store's own Black Friday pages and the deals roundups that name the store — Best Buy's Black Friday release, Walmart's and Target's Black Friday sales, Amazon's Black Friday Week, and 9to5Toys' price tracking.</p></div>
    <div class="panel"><h2>2 · Read the price</h2><p>Sale price and usual price are taken together, from the same source, on the same day. The discount on every card is computed from those two numbers — it is never typed in by hand.</p></div>
    <div class="panel"><h2>3 · Date it</h2><p>Every deal carries the day its price was checked: ${CHECKED}. A price from before Black Friday week does not count as a Black Friday deal here.</p></div>
    <div class="panel"><h2>4 · Judge it honestly</h2><p>Each deal gets a verdict: <b>New low</b> — the lowest verified price; <b>Strong price</b> — a genuinely deep cut; <b>Routine sale</b> — real, but this depth shows up often; <b>Inflated list</b> — the discount is off a list price that is rarely charged. The evidence is printed under every deal.</p></div>
    <div class="panel"><h2>5 · Link it</h2><p>Every deal links to the product at its store, so you can check the live price yourself before you buy. Prices move fast on Black Friday weekend — the store's page is the final word.</p></div>
    <div class="panel"><h2>What we never list</h2><p>A product with no verifiable price, a “deal” whose usual price we cannot find, or a discount that does not add up from the two prices shown. If we cannot verify it, it does not go on the site.</p></div>
  </section>`;
}

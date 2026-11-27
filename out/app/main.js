// Router + browse state. Hash routes: #/ overview, #/browse, #/deal/:id,
// #/compare, #/how. Browse filters re-render the list on every keystroke.
import { overviewView, browseView, detailView, compareView, howView } from "./views.js";

const app = document.getElementById("app");
const state = { q: "", cat: "all", store: "all", minPct: "0", verdict: "all", sort: "discount" };
let compareGroup = 0;

function render() {
  const hash = location.hash || "#/";
  const [, route, param] = hash.split("/");
  document.querySelectorAll(".nav a").forEach((a) => {
    const key = a.dataset.nav;
    const on = (route === "" && key === "overview") || route === key || (route === "deal" && key === "browse");
    a.classList.toggle("on", !!on);
  });
  if (route === "browse") {
    app.innerHTML = browseView({ ...state, minPct: Number(state.minPct) });
    wireFilters();
  } else if (route === "deal") {
    app.innerHTML = detailView(decodeURIComponent(param || ""));
  } else if (route === "compare") {
    app.innerHTML = compareView(compareGroup);
    app.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => { compareGroup = Number(t.dataset.group); render(); }));
  } else if (route === "how") {
    app.innerHTML = howView();
  } else {
    app.innerHTML = overviewView();
  }
  window.scrollTo(0, 0);
}

function wireFilters() {
  const q = document.getElementById("f-q");
  const rerender = () => {
    const keepFocus = document.activeElement && document.activeElement.id;
    const sel = document.activeElement && document.activeElement.selectionStart;
    render();
    if (keepFocus) {
      const el = document.getElementById(keepFocus);
      if (el) { el.focus(); if (sel != null && el.setSelectionRange) { try { el.setSelectionRange(sel, sel); } catch (e) { /* text inputs only */ } } }
    }
  };
  q.addEventListener("input", () => { state.q = q.value; rerender(); });
  document.getElementById("f-cat").addEventListener("change", (e) => { state.cat = e.target.value; render(); });
  document.getElementById("f-store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  document.getElementById("f-min").addEventListener("change", (e) => { state.minPct = e.target.value; render(); });
  document.getElementById("f-verdict").addEventListener("change", (e) => { state.verdict = e.target.value; render(); });
  document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
}

window.addEventListener("hashchange", render);
render();

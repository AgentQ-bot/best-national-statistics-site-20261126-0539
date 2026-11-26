// Hash-routed pages for the Japan statistics site. Each route renders its
// section into #app, marks the matching nav link, then paints its charts.

import { indicators, series, ageShares, byId, bySection } from "./data.js";
import { drawBars, drawLine, drawShareBar } from "./charts.js";

const app = document.getElementById("app");

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function sourceLine(row) {
  return `<div class="src">Source: ${esc(row.source)}, ${row.year}</div>`;
}

function statCard(row) {
  return `<article class="stat-card">
    <div class="label">${esc(row.name)}</div>
    <div class="value">${esc(row.display)} <span class="unit">${esc(row.unit)}</span></div>
    <p class="note">${esc(row.note)}</p>
    ${sourceLine(row)}
  </article>`;
}

function chartPanel(id, title, blurb, sourceNote) {
  return `<section class="panel">
    <h3>${esc(title)}</h3>
    <p>${esc(blurb)}</p>
    <canvas class="chart" id="${id}" role="img" aria-label="${esc(title)}"></canvas>
    <div class="src">${esc(sourceNote)}</div>
  </section>`;
}

function factList(rows) {
  const items = rows.map((row) => `<li><span class="k">${esc(row.name)}</span><span class="v">${esc(row.display)} <small>(${row.year})</small></span></li>`).join("");
  return `<ul class="fact-list">${items}</ul>`;
}

function overviewPage() {
  const headline = ["pop", "gdp", "life", "age65"].map(byId);
  app.innerHTML = `
    <section class="hero">
      <h1><span class="jp">Japan</span> in numbers</h1>
      <p class="lede">An archipelago of 124 million people with the world's fourth-largest economy, the longest lives of any large country, and a population shrinking by about half a million a year. Every figure below carries its source and year — follow a section to dig deeper, or open the Data Explorer to sort and filter all ${indicators.length} indicators.</p>
    </section>
    <div class="grid">${headline.map(statCard).join("")}</div>
    <div class="two-col">
      ${chartPanel("ov-pop", series.population.title, "Japan's population peaked in 2010 and has fallen since; the last five published years lose about 600,000 people each.", `Source: ${series.population.source}, 2021–2025 · ${series.population.unit}`)}
      ${chartPanel("ov-gdp", series.gdp.title, "In dollar terms the economy shrank after 2021 as the yen weakened, then recovered ground in 2025. Yen-denominated output did not fall the same way.", `Source: ${series.gdp.source}, 2021–2025 · ${series.gdp.unit}`)}
    </div>
    <h2 class="section-title">Explore the country</h2>
    <p class="section-intro">Four sections, each built from the same sourced indicator set.</p>
    <div class="explore-links">
      <a href="#/population"><span class="t">Population</span><div class="d">How many people, how old, and how fast the total is falling.</div></a>
      <a href="#/economy"><span class="t">Economy</span><div class="d">Output, prices, jobs and trade — the $4.19 trillion economy in 2024.</div></a>
      <a href="#/land"><span class="t">Land &amp; Climate</span><div class="d">364,485 km² of mostly mountainous, two-thirds-forested islands.</div></a>
      <a href="#/society"><span class="t">Society</span><div class="d">Health, education, research and connectivity, from 84-year lives to 85.5% online.</div></a>
    </div>`;
  drawBars(document.getElementById("ov-pop"), series.population.points, { format: (v) => v.toFixed(1) });
  drawBars(document.getElementById("ov-gdp"), series.gdp.points, { color: "#14666b", format: (v) => "$" + v.toFixed(2) + "T" });
}

function populationPage() {
  const rows = bySection("Population");
  app.innerHTML = `
    <h2 class="section-title">Population</h2>
    <p class="section-intro">Japan counted 123,975,371 people in 2024. The total is falling, the median resident is about 50, and nearly three in ten people are 65 or older — the demographic shape that drives everything from pensions to labour shortages.</p>
    <div class="grid">${rows.map(statCard).join("")}</div>
    <div class="two-col">
      ${chartPanel("pop-trend", series.population.title, "Five published years, five falls. At the 2024 pace of -0.44% a year, the population loses roughly the size of a mid-sized city annually.", `Source: ${series.population.source}, 2021–2025 · ${series.population.unit}`)}
      <section class="panel">
        <h3>Age structure, 2024</h3>
        <p>Children are 11.4% of the population and people 65 or older are 29.8% — there are about 2.6 older residents for every child.</p>
        <canvas class="chart" id="pop-ages" role="img" aria-label="Age structure shares, 2024"></canvas>
        <div class="src">Source: World Bank, World Development Indicators, 2024</div>
      </section>
    </div>
    <section class="panel">
      <h3>What the numbers mean</h3>
      <p>With fertility at 1.2 births per woman (2023) and life expectancy at 84.0 years (2024), deaths outnumber births by a wide margin. A 92.2% urban share concentrates people in metropolitan corridors along the Pacific coast, while mountainous interior towns empty out. The <a href="#/economy">economy section</a> shows how this shapes growth and the labour market, and the <a href="#/explorer">Data Explorer</a> lists every population figure with its year.</p>
    </section>`;
  drawLine(document.getElementById("pop-trend"), series.population.points, { format: (v) => v.toFixed(1) });
  drawShareBar(document.getElementById("pop-ages"), ageShares);
}

function economyPage() {
  const rows = bySection("Economy");
  app.innerHTML = `
    <h2 class="section-title">Economy</h2>
    <p class="section-intro">Japan produced $4.19 trillion of output in 2024 — the world's fourth-largest economy — with unemployment at 2.5% and inflation back above 2% after decades near zero. Dollar figures swing with the yen, so read the per-person and PPP numbers alongside the total.</p>
    <div class="grid">${rows.map(statCard).join("")}</div>
    <div class="two-col">
      ${chartPanel("ec-gdppc", series.gdpPerCapita.title, "Per-person output in dollars fell after 2021 mostly because the yen weakened; the 2025 rebound mirrors the currency.", `Source: ${series.gdpPerCapita.source}, 2021–2025 · ${series.gdpPerCapita.unit}`)}
      ${chartPanel("ec-infl", series.inflation.title, "Consumer prices went from -0.23% in 2021 to above 3% in 2023 — a regime change for a country used to deflation.", `Source: ${series.inflation.source}, 2021–2025 · ${series.inflation.unit}`)}
    </div>
    <div class="two-col">
      ${chartPanel("ec-unemp", series.unemployment.title, "Unemployment has eased from 2.81% to 2.45% over five years — labour scarcity, not slack, is the constraint.", `Source: ${series.unemployment.source}, 2021–2025 · ${series.unemployment.unit}`)}
      <section class="panel">
        <h3>Economy at a glance</h3>
        ${factList(rows)}
        <div class="src">Source: World Bank, World Development Indicators; years as shown</div>
      </section>
    </div>`;
  drawLine(document.getElementById("ec-gdppc"), series.gdpPerCapita.points, { color: "#c0392b", format: (v) => "$" + Math.round(v / 1000) + "k" });
  drawBars(document.getElementById("ec-infl"), series.inflation.points, { color: "#b07d2b", format: (v) => v.toFixed(2) + "%" });
  drawLine(document.getElementById("ec-unemp"), series.unemployment.points, { color: "#14666b", format: (v) => v.toFixed(2) + "%" });
}

function landPage() {
  const rows = bySection("Land & Climate");
  app.innerHTML = `
    <h2 class="section-title">Land &amp; Climate</h2>
    <p class="section-intro">Japan spreads 377,915 km² across four main islands — Hokkaido, Honshu, Shikoku and Kyushu — plus thousands of smaller ones. The climate runs from subarctic winters in the north to subtropical heat in the south, and steep, forested mountains push settlement onto narrow coastal plains.</p>
    <div class="grid">${rows.map(statCard).join("")}</div>
    <div class="two-col">
      <section class="panel">
        <h3>Where people can live</h3>
        <p>Forest covers 68.4% of the land (2023) and much of the rest is mountain, so 124 million people crowd onto the plains and basins. That is why the national density of 340 people per km² understates how crowded the inhabited corridors feel — and why the urban share reaches 92.2%.</p>
        ${factList(rows)}
        <div class="src">Sources: CIA World Factbook (areas); World Bank, World Development Indicators (forest, 2023)</div>
      </section>
      <section class="panel">
        <h3>Climate in brief</h3>
        <p>Four distinct seasons shape the statistics elsewhere on this site: a rainy season in early summer, typhoons from late summer into autumn, heavy snow on the Sea of Japan side in winter, and the cherry-blossom front that moves north through spring. The archipelago sits where several tectonic plates meet, which is why earthquake and tsunami preparedness is a permanent line in public spending.</p>
        <p>For the human side of this geography — density, urbanisation and ageing — see the <a href="#/population">population section</a>.</p>
      </section>
    </div>`;
}

function societyPage() {
  const rows = bySection("Society");
  app.innerHTML = `
    <h2 class="section-title">Society</h2>
    <p class="section-intro">Japanese residents live 84.0 years on average, fewer than two babies in a thousand die in infancy, and 85.5% of people use the internet. Health takes 10.7% of GDP and research 3.4% — a society spending heavily on longevity and knowledge.</p>
    <div class="grid">${rows.map(statCard).join("")}</div>
    <div class="two-col">
      <section class="panel">
        <h3>Health and longevity</h3>
        <p>Life expectancy of 84.0 years (2024) — 87.1 for women, 81.1 for men — pairs with infant mortality of 1.8 per 1,000 live births. Health spending of 10.7% of GDP (2023) funds universal coverage, and the ageing population in the <a href="#/population">population section</a> is the main driver of its growth.</p>
        ${factList([byId("life"), byId("infant"), byId("health-spend")])}
        <div class="src">Source: World Bank, World Development Indicators; years as shown</div>
      </section>
      <section class="panel">
        <h3>Learning and connectivity</h3>
        <p>Tertiary enrolment reaches 64.5% gross (2023) and R&amp;D absorbs 3.4% of GDP, one of the world's highest shares. Internet use at 85.5% (2024) leaves a mostly older offline minority — a gap that matters as public services move online.</p>
        ${factList([byId("tertiary"), byId("rnd"), byId("internet"), byId("gini")])}
        <div class="src">Source: World Bank, World Development Indicators; years as shown</div>
      </section>
    </div>`;
}

const explorerState = { query: "", section: "All", sortKey: "name", sortDir: 1 };

function explorerRows() {
  const q = explorerState.query.trim().toLowerCase();
  let rows = indicators.filter((row) => {
    if (explorerState.section !== "All" && row.section !== explorerState.section) return false;
    if (q && !`${row.name} ${row.section} ${row.source}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const key = explorerState.sortKey;
  rows = rows.slice().sort((a, b) => {
    let cmp = 0;
    if (key === "value") cmp = a.value - b.value;
    else if (key === "year") cmp = a.year - b.year;
    else cmp = String(a[key]).localeCompare(String(b[key]));
    return cmp * explorerState.sortDir;
  });
  return rows;
}

function renderExplorerTable() {
  const rows = explorerRows();
  const body = document.getElementById("explorer-body");
  const count = document.getElementById("explorer-count");
  count.textContent = `Showing ${rows.length} of ${indicators.length} indicators`;
  body.innerHTML = rows.map((row) => `<tr>
    <td><strong>${esc(row.name)}</strong></td>
    <td><span class="pill">${esc(row.section)}</span></td>
    <td class="num">${esc(row.display)}</td>
    <td>${esc(row.unit)}</td>
    <td class="num">${row.year}</td>
    <td>${esc(row.source)}</td>
  </tr>`).join("") || `<tr><td colspan="6">No indicators match. Clear the search or pick another section.</td></tr>`;
  document.querySelectorAll("[data-sort]").forEach((btn) => {
    const key = btn.getAttribute("data-sort");
    const arrow = explorerState.sortKey === key ? (explorerState.sortDir === 1 ? " ↑" : " ↓") : "";
    btn.textContent = btn.getAttribute("data-label") + arrow;
  });
}

function explorerPage() {
  const sections = ["All", ...new Set(indicators.map((r) => r.section))];
  app.innerHTML = `
    <h2 class="section-title">Data Explorer</h2>
    <p class="section-intro">Every indicator used on this site, in one table. Search by name, filter by section, and click a column heading to sort — each row keeps its source and year.</p>
    <section class="panel">
      <div class="controls">
        <label>Search <input id="ex-q" type="search" placeholder="e.g. inflation" value="${esc(explorerState.query)}"></label>
        <label>Section <select id="ex-section">${sections.map((s) => `<option ${s === explorerState.section ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
        <button id="ex-reset" class="secondary" type="button">Reset</button>
        <button id="ex-csv" type="button">Download CSV</button>
      </div>
      <p class="row-count" id="explorer-count"></p>
      <div class="table-scroll">
        <table class="data">
          <thead><tr>
            <th><button type="button" data-sort="name" data-label="Indicator">Indicator</button></th>
            <th><button type="button" data-sort="section" data-label="Section">Section</button></th>
            <th class="num"><button type="button" data-sort="value" data-label="Value">Value</button></th>
            <th>Unit</th>
            <th class="num"><button type="button" data-sort="year" data-label="Year">Year</button></th>
            <th>Source</th>
          </tr></thead>
          <tbody id="explorer-body"></tbody>
        </table>
      </div>
    </section>
    ${chartPanel("ex-chart", "Indicators by section", "How the ${indicators.length} indicators split across the site's four sections.", "Counts from this site's indicator set")}`;
  document.getElementById("ex-q").addEventListener("input", (e) => { explorerState.query = e.target.value; renderExplorerTable(); });
  document.getElementById("ex-section").addEventListener("change", (e) => { explorerState.section = e.target.value; renderExplorerTable(); });
  document.getElementById("ex-reset").addEventListener("click", () => {
    explorerState.query = ""; explorerState.section = "All"; explorerState.sortKey = "name"; explorerState.sortDir = 1;
    document.getElementById("ex-q").value = ""; document.getElementById("ex-section").value = "All";
    renderExplorerTable();
  });
  document.getElementById("ex-csv").addEventListener("click", () => {
    const lines = ["indicator,section,value,unit,year,source"];
    explorerRows().forEach((r) => lines.push([r.name, r.section, r.value, r.unit, r.year, r.source].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")));
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "japan-indicators.csv"; a.click();
    URL.revokeObjectURL(url);
  });
  document.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (explorerState.sortKey === key) explorerState.sortDir *= -1;
      else { explorerState.sortKey = key; explorerState.sortDir = 1; }
      renderExplorerTable();
    });
  });
  renderExplorerTable();
  const counts = sections.slice(1).map((s) => ({ label: s, value: indicators.filter((r) => r.section === s).length }));
  drawBars(document.getElementById("ex-chart"), counts, { color: "#14666b", format: (v) => String(v) });
}

const routes = {
  overview: overviewPage,
  population: populationPage,
  economy: economyPage,
  land: landPage,
  society: societyPage,
  explorer: explorerPage,
};

function render() {
  const route = (location.hash.replace("#/", "") || "overview").split("?")[0];
  const page = routes[route] || overviewPage;
  document.querySelectorAll(".mainnav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-route") === route);
  });
  page();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();

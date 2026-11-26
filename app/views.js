// Nusantara Stats — the pages.
//
// Each page is a function of the shared state, so every control on it
// is real: the year-range buttons re-render the charts, the series
// switchers swap which indicator a section shows, and the data tables
// open with the browser's own <details> element. Nothing here is a
// picture of a control.

import { SERIES, SECTIONS, SOURCE_LINE, COUNTRY, WINDOW } from './data.js';
import { formatValue, lineChart, barStrip } from './charts.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function latest(series) {
  return series.points[series.points.length - 1];
}

function firstPoint(series) {
  return series.points[0];
}

function changeLine(series) {
  const a = firstPoint(series);
  const b = latest(series);
  const pct = (((b[1] - a[1]) / Math.abs(a[1])) * 100).toFixed(1);
  const word = b[1] >= a[1] ? 'up' : 'down';
  return `${word} ${Math.abs(pct)}% since ${a[0]}`;
}

function kpiCard(key) {
  const s = SERIES[key];
  const b = latest(s);
  return `<a class="kpi" href="#/${sectionOf(key)}">
  <span class="kpi-label">${escape(s.label)}</span>
  <span class="kpi-value">${escape(formatValue(b[1], s.unit))}</span>
  <span class="kpi-meta">${b[0]} · ${escape(changeLine(s))}</span>
</a>`;
}

function sectionOf(key) {
  for (const sec of SECTIONS) {
    if (sec.series && sec.series.includes(key)) return sec.route.slice(2);
  }
  return '';
}

function dataTable(series) {
  const rows = series.points
    .map((p) => `<tr><th scope="row">${p[0]}</th><td>${escape(formatValue(p[1], series.unit))}</td></tr>`)
    .join('');
  return `<details class="table-toggle">
  <summary>See the full table, ${series.points[0][0]}–${latest(series)[0]}</summary>
  <table>
    <thead><tr><th scope="col">Year</th><th scope="col">${escape(series.label)}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</details>`;
}

function rangeButtons(state) {
  const all = state.range === 0;
  return `<div class="controls" role="group" aria-label="Year range">
  <span class="controls-label">Show:</span>
  <button type="button" data-range="0" aria-pressed="${all}" class="${all ? 'active' : ''}">All years (2012–2024)</button>
  <button type="button" data-range="5" aria-pressed="${!all}" class="${!all ? 'active' : ''}">Last 5 years</button>
</div>`;
}

function seriesBlock(key, state) {
  const s = SERIES[key];
  const b = latest(s);
  return `<article class="series" id="series-${key}">
  <h2>${escape(s.label)}</h2>
  <p class="kpi-line"><strong>${escape(formatValue(b[1], s.unit))}</strong> in ${b[0]} — ${escape(changeLine(s))}.</p>
  ${lineChart(s.points, s.unit, { range: state.range })}
  <p class="note">${escape(s.note)}</p>
  <p class="source">Source: World Bank, World Development Indicators, indicator ${escape(s.code)}, ${s.points[0][0]}–${b[0]}. Accessed November 2026.</p>
  ${dataTable(s)}
</article>`;
}

function switcherButtons(keys, activeKey, group) {
  const buttons = keys
    .map((k) => {
      const on = k === activeKey;
      return `<button type="button" data-switch="${group}" data-key="${k}" aria-pressed="${on}" class="${on ? 'active' : ''}">${escape(SERIES[k].label)}</button>`;
    })
    .join('');
  return `<div class="controls" role="group" aria-label="Choose an indicator">
  <span class="controls-label">Indicator:</span>${buttons}
</div>`;
}

function sectionIntro(section) {
  return `<p class="lede">${escape(section.blurb)}. Figures below are from the World Bank's World Development Indicators for Indonesia, ${WINDOW.start}–${WINDOW.end} unless a series says otherwise.</p>`;
}

function sectionLinks(current) {
  const links = SECTIONS.filter((s) => s.route !== current)
    .map((s) => `<li><a href="${s.route}">${escape(s.title)}</a> — ${escape(s.blurb)}</li>`)
    .join('');
  return `<nav class="next" aria-label="More sections"><h2>Explore more</h2><ul>${links}</ul></nav>`;
}

export function dashboard(state) {
  const glanceRows = Object.keys(SERIES)
    .map((key) => {
      const s = SERIES[key];
      const b = latest(s);
      return `<tr><th scope="row"><a href="#/${sectionOf(key)}">${escape(s.label)}</a></th><td>${escape(formatValue(b[1], s.unit))}</td><td>${b[0]}</td><td>${escape(changeLine(s))}</td></tr>`;
    })
    .join('');
  return `<section class="hero">
  <p class="eyebrow">National statistics · Indonesia</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">${escape(COUNTRY.blurb)}</p>
</section>
<section aria-label="Headline figures">
  <div class="kpi-grid">
    ${kpiCard('population')}
    ${kpiCard('gdp')}
    ${kpiCard('lifeExpectancy')}
    ${kpiCard('poverty')}
  </div>
</section>
<section>
  <h2>People: still growing, steadily</h2>
  <p>Indonesia added about 31 million people between 2012 and 2024. The bars below are the population for each year in that window.</p>
  ${barStrip(SERIES.population.points, 'people')}
  <p class="chart-change">${WINDOW.start}: ${formatValue(SERIES.population.points[0][1], 'people')} → ${WINDOW.end}: ${formatValue(latest(SERIES.population)[1], 'people')}.</p>
  <p class="note">Total population, mid-year estimate. Source: World Bank, indicator SP.POP.TOTL.</p>
  <p><a href="#/population">See the Population section →</a></p>
</section>
<section>
  <h2>Economy: bigger, with bumps</h2>
  <p>Output in dollars dipped in 2015 and 2020, then rose to $1,396.3bn in 2024 — the highest in this window.</p>
  ${lineChart(SERIES.gdp.points, 'billion USD', { range: state.range })}
  <p class="note">GDP at current prices. Source: World Bank, indicator NY.GDP.MKTP.CD.</p>
  <p><a href="#/economy">See the Economy section →</a></p>
</section>
<section>
  <h2>At a glance — latest value of every indicator</h2>
  <table class="glance">
    <thead><tr><th scope="col">Indicator</th><th scope="col">Latest value</th><th scope="col">Year</th><th scope="col">Change since 2012</th></tr></thead>
    <tbody>${glanceRows}</tbody>
  </table>
  <p class="source">${escape(SOURCE_LINE)} Two series need a footnote: literacy is published only for some years, and gross primary enrolment can pass 100% — both are explained on their pages.</p>
</section>
${sectionLinks('#/')}`;
}

function sectionPage(section, state, activeKey) {
  const keys = section.series;
  const active = activeKey || keys[0];
  const blocks = keys.map((k) => (k === active ? seriesBlock(k, state) : '')).join('');
  return `<h1>${escape(section.title)}</h1>
${sectionIntro(section)}
${keys.length > 1 ? switcherButtons(keys, active, section.route) : ''}
${rangeButtons(state)}
${blocks}
${sectionLinks(section.route)}`;
}

export function population(state) {
  const sec = SECTIONS.find((s) => s.route === '#/population');
  return sectionPage(sec, state, state.active.population);
}

export function economy(state) {
  const sec = SECTIONS.find((s) => s.route === '#/economy');
  return sectionPage(sec, state, state.active.economy);
}

export function health(state) {
  const sec = SECTIONS.find((s) => s.route === '#/health');
  const keys = sec.series;
  const blocks = keys.map((k) => seriesBlock(k, state)).join('');
  return `<h1>${escape(sec.title)}</h1>
${sectionIntro(sec)}
${rangeButtons(state)}
${blocks}
${sectionLinks(sec.route)}`;
}

export function education(state) {
  const sec = SECTIONS.find((s) => s.route === '#/education');
  const keys = sec.series;
  const blocks = keys.map((k) => seriesBlock(k, state)).join('');
  return `<h1>${escape(sec.title)}</h1>
${sectionIntro(sec)}
${rangeButtons(state)}
${blocks}
${sectionLinks(sec.route)}`;
}

export function connectivity(state) {
  const sec = SECTIONS.find((s) => s.route === '#/connectivity');
  const keys = sec.series;
  const blocks = keys.map((k) => seriesBlock(k, state)).join('');
  return `<h1>${escape(sec.title)}</h1>
${sectionIntro(sec)}
${rangeButtons(state)}
${blocks}
${sectionLinks(sec.route)}`;
}

export function sources() {
  const rows = Object.keys(SERIES)
    .map((key) => {
      const s = SERIES[key];
      const b = latest(s);
      return `<tr><th scope="row">${escape(s.label)}</th><td><code>${escape(s.code)}</code></td><td>${s.points[0][0]}–${b[0]}</td><td>${escape(s.note)}</td></tr>`;
    })
    .join('');
  return `<h1>Sources and method</h1>
<p class="lede">Every number on this site comes from one public source, so any figure can be checked in under a minute.</p>
<section>
  <h2>Where the numbers come from</h2>
  <p>All series are from the World Bank's World Development Indicators (WDI), fetched from the Bank's public API (api.worldbank.org) for country IDN in November 2026 and embedded in this site's own files. The site makes no network request: what you see is what was fetched, with the year of every value shown next to it.</p>
  <p>Values are rounded for display — GDP to one decimal in billions of dollars, rates to one or two decimals — but no value is estimated, modelled by us, or filled in where the source has a gap.</p>
</section>
<section>
  <h2>What is missing, and why</h2>
  <ul>
    <li><strong>Literacy:</strong> the Bank publishes adult literacy for Indonesia only for 2014, 2015, 2016, 2018 and 2020 in this window. The table on the Education page lists exactly those five years.</li>
    <li><strong>CO2 emissions per capita:</strong> no values were returned for Indonesia in this window, so the site carries no CO2 series rather than inventing one.</li>
    <li><strong>Gross enrolment:</strong> the primary enrolment ratio counts all pupils against the official age group, so it can exceed 100%. The Education page says this next to the chart.</li>
    <li><strong>Life expectancy 2020–2021:</strong> the dip to 67.5 years in 2021 is the COVID-19 pandemic, as the Health page notes.</li>
  </ul>
</section>
<section>
  <h2>Every series</h2>
  <table class="glance">
    <thead><tr><th scope="col">Indicator</th><th scope="col">WDI code</th><th scope="col">Years</th><th scope="col">Note</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <p class="source">${escape(SOURCE_LINE)}</p>
</section>
${sectionLinks('#/sources')}`;
}

export function missing() {
  return `<h1>Page not found</h1>
<p>There is no statistics page at this address.</p>
<p><a href="#/">Back to the overview →</a></p>`;
}

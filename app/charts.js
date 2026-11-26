// Nusantara Stats — charts.
//
// One small job: turn a series of [year, value] pairs into a readable
// SVG line chart, and format big numbers for the page. No library: the
// whole site is a few kilobytes, and a chart library would cost more
// than the site itself on first load.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Format a value for an axis label or a KPI card, by unit.
export function formatValue(value, unit) {
  if (unit === 'people') {
    if (value >= 1e6) return `${(value / 1e6).toFixed(1)} million`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(1)} thousand`;
    return String(value);
  }
  if (unit === 'billion USD') return `$${value.toFixed(1)}bn`;
  if (unit === 'USD') return `$${Math.round(value).toLocaleString('en-US')}`;
  if (unit === 'years') return `${value.toFixed(1)} years`;
  if (unit === '% of labour force' || unit === '% of population' || unit === '% per year' || unit === '% of people 15+' || unit === '%' || unit === '% of GDP') {
    return `${value.toFixed(1)}%`;
  }
  if (unit === 'per 1,000 live births') return `${value.toFixed(1)} per 1,000`;
  if (unit === 'births per woman') return value.toFixed(2);
  return String(value);
}

// Short form for axis ticks. The decimals follow the size of the
// range: a series that moves between 3.3 and 4.5 needs one decimal,
// or its ticks would read 3%, 4%, 4%, 5% and say nothing.
function tickValue(value, unit, span) {
  const decimals = span >= 20 ? 0 : span >= 2 ? 1 : 2;
  if (unit === 'people') return `${Math.round(value / 1e6)}m`;
  if (unit === 'billion USD') return `$${Math.round(value)}bn`;
  if (unit === 'USD') return `$${Math.round(value / 1000)}k`;
  if (unit === 'years') return value.toFixed(decimals);
  if (unit === 'per 1,000 live births') return value.toFixed(decimals);
  if (unit === 'births per woman') return value.toFixed(decimals);
  return `${value.toFixed(decimals)}%`;
}

// A line chart as an inline SVG string. `points` is [[year, value], ...]
// sorted by year; `range` trims it to the last N years when given.
export function lineChart(points, unit, options = {}) {
  const range = options.range || 0;
  const shown = range > 0 ? points.slice(-range) : points;
  const width = options.width || 720;
  const height = options.height || 300;
  const padLeft = 58;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const values = shown.map((p) => p[1]);
  let low = Math.min(...values);
  let high = Math.max(...values);
  if (low === high) {
    low -= 1;
    high += 1;
  }
  // Give the line breathing room, but never cross zero for money/people.
  const span = high - low;
  low = low - span * 0.12;
  high = high + span * 0.12;
  if (unit === 'people' || unit === 'billion USD' || unit === 'USD') low = Math.max(0, low);

  const xAt = (i) => padLeft + (innerW * i) / Math.max(1, shown.length - 1);
  const yAt = (v) => padTop + innerH - ((v - low) / (high - low)) * innerH;

  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = low + ((high - low) * t) / ticks;
    const y = yAt(v);
    grid += `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" class="grid"/>`;
    grid += `<text x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" class="axis" text-anchor="end">${escape(tickValue(v, unit, high - low))}</text>`;
  }

  const path = shown
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p[1]).toFixed(1)}`)
    .join(' ');
  const area = `${path} L${xAt(shown.length - 1).toFixed(1)},${(padTop + innerH).toFixed(1)} L${xAt(0).toFixed(1)},${(padTop + innerH).toFixed(1)} Z`;

  let dots = '';
  let yearLabels = '';
  shown.forEach((p, i) => {
    const cx = xAt(i);
    const cy = yAt(p[1]);
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.5" class="dot"><title>${p[0]}: ${escape(formatValue(p[1], unit))}</title></circle>`;
    if (i % 2 === 0 || i === shown.length - 1) {
      yearLabels += `<text x="${cx.toFixed(1)}" y="${(height - 8).toFixed(1)}" class="axis" text-anchor="middle">${p[0]}</text>`;
    }
  });

  const last = shown[shown.length - 1];
  const first = shown[0];
  const change = (((last[1] - first[1]) / Math.abs(first[1])) * 100).toFixed(1);
  const direction = last[1] >= first[1] ? 'up' : 'down';

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${first[0]} to ${last[0]}, ${direction} ${Math.abs(change)} percent" class="chart">
  ${grid}
  <path d="${area}" class="area"/>
  <path d="${path}" class="line" fill="none"/>
  ${dots}
  ${yearLabels}
</svg>
<p class="chart-change">${escape(first[0])} to ${escape(last[0])}: ${direction} ${escape(Math.abs(change))}% (from ${escape(formatValue(first[1], unit))} to ${escape(formatValue(last[1], unit))}).</p>`;
}

// A compact bar strip for the dashboard: one bar per year, no axes
// beyond a baseline, used where the shape matters more than the scale.
export function barStrip(points, unit) {
  const width = 720;
  const height = 120;
  const max = Math.max(...points.map((p) => p[1]));
  const min = Math.min(0, ...points.map((p) => p[1]));
  const bw = width / points.length;
  let bars = '';
  points.forEach((p, i) => {
    const h = ((p[1] - min) / (max - min)) * (height - 24);
    const x = i * bw + 2;
    bars += `<rect x="${x.toFixed(1)}" y="${(height - 20 - h).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${h.toFixed(1)}" class="bar"><title>${p[0]}: ${escape(formatValue(p[1], unit))}</title></rect>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${points[0][0]} to ${points[points.length - 1][0]}" class="chart">${bars}</svg>`;
}

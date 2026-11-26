// Nusantara Stats — the router.
//
// One job: read the hash, render the matching page, and keep the
// page controls working. The state lives here and nowhere else: the
// year range (all years, or the last five) and which indicator each
// switcher page is showing. Clicking a control updates the state and
// re-renders; the hash never changes for a control, only for a page.

import { dashboard, population, economy, health, education, connectivity, sources, missing } from './views.js';

const app = document.getElementById('app');

// Which indicator each switcher page shows. The defaults are the
// first series of each section; the switcher buttons change them.
const state = {
  range: 0,
  active: { population: 'population', economy: 'gdp' },
};

const ROUTES = {
  '': dashboard,
  '/population': population,
  '/economy': economy,
  '/health': health,
  '/education': education,
  '/connectivity': connectivity,
  '/sources': sources,
};

function currentRoute() {
  const match = location.hash.match(/^#(\/[^?]*)/);
  if (!match) return '';
  // `#/` is the overview, same as no hash at all.
  return match[1] === '/' ? '' : match[1];
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const page = ROUTES[route] || missing;
  document.title =
    route === '' ? 'Nusantara Stats — Indonesia in Numbers' : `${documentTitle(route)} | Nusantara Stats`;
  app.innerHTML = page(state);
  markNav(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function documentTitle(route) {
  const titles = {
    '/population': 'Population',
    '/economy': 'Economy',
    '/health': 'Health',
    '/education': 'Education',
    '/connectivity': 'Connectivity',
    '/sources': 'Sources and method',
  };
  return titles[route] || 'Indonesia in Numbers';
}

function markNav(route) {
  document.querySelectorAll('nav.main a').forEach((a) => {
    const href = a.getAttribute('href');
    const target = href === '#/' ? '' : href.slice(1);
    if (target === route) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
}

// Controls are plain buttons. One listener on the app root handles
// them all, so a control added by a later page still works.
app.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.range !== undefined) {
    state.range = Number(button.dataset.range);
    render();
    return;
  }
  if (button.dataset.switch) {
    const group = button.dataset.switch;
    if (group === '#/population') state.active.population = button.dataset.key;
    if (group === '#/economy') state.active.economy = button.dataset.key;
    render();
  }
});

window.addEventListener('hashchange', render);
render();

// ── SHARED HEADER & FOOTER ──
// Single source of truth for the nav/header and footer markup used on every page.
// Edit here instead of copy-pasting into each HTML file.

// Each section has its own colour (see the data-theme blocks in common.css).
const SITE_NAV_LINKS = [
  { href: 'food.html', label: 'Food', theme: 'food', color: '#ff6b57' },
  { href: 'community.html', label: 'Community', theme: 'community', color: '#8aa6f0' },
  { href: 'people.html', label: 'People', theme: 'people', color: '#f4a8d0' },
  { href: 'vegan-kit.html', label: 'Vegan Kit', theme: 'kit', color: '#4fd68f' },
  { href: 'vegan-map.html', label: 'Vegan Map', theme: 'map', color: '#6fd6e4' },
  { href: 'vegan-finder.html', label: 'Vegan Finder', theme: 'finder', color: '#ffe04d' },
  { href: 'hire-a-vegan.html', label: 'Hire a Vegan', theme: 'hire', color: '#a98ff2' },
];

// Flat section icons (48x48). .a = main shape (currentColor), .b = detail colour (--ic-b).
const SITE_ICONS = {
  food: '<path class="a" d="M5 24h38c0 10.5-8.5 18-19 18S5 34.5 5 24z"/><path class="a" d="M24 21C16 21 12 15 12 7c8 0 12 6 12 14z"/><path class="b" d="M25 21c0-8 4-14 12-14 0 8-4 14-12 14z"/>',
  community: '<circle class="b" cx="9.5" cy="19" r="5.5"/><path class="b" d="M0 38c0-6 4.4-10 9.5-10S19 32 19 38z"/><circle class="b" cx="38.5" cy="19" r="5.5"/><path class="b" d="M29 38c0-6 4.4-10 9.5-10S48 32 48 38z"/><circle class="a" cx="24" cy="15" r="7.5"/><path class="a" d="M10 42c0-9 6-15 14-15s14 6 14 15z"/>',
  people: '<circle class="a" cx="19" cy="21" r="8"/><path class="a" d="M3 45c0-10 7-17 16-17s16 7 16 17z"/><path class="b" d="M32 3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-3l-4 4v-4h-5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"/>',
  kit: '<path d="M16 18v-5a8 8 0 0 1 16 0v5" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path class="a" d="M8 18h32l3 25H5z"/><path class="b" d="M24 33c-5 0-8-3-8-8 5 0 8 3 8 8z"/><path class="b" d="M24 33c0-5 3-8 8-8 0 5-3 8-8 8z"/><rect class="b" x="23" y="31" width="2" height="8" rx="1"/>',
  map: '<path class="a" d="M3 11l14-5 14 5 14-5v31l-14 5-14-5-14 5z"/><path class="b" d="M24 12a7 7 0 0 1 7 7c0 5-7 13-7 13s-7-8-7-13a7 7 0 0 1 7-7z"/><circle class="a" cx="24" cy="19" r="2.6"/>',
  finder: '<circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="6"/><path d="M30.5 30.5L43 43" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path class="b" d="M13 27c0-8 5-13 14-13 0 8-5 13-14 13z"/>',
  hire: '<path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><rect class="a" x="4" y="14" width="40" height="28" rx="5"/><path class="b" d="M4 26h40v3H4z"/><rect class="a" x="19.5" y="22.5" width="9" height="9" rx="2.5"/><rect class="b" x="22" y="25" width="4" height="4" rx="1"/>',
};
function siteIcon(theme, size) {
  const body = SITE_ICONS[theme];
  if (!body) return '';
  const s = size ? ' width="' + size + '" height="' + size + '"' : '';
  return '<svg class="ico" viewBox="0 0 48 48"' + s + ' fill="currentColor" aria-hidden="true" focusable="false">' + body + '</svg>';
}

// Colour theme of the current page: the 7 sections have their own; venue pages belong to Food;
// home, About, Contribute and Privacy use the default (brand) theme.
(function applySiteTheme() {
  let file = location.pathname.split('/').pop() || 'index.html';
  if (file.indexOf('.') === -1) file += '.html';
  const hit = SITE_NAV_LINKS.find((l) => l.href === file);
  const brandPages = ['index.html', 'about.html', 'contribute.html', 'privacy.html', '404.html', 'groups.html'];
  const theme = hit ? hit.theme : (brandPages.indexOf(file) !== -1 ? 'brand' : 'food');
  document.documentElement.setAttribute('data-theme', theme);
})();

// Portuguese labels for the header and footer, applied when the visitor switches language (see applySiteChromeLang).
const SITE_NAV_PT = {
  'food.html': 'Comida', 'community.html': 'Comunidade', 'people.html': 'Pessoas',
  'vegan-kit.html': 'Kit Vegano', 'vegan-map.html': 'Mapa Vegano', 'vegan-finder.html': 'Buscador Vegano',
  'hire-a-vegan.html': 'Contrate Um Vegano', 'contribute.html': 'Contribua', 'about.html': 'Sobre',
};
const SITE_FOOTER_PT = {
  'food.html': 'Coma & Beba', 'community.html': 'Comunidade', 'people.html': 'Pessoas',
  'vegan-kit.html': 'Kit Vegano', 'vegan-map.html': 'Mapa Vegano', 'vegan-finder.html': 'Buscador Vegano',
  'hire-a-vegan.html': 'Contrate Um Vegano',
};

// Portuguese browser-tab titles, keyed by page file name (without .html). The English title is read from the page itself.
const SITE_TITLE_PT = {
  'index': 'Brisbane Vegan Guide — Restaurantes Veganos, Cafés e Comunidade',
  'food': 'Restaurantes e Cafés Veganos em Brisbane | Brisbane Vegan Guide',
  'community': 'Grupos da Comunidade Vegana em Brisbane | Brisbane Vegan Guide',
  'people': 'Vozes e Ativistas Veganos em Brisbane | Brisbane Vegan Guide',
  'vegan-kit': 'Kit Vegano: Veganismo Simplificado | Brisbane Vegan Guide',
  'vegan-map': 'Mapa Vegano de Brisbane | Brisbane Vegan Guide',
  'vegan-finder': 'Buscador Vegano: onde comer vegano em Brisbane | Brisbane Vegan Guide',
  'hire-a-vegan': 'Contrate Um Vegano em Brisbane | Brisbane Vegan Guide',
  'contribute': 'Contribua e Apoie | Brisbane Vegan Guide',
  'about': 'Sobre o Projeto | Brisbane Vegan Guide',
  'privacy': 'Política de Privacidade | Brisbane Vegan Guide',
  '404': 'Página não encontrada | Brisbane Vegan Guide',
  'archie-am-pm': 'Archie AM:PM — Bistrô-Café Plant-Based em Carseldine',
  'cardamom-pod': 'Cardamom Pod Brickworks — Café Vegano na Gold Coast',
  'nurcha': 'Nurcha — Café Vegano e Loja na Sunshine Coast | Brisbane Vegan Guide',
  'jr-vegan-thai': 'JR Vegan Thai — Tailandês Vegano em Nambour | Brisbane Vegan Guide',
  'kindest-cakery': 'Kindest Cakery — Padaria Vegana Sem Glúten, Sunshine Coast',
  'kindest-kitchen': 'Kindest Kitchen — Refeições Veganas Congeladas, Sunshine Coast',
  'rosebed-and-finch': 'Rosebed & Finch — Café Vegano Cru e Sem Glúten em Eudlo',
  'tian-ran': 'Tian Ran — Restaurante Vegano Chinês em Mermaid Beach',
  'jing-si-books-and-cafe': 'Jing Si Books & Cafe — Café Vegano e Livraria em Salisbury',
  'charlies-raw-squeeze': "Charlie's Raw Squeeze — Suco Bar Vegano | Brisbane Vegan Guide",
  'dickis': "Dicki's — Café Vegano em New Farm | Brisbane Vegan Guide",
  'doko-demo-v': 'Doko Demo V — Restaurante Asiático Vegano na Gold Coast',
  'el-planta': 'El Planta — Restaurante Mexicano em South Brisbane',
  'grassfed': 'GrassFed — Trailer de Hambúrguer Vegano | Brisbane Vegan Guide',
  'greenhouse-canteen': 'Greenhouse Canteen — Restaurante e Bar na Gold Coast',
  'izakaya-midori': 'Izakaya Midori — Restaurante Japonês Vegano na Gold Coast',
  'loving-hut': 'Loving Hut — Fusão Vegana, Mount Gravatt | Brisbane Vegan Guide',
  'made-with-love-bakery': 'Made With Love Bakery — Padaria Vegana na Gold Coast',
  'neon-ramen': 'Neon Ramen — Ramen Bar Vegano em Everton Park',
  'piante-pizza':'Piante Pizza — Pizza Vegana Itinerante | Brisbane Vegan Guide',
  'pippas-pantry': "Pippa's Pantry — Loja de Bolos Veganos em Camp Hill",
  'the-green-edge': 'The Green Edge — Bistrô · Café · Deli em Windsor',
  'plant-baked': 'Plant Baked — Sobremesas Veganas Sem Glúten por Atacado',
  'sweet-nectar': 'Sweet Nectar — Sobremesas Veganas Integrais por Atacado',
  'u-tong': 'U-Tong — Tailandês Vegano em Clayfield | Brisbane Vegan Guide',
  'vega-cafe': 'Vega Cafe — Café Vegano · Cozinha Tailandesa em Spring Hill',
  'vegan-restaurant': 'Vegan Restaurant — Chinês Vegano em West End',
  'veganyumm': 'Veganyumm — Padaria Vegana em Everton Park | Brisbane Vegan Guide',
  'vegerama': 'Vege Rama — Buffet Vegetariano na Adelaide Street, CBD',
  'yavanna': 'Yavanna (Encerrado) — Restaurante e Bar Plant-Based em Paddington',
  'you-came-again': 'You Came Again (Encerrado) — Bar de Tapas Vegano em West End',
};

const SITE_INSTAGRAM_SVG ='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>';

// Same pages as the hero index on the home page, same numbering/labels.
const SITE_FOOTER_NAV = [
  { href: 'food.html', label: 'Eat & Drink' },
  { href: 'community.html', label: 'Community' },
  { href: 'people.html', label: 'People' },
  { href: 'vegan-kit.html', label: 'Vegan Kit' },
  { href: 'vegan-map.html', label: 'Vegan Map' },
  { href: 'vegan-finder.html', label: 'Vegan Finder' },
  { href: 'hire-a-vegan.html', label: 'Hire a Vegan' },
];

// Public (no auth needed) CounterAPI "up" endpoint — safe to call directly from the browser.
const SITE_VISIT_COUNTER_URL = 'https://api.counterapi.dev/v2/jvlioczars-team-5564/first-counter-5564/up';

function renderSiteHeader(activeHref) {
  const aboutActive = activeHref === 'about.html' ? ' class="active"' : '';
  const contributeActive = activeHref === 'contribute.html' ? ' class="active"' : '';
  const here = (location.pathname.split('/').pop() || 'index.html');
  const current = activeHref || (here.indexOf('.') === -1 ? here + '.html' : here);
  const tab = (l) => `<a href="${l.href}" class="nav-tab${l.href === current ? ' active' : ''}" data-nav="${l.href}" style="--c:${l.color}"${l.href === current ? ' aria-current="page"' : ''}>${siteIcon(l.theme)}<span class="nav-tab-label">${l.label}</span></a>`;
  const mobileTab = (l) => `<a href="${l.href}" class="mm-tab${l.href === current ? ' active' : ''}" data-nav="${l.href}" style="--c:${l.color}">${siteIcon(l.theme)}<span class="nav-tab-label">${l.label}</span></a>`;
  const tabs = SITE_NAV_LINKS.map(tab).join('\n      ');
  const mobileLinks = SITE_NAV_LINKS.map(mobileTab).join('\n    ');
  const searchBox = (id) => `<div class="nav-search" role="search">
        <svg class="nav-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
        <input class="nav-search-input" id="${id}" type="search" autocomplete="off" spellcheck="false" placeholder="Search venues, people, answers…" aria-label="Search the site" aria-controls="${id}Panel" aria-expanded="false">
        <span class="nav-search-key" aria-hidden="true">/</span>
        <div class="search-panel" id="${id}Panel" role="listbox"></div>
      </div>`;

  // The logo always loads as the full name and then closes up into BVG (a short animation on every page).
  const logoInner = `<span class="logo-word">B</span><span class="logo-collapse">risbane</span><span class="logo-space"> </span><span class="logo-word">V</span><span class="logo-collapse">egan</span><span class="logo-space"> </span><span class="logo-word">G</span><span class="logo-collapse">uide</span>`;
  setTimeout(() => {
    document.querySelectorAll('.logo-collapse').forEach((el) => el.classList.add('collapsed'));
    document.querySelectorAll('.logo-space').forEach((el) => el.classList.add('collapsed'));
  }, 1800);

  return `<a href="#main-content" class="skip-link" id="skipLink">Skip to content</a>
  <header class="nav" id="navbar">
    <div class="nav-top">
      <a href="/" class="nav-logo" aria-label="Brisbane Vegan Guide, home">
        <img class="logo-pin" src="icon-bvg.svg" width="20" height="28" alt="">
        ${logoInner}
      </a>
      ${searchBox('siteSearch')}
      <div class="nav-right">
        <div class="nav-meta">
          <a href="contribute.html" data-nav="contribute.html"${contributeActive}>Contribute</a>
          <a href="about.html" data-nav="about.html"${aboutActive}>About</a>
          <a href="https://instagram.com/brisbaneveg" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram" style="display:inline-flex;align-items:center;">${SITE_INSTAGRAM_SVG}</a>
        </div>
        <button class="lang-btn" id="langBtn" onclick="toggleLang()" aria-label="Switch language (EN/PT)">PT</button>
        <button class="hamburger" id="hamburger" onclick="toggleMenu()" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
      </div>
    </div>
    <nav class="nav-tabs" aria-label="Sections">
      ${tabs}
    </nav>
  </header>
  <div class="nav-overlay" id="navOverlay" onclick="toggleMenu()"></div>
  <div class="mobile-menu" id="mobileMenu">
    ${searchBox('siteSearchMobile')}
    ${mobileLinks}
    <div class="mobile-menu-sep"></div>
    <a href="contribute.html" data-nav="contribute.html"${contributeActive}>Contribute</a>
    <a href="about.html" data-nav="about.html"${aboutActive}>About</a>
    <a href="https://instagram.com/brisbaneveg" target="_blank" rel="noopener">${SITE_INSTAGRAM_SVG} Instagram</a>
  </div>`;
}

function renderSiteFooter() {
  setTimeout(initSiteVisitCounter, 0);
  const itemOf = (href) => SITE_NAV_LINKS.find((n) => n.href === href) || {};
  const colorOf = (href) => itemOf(href).color || '#f4f9e3';
  const navLinks = SITE_FOOTER_NAV.map((l, i) =>
    `<a href="${l.href}" data-foot="${l.href}" style="--c:${colorOf(l.href)}">${siteIcon(itemOf(l.href).theme)}<span class="footer-nav-label">${l.label}</span></a>`
  ).join('\n      ');

  return `<footer class="footer">
    <div class="footer-nav">
      ${navLinks}
    </div>
    <div class="footer-animals">
      <span>🐄</span><span>🐖</span><span>🐔</span><span>🐑</span><span>🐇</span><span>🐟</span><span>🐝</span><span>🦐</span>
    </div>
    <div class="footer-tagline" data-i18n="footer.tagline">A better world for the animals.</div>
    <div class="footer-credit">
      <span>© 2026 Brisbane Vegan Guide</span>
      <span class="sep">|</span>
      <a href="privacy.html" data-i18n="footer.privacy">Privacy Policy</a>
      <span class="sep">|</span>
      <span id="footerVisits" style="display:none;">🐾 <span id="siteVisitCount">···</span> <span id="footerVisitsLabel">visits</span></span>
      <span class="sep" id="footerVisitsSep" style="display:none;">|</span>
      <span><span data-i18n="footer.created">Created by</span> <a href="https://www.instagram.com/sencientista" target="_blank" rel="noopener">Julio Cesar Prava</a></span>
    </div>
  </footer>`;
}

function initSiteVisitCounter() {
  const wrap = document.getElementById('footerVisits');
  const sep = document.getElementById('footerVisitsSep');
  const countEl = document.getElementById('siteVisitCount');
  if (!wrap || !countEl) return;

  fetch(SITE_VISIT_COUNTER_URL)
    .then((res) => res.json())
    .then((json) => {
      const count = json && json.data && json.data.up_count;
      if (typeof count !== 'number') throw new Error('Unexpected response');
      countEl.dataset.count = count;
      countEl.textContent = count.toLocaleString(document.documentElement.lang === 'pt' ? 'pt-BR' : 'en-US');
      wrap.style.display = '';
      sep.style.display = '';
    })
    .catch(() => {
      wrap.style.display = 'none';
      sep.style.display = 'none';
    });
}

function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('navOverlay').classList.toggle('open');
  const menuOpen = document.getElementById('mobileMenu').classList.contains('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
  document.body.style.overflow = menuOpen ? 'hidden' : '';
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('#mobileMenu a');
  if (link && window.innerWidth <= 768) toggleMenu();
});

window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── BACK TO TOP ──
function initBackToTop() {
  if (document.getElementById('backToTop')) return;
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M8 12.5V3.5M3.5 8L8 3.5 12.5 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}
document.addEventListener('DOMContentLoaded', initBackToTop);

// ── SHARE BUTTON ──
// Uses the native share sheet where available (mobile browsers, some desktop ones);
// otherwise copies the page link to the clipboard and shows a small confirmation toast.
function initShareButton() {
  if (document.getElementById('shareBtn')) return;
  const btn = document.createElement('button');
  btn.id = 'shareBtn';
  btn.className = 'share-fab';
  btn.setAttribute('aria-label', 'Share this page');
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="10.6" x2="15.4" y2="6.4"/><line x1="8.6" y1="13.4" x2="15.4" y2="17.6"/></svg>';
  btn.addEventListener('click', shareCurrentPage);
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

function shareCurrentPage() {
  const pt = document.documentElement.lang === 'pt';
  const url = location.href;
  if (navigator.share) {
    navigator.share({ title: document.title, url }).catch(() => { /* user cancelled the share sheet — nothing to do */ });
    return;
  }
  const onCopied = () => showShareToast(pt ? 'Link copiado!' : 'Link copied!');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(onCopied).catch(() => fallbackCopyLink(url, onCopied));
  } else {
    fallbackCopyLink(url, onCopied);
  }
}

function fallbackCopyLink(url, onDone) {
  try {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    onDone();
  } catch (e) { /* clipboard unavailable — fail silently rather than throw */ }
}

function showShareToast(message) {
  let toast = document.getElementById('shareToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'shareToast';
    toast.className = 'share-toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
}
document.addEventListener('DOMContentLoaded', initShareButton);

// Translate the shared header and footer (each page only translates its own content).
function applySiteChromeLang(lang) {
  const pt = lang === 'pt';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const href = a.dataset.nav;
    const el = a.querySelector('.nav-tab-label') || a;
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = pt ? SITE_NAV_PT[href] : el.dataset.en;
  });
  document.querySelectorAll('[data-foot]').forEach((a) => {
    const label = a.querySelector('.footer-nav-label');
    if (!label) return;
    if (!label.dataset.en) label.dataset.en = label.textContent;
    label.textContent = pt ? SITE_FOOTER_PT[a.dataset.foot] : label.dataset.en;
  });
  // Browser-tab title (the page's own English <title> is restored when switching back)
  const pageKey = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  if (!window._siteEnTitle) window._siteEnTitle = document.title;
  if (SITE_TITLE_PT[pageKey]) document.title = pt ? SITE_TITLE_PT[pageKey] : window._siteEnTitle;
  const visitsLabel = document.getElementById('footerVisitsLabel');
  if (visitsLabel) visitsLabel.textContent = pt ? 'visitas' : 'visits';
  const visitCount = document.getElementById('siteVisitCount');
  if (visitCount && visitCount.dataset.count) visitCount.textContent = Number(visitCount.dataset.count).toLocaleString(pt ? 'pt-BR' : 'en-US');
  const fieldLabels = { contentFilter: ['Filter by content', 'Filtrar por conteúdo'], categoryFilter: ['Filter by category', 'Filtrar por categoria'] };
  Object.keys(fieldLabels).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-label', fieldLabels[id][pt ? 1 : 0]);
  });
  const skip = document.getElementById('skipLink');
  if (skip) skip.textContent = pt ? 'Pular para o conteúdo' : 'Skip to content';
  document.querySelectorAll('.nav-search-input').forEach((inp) => {
    inp.placeholder = pt ? 'Buscar locais, pessoas, respostas…' : 'Search venues, people, answers…';
    inp.setAttribute('aria-label', pt ? 'Buscar no site' : 'Search the site');
    if (inp.value) inp.dispatchEvent(new Event('input'));
  });
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.setAttribute('aria-label', pt ? 'Mudar idioma (EN/PT)' : 'Switch language (EN/PT)');
  const backToTop = document.getElementById('backToTop');
  if (backToTop) backToTop.setAttribute('aria-label', pt ? 'Voltar ao topo' : 'Back to top');
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) shareBtn.setAttribute('aria-label', pt ? 'Compartilhar esta página' : 'Share this page');
}

// Keep <html lang> in sync with the EN/PT toggle (screen readers, translation tools, language signal),
// translate the shared header/footer at the same time, and remember the choice across pages.
const SITE_LANG_STORAGE_KEY = 'bvgLang';
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('langBtn');
  if (!btn) return;
  applySiteChromeLang('en');
  new MutationObserver(() => {
    const lang = btn.textContent.trim() === 'EN' ? 'pt' : 'en';
    document.documentElement.lang = lang;
    applySiteChromeLang(lang);
    try { localStorage.setItem(SITE_LANG_STORAGE_KEY, lang); } catch (e) { /* private mode / storage disabled — just don't persist */ }
  }).observe(btn, { childList: true, characterData: true, subtree: true });
  // Restore the visitor's last language choice (each page defaults to English otherwise)
  try {
    if (localStorage.getItem(SITE_LANG_STORAGE_KEY) === 'pt' && typeof window.toggleLang === 'function') {
      window.toggleLang();
    }
  } catch (e) { /* private mode / storage disabled — page just stays in English */ }
});

// ── RATING CONFIDENCE TOOLTIP ──
// Any element with data-conf-votes="<total reviews>" shows the rating's Review Confidence on hover/focus/tap.
// Same curve as the Final Rating formula: 0.99 * (1 - ((5000 - n) / 5000)^4), capped at 99% from 5,000 reviews.
function bvgConfidence(n) {
  n = Number(n) || 0;
  if (n <= 0) return 0;
  if (n >= 5000) return 99;
  return 99 * (1 - Math.pow((5000 - n) / 5000, 4));
}
(function () {
  let tip = null, current = null;
  function build(el) {
    const pt = document.documentElement.lang === 'pt';
    const n = Number(el.getAttribute('data-conf-votes')) || 0;
    const pct = bvgConfidence(n).toFixed(2);
    const num = n.toLocaleString(pt ? 'pt-BR' : 'en-AU');
    if (pt) return '<strong>Confiança da nota: ' + pct.replace('.', ',') + '%</strong><span>Com base em ' + num + (n === 1 ? ' avaliação' : ' avaliações') + '. Quanto mais avaliações, mais confiável a nota.</span>';
    return '<strong>Rating confidence: ' + pct + '%</strong><span>Based on ' + num + (n === 1 ? ' review' : ' reviews') + '. The more reviews, the more reliable the score.</span>';
  }
  function show(el) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'conf-tip-bubble'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); }
    current = el;
    tip.innerHTML = build(el);
    tip.classList.add('visible');
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(8, Math.min(left, document.documentElement.clientWidth - w - 8));
    let top = r.top - h - 10;
    if (top < 8) top = r.bottom + 10;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function hide() { if (tip) tip.classList.remove('visible'); current = null; }
  function target(e) { return e.target && e.target.closest ? e.target.closest('[data-conf-votes]') : null; }
  document.addEventListener('mouseover', e => { const el = target(e); if (el && el !== current) show(el); });
  document.addEventListener('mouseout', e => { const el = target(e); if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) hide(); });
  document.addEventListener('focusin', e => { const el = target(e); if (el) show(el); });
  document.addEventListener('focusout', e => { if (target(e)) hide(); });
  document.addEventListener('click', e => { const el = target(e); if (el) { if (current === el && tip && tip.classList.contains('visible') && e.detail === 0) hide(); else show(el); } else hide(); });
  window.addEventListener('scroll', hide, { passive: true });
})();

// ── SITE SEARCH ──
// Searches search-index.json (built from the site's own data by tools/build-search-index.js).
// Every entry: { t: type, n: name, e: English text, p: Portuguese text, u: url, k: extra keywords }.
const SITE_SEARCH_TYPES = {
  food:      { en: 'Eat & Drink',  pt: 'Comida',        color: '#ff5e4a' },
  finder:    { en: 'Vegan Finder', pt: 'Buscador',      color: '#ffe04d' },
  people:    { en: 'People',       pt: 'Pessoas',       color: '#f2a7d1' },
  community: { en: 'Community',    pt: 'Comunidade',    color: '#86a3ec' },
  hire:      { en: 'Hire a Vegan', pt: 'Contrate',      color: '#a68bf2' },
  kit:       { en: 'Vegan Kit',    pt: 'Kit Vegano',    color: '#3fd888' },
  map:       { en: 'Vegan Map',    pt: 'Mapa',          color: '#6fd8e6' },
  page:      { en: 'Page',         pt: 'Página',        color: '#f4efe6' },
};
(function () {
  let index = null, loading = null;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function load() {
    if (index) return Promise.resolve(index);
    if (!loading) {
      loading = fetch('search-index.json')
        .then((r) => r.json())
        .then((rows) => { index = rows.map((r) => Object.assign({}, r, { _n: norm(r.n), _b: norm([r.e, r.p, r.k].join(' ')) })); return index; })
        .catch(() => { index = []; return index; });
    }
    return loading;
  }
  function search(q) {
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    const scored = [];
    index.forEach((row) => {
      let score = 0;
      for (const tk of tokens) {
        if (row._n.startsWith(tk)) score += 100;
        else if (row._n.indexOf(' ' + tk) !== -1) score += 80;
        else if (row._n.indexOf(tk) !== -1) score += 60;
        else if (row._b.indexOf(tk) !== -1) score += 15;
        else return;                                  // every word must match somewhere
      }
      if (row.t === 'food') score += 8;
      if (row.t === 'food' && row.u.indexOf('?find=') === -1) score += 30;   // venues with their own page first
      scored.push({ row, score });
    });
    return scored.sort((a, b) => b.score - a.score || a.row.n.localeCompare(b.row.n)).slice(0, 8).map((s) => s.row);
  }
  function highlight(text, q) {
    const out = esc(text);
    const tokens = norm(q).split(/\s+/).filter((t) => t.length > 1);
    if (!tokens.length) return out;
    const plain = norm(text);
    // mark the first occurrence of each token (works on the plain text, accents ignored)
    let marks = [];
    tokens.forEach((tk) => { const i = plain.indexOf(tk); if (i !== -1) marks.push([i, i + tk.length]); });
    if (!marks.length) return out;
    marks.sort((a, b) => a[0] - b[0]);
    let res = '', pos = 0;
    marks.forEach(([s, e]) => { if (s < pos) return; res += esc(text.slice(pos, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>'; pos = e; });
    return res + esc(text.slice(pos));
  }
  function snippet(text, q, max) {
    text = String(text || '');
    if (text.length <= max) return text;
    const i = norm(text).indexOf((norm(q).split(/\s+/)[0]) || '');
    const start = Math.max(0, i > 40 ? i - 40 : 0);
    return (start ? '…' : '') + text.slice(start, start + max).trim() + '…';
  }
  function bind(input) {
    const panel = document.getElementById(input.id + 'Panel');
    let hits = [], active = -1;
    const lang = () => (document.documentElement.lang === 'pt' ? 'pt' : 'en');
    const close = () => { panel.classList.remove('open'); input.setAttribute('aria-expanded', 'false'); active = -1; };
    const setActive = (i) => {
      const els = panel.querySelectorAll('.search-hit');
      els.forEach((el, n) => el.classList.toggle('active', n === i));
      active = i;
      if (els[i]) els[i].scrollIntoView({ block: 'nearest' });
    };
    function render() {
      const q = input.value.trim();
      if (!q) { close(); return; }
      const l = lang();
      hits = search(q);
      if (!hits.length) {
        panel.innerHTML = '<div class="search-empty">' + (l === 'pt' ? 'Nada encontrado para “' : 'Nothing found for “') + esc(q) + '”.</div>';
      } else {
        panel.innerHTML = hits.map((h) => {
          const ty = SITE_SEARCH_TYPES[h.t] || SITE_SEARCH_TYPES.page;
          const txt = snippet(l === 'pt' ? (h.p || h.e) : (h.e || h.p), q, 130);
          return '<a class="search-hit" role="option" href="' + esc(h.u) + '"><span class="search-hit-type" style="--c:' + ty.color + '">' + ty[l] + '</span>' +
                 '<span class="search-hit-name">' + highlight((l === 'pt' && h.np) ? h.np : h.n, q) + '</span>' +
                 '<span class="search-hit-sub">' + highlight(txt, q) + '</span></a>';
        }).join('');
      }
      panel.classList.add('open');
      input.setAttribute('aria-expanded', 'true');
      active = -1;
    }
    input.addEventListener('focus', () => { load().then(() => { if (input.value.trim()) render(); }); });
    input.addEventListener('input', () => { load().then(render); });
    input.addEventListener('keydown', (e) => {
      const n = panel.querySelectorAll('.search-hit').length;
      if (e.key === 'ArrowDown' && n) { e.preventDefault(); setActive((active + 1) % n); }
      else if (e.key === 'ArrowUp' && n) { e.preventDefault(); setActive((active - 1 + n) % n); }
      else if (e.key === 'Enter') { const el = panel.querySelectorAll('.search-hit')[Math.max(active, 0)]; if (el) { e.preventDefault(); location.href = el.getAttribute('href'); } }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-search')) close(); });
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-search-input').forEach(bind);
    // "/" focuses the search box (as long as the visitor isn't already typing somewhere)
    document.addEventListener('keydown', (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const box = document.getElementById('siteSearch');
      if (box && box.offsetParent !== null) { e.preventDefault(); box.focus(); }
    });
  });
})();

// Arriving from a search result on food.html (?find=Name): scroll to that card and flash it.
document.addEventListener('DOMContentLoaded', () => {
  const find = new URLSearchParams(location.search).get('find');
  if (!find) return;
  setTimeout(() => {
    const el = [...document.querySelectorAll('.card-name, .limited-name')].find((n) => n.textContent.trim().toLowerCase() === find.trim().toLowerCase());
    const card = el && (el.closest('.card, .limited-card') || el.parentElement);
    if (!card) return;
    card.scrollIntoView({ block: 'center' });
    card.classList.add('search-flash');
    setTimeout(() => card.classList.remove('search-flash'), 2600);
  }, 250);
});


// Icons outside the header/footer: the icon tile at the top of each section page, and the tiles / cards on the home page.
document.addEventListener('DOMContentLoaded', () => {
  const themeOfHref = (href) => {
    const f = (href || '').split('#')[0].split('?')[0].split('/').pop();
    const hit = SITE_NAV_LINKS.find((l) => l.href === f);
    return hit ? hit.theme : '';
  };
  const header = document.querySelector('.page-header');
  const pageTheme = document.documentElement.getAttribute('data-theme');
  if (header && SITE_ICONS[pageTheme] && !header.querySelector('.page-icon')) {
    const tile = document.createElement('div');
    tile.className = 'page-icon';
    tile.innerHTML = siteIcon(pageTheme);
    header.insertBefore(tile, header.firstChild);
  }
  document.querySelectorAll('.hero-index a, .explore-card[href]').forEach((a) => {
    const th = themeOfHref(a.getAttribute('href'));
    if (!th || a.querySelector('.tile-ico')) return;
    const span = document.createElement('span');
    span.className = 'tile-ico';
    span.innerHTML = siteIcon(th);
    a.insertBefore(span, a.firstChild);
  });
});

// Venue pages: ratings, votes, tags and badge from bvg_data.json, in the page language (SITE_LANG, see partials.js).
// Each page declares, before loading this file:  VENUE_SLUG (its record in bvg_data.json)  and  i18n = { pt: {...} }, the
// Portuguese of its own texts. The texts every venue page shares are below; bvg-tools/build-pt.js reads them too.
const VENUE_TEXT = {
  en: {
    "wwww.title": "6W",
    "wwww.where": "Where",
    "wwww.web": "Web",
    "wwww.when": "When",
    "wwww.why": "Why",
    "wwww.what": "What to order",
    "wwww.words": "Words from the owner",
    "wwww.words.value": "\"The owner of this venue will leave a personal message here soon — stay tuned!\"",
    "opinion.title": "Public Opinion",
    "opinion.empty": "No public reviews yet",
    "opinion.linkonly": "link only",
    "update.last": "Last update:",
    "update.next": "Next update:",
    "final.label": "Final Rating",
    "meth.toggle": "How is the Final Rating calculated?",
    "meth.note": "⚡ Before you panic: a lower score does not mean a bad place to eat! Newer spots or those with fewer reviews get their score pulled towards 3.5 — our \"we're not sure yet\" zone, not a judgment. Think of it as the rating being cautious, not critical. As more people review, the score relaxes and reflects reality. And no venue is shown below 8.0/10, so if you see an 8.0, go for it — your taste buds won't regret it.",
    "meth.prior": "A \"safety net\" average — it pulls each platform's rating towards 3.5/5 when there are few reviews, and releases the pull as the review count grows. This keeps new entries with only a handful of reviews from sitting at artificially perfect scores.",
    "meth.wilson": "A \"confidence floor\" for the rating — it factors in statistical uncertainty and returns a safe minimum score, calculated directly from the observed rating so the Prior is never counted twice. With few reviews it drops more; with many reviews it nearly matches the raw average.",
    "meth.ratio": "Each platform's score is <strong>30% Prior</strong> + <strong>70% Wilson</strong>. The platforms are then averaged using their Review Confidence as weights, and converted to a 0–10 scale with a published minimum of <strong>8.0/10</strong>. That 0–10 result is the score you see; a more precise version of it works behind the scenes to rank venues.",
    "meth.conf": "How much each platform counts. Confidence rises quickly at low review volumes and levels off at 99% from 5,000 reviews (7.7% at 100 reviews, 58.4% at 1,000, 86.2% at 2,000): more reviews mean more credibility, but with diminishing returns. Hover over the rating to see the confidence for this venue's total number of reviews.",
    "meth.more": "Read the full explanation →",
    "video.play": "Watch the video",
    "video.note": "The video is on Instagram and only loads after you click. Instagram may then set its own cookies.",
    "video.open": "Open on Instagram",
    "video.title": "Instagram video from this venue",
    "sug.title": "Suggestions",
    "sug.desc": "You might also like:",
    "sug.more": "View venue",
    "sug.back.title": "Back to the Eat & Drink page",
    "sug.back.desc": "and see other vegan and vegan-friendly places",
    "sug.back.btn": "See all places",
  },
  pt: {
    "wwww.title": "6W",
    "wwww.where": "Onde",
    "wwww.web": "Web",
    "wwww.when": "Quando",
    "wwww.why": "Por quê",
    "wwww.what": "O que pedir",
    "wwww.words": "Palavras do(a) dono(a)",
    "wwww.words.value": "\"O(a) dono(a) deste local irá deixar um recado pessoal aqui em breve — fique de olho!\"",
    "opinion.title": "Opinião Pública",
    "opinion.empty": "Ainda sem avaliações públicas",
    "opinion.linkonly": "somente link",
    "update.last": "Última atualização:",
    "update.next": "Próxima atualização:",
    "final.label": "Nota Final",
    "meth.toggle": "Como a Nota Final é calculada?",
    "meth.note": "⚡ Calma, não surta: uma nota mais baixa não significa que o lugar seja ruim! Lugares mais novos ou com poucas avaliações têm a nota puxada para 3,5 — a nossa zona de \"ainda não temos certeza\", não um julgamento. Pense na nota sendo cautelosa, não crítica. Conforme mais pessoas avaliam, a nota relaxa e reflete a realidade. E nenhum local aparece com menos de 8,0/10, então se você vir um 8,0, pode ir tranquilo — suas papilas gustativas não vão se arrepender.",
    "meth.prior": "Uma média \"com rede de segurança\" — puxa a nota de cada plataforma para perto de 3,5/5 quando há poucas avaliações, e solta esse puxão conforme o número de avaliações cresce. Isso impede que locais novos com poucas avaliações fiquem com notas artificialmente perfeitas.",
    "meth.wilson": "Um \"piso de confiança\" da nota — considera a incerteza estatística e dá uma nota mínima segura, calculada direto da nota observada, para que o Prior nunca seja contado duas vezes. Com poucas avaliações, cai mais; com muitas, quase encosta na média real.",
    "meth.ratio": "A pontuação de cada plataforma é <strong>30% Prior</strong> + <strong>70% Wilson</strong>. Depois as plataformas são combinadas usando a Confiança das avaliações como peso, e convertidas para a escala de 0 a 10 com mínimo publicado de <strong>8,0/10</strong>. Esse resultado de 0 a 10 é a nota que você vê; uma versão mais precisa dela trabalha nos bastidores para ordenar os locais.",
    "meth.conf": "Quanto cada plataforma pesa. A confiança sobe rápido com poucas avaliações e estabiliza em 99% a partir de 5.000 avaliações (7,7% com 100 avaliações, 58,4% com 1.000, 86,2% com 2.000): mais avaliações significam mais credibilidade, mas com retornos decrescentes. Passe o mouse sobre a nota para ver a confiança para o total de avaliações deste local.",
    "meth.more": "Leia a explicação completa →",
    "video.play": "Ver o vídeo",
    "video.note": "O vídeo está no Instagram e só carrega depois do clique. A partir daí, o Instagram pode gravar os próprios cookies.",
    "video.open": "Abrir no Instagram",
    "video.title": "Vídeo do Instagram deste local",
    "sug.title": "Sugestões",
    "sug.desc": "Você também pode gostar de:",
    "sug.more": "Ver local",
    "sug.back.title": "Volte para a página Coma & Beba",
    "sug.back.desc": "e veja outros locais veganos e vegan-friendly",
    "sug.back.btn": "Ver todos os locais",
  },
};
const venueText = (key) => (SITE_LANG === 'pt' && i18n.pt[key]) || VENUE_TEXT[SITE_LANG][key];

// ── ICONS (48x48, drawn like the section icons in partials.js: .a = main shape, .b = detail) ──
// The 6W cards: "where" is the pin of the site icon (icon-bvg.svg); the balloon of "words" is the one inside the People icon, enlarged.
const VENUE_ICONS = {
  where: '<g transform="translate(8.3 2.2) scale(0.44)"><path fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M35.58,95.98c-10.67-11.66-19.5-23.61-26.55-37.12-3.98-7.64-6.62-15.12-6.85-23.99C3.15,17.63,16.89,3.23,34.48,2.68c18.06-.56,33.01,13.65,34.34,31.34.08,8.4-2.18,15.61-5.83,22.91-7.03,14.22-16.25,26.61-27.42,39.05Z"/></g>',
  web: '<rect class="a" x="4" y="6" width="40" height="28" rx="4"/><rect class="b" x="9" y="11" width="30" height="18" rx="1.5"/><path class="a" d="M20 34h8l1.5 6h-11z"/><rect class="a" x="12" y="39.5" width="24" height="3.5" rx="1.75"/>',
  why: '<rect class="a" x="3" y="21" width="8" height="21" rx="2.5"/><path class="a" d="M17 22L23.5 8.5C24.6 6 30 6.6 30 11.5V19h9.5a4.5 4.5 0 0 1 4.4 5.4l-2.6 14.1a5 5 0 0 1-4.9 4H17z"/>',
  what: '<path d="M8.5 5v11M15 5v11M21.5 5v11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path class="a" d="M8 16h14a7 7 0 0 1-14 0z"/><rect class="a" x="13" y="22" width="4" height="21" rx="2"/><path class="a" d="M31 5c6.5 2 9.5 9 9.5 17v4H31z"/><rect class="a" x="31" y="28" width="5" height="15" rx="2.5"/>',
  when: '<path d="M15 4v9M33 4v9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><rect class="a" x="5" y="9" width="38" height="34" rx="5"/><rect class="b" x="10" y="20" width="28" height="18" rx="1.5"/><rect x="13.5" y="23.5" width="5.5" height="4.5" rx="1"/><rect x="21.25" y="23.5" width="5.5" height="4.5" rx="1"/><rect x="29" y="23.5" width="5.5" height="4.5" rx="1"/><rect x="13.5" y="30.5" width="5.5" height="4.5" rx="1"/><rect x="21.25" y="30.5" width="5.5" height="4.5" rx="1"/>',
  words: '<path fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" transform="translate(-49 -1) scale(2)" d="M32 3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-3l-4 4v-4h-5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"/><circle class="b" cx="18" cy="20" r="2.6"/><circle class="b" cx="27" cy="20" r="2.6"/><circle class="b" cx="36" cy="20" r="2.6"/>',
};
// Review platforms of the Public Opinion list (own drawings that hint at each platform; "other" is for a platform not listed here).
const PLATFORM_ICONS = {
  google: '<path d="M36.6 13.4A16.5 16.5 0 1 0 40.5 24H26" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>',
  facebook: '<path class="a" transform="translate(1 0) scale(2)" d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V7a1 1 0 0 1 1-1h3z"/>',
  happycow: '<path class="a" d="M16 12c-3-1.5-4.6-3.6-4.3-6.6q.1-1 1.1-.9c3 .4 6 2.6 7.2 6.5zM32 12c3-1.5 4.6-3.6 4.3-6.6q-.1-1-1.1-.9c-3 .4-6 2.6-7.2 6.5z"/><path class="a" d="M10 17L2.95 15.43q-1.95-.43-1.95 1.57c0 4 3 8 9 8zM38 17l7.05-1.57q1.95-.43 1.95 1.57c0 4-3 8-9 8z"/><path class="a" fill-rule="evenodd" d="M15 11h18a6 6 0 0 1 6 6v14a13 13 0 0 1-13 13h-4A13 13 0 0 1 9 31V17a6 6 0 0 1 6-6zM19 28h10a6 6 0 0 1 0 12h-10a6 6 0 0 1 0-12zM16 21a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM28 21a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z"/><circle cx="20" cy="34" r="2"/><circle cx="28" cy="34" r="2"/>',
  uber_eats: '<path d="M17 16v-4a7 7 0 0 1 14 0v4" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path class="a" d="M8.35 19.48Q8 16 11.5 16L36.5 16Q40 16 39.65 19.48L37.71 38.53Q37.2 43.5 32.2 43.5L15.8 43.5Q10.8 43.5 10.29 38.53z"/>',
  doordash: '<path class="a" d="M32.4813,35.0374l-6.9545.0158-7.8326-8.3746,15.0819-.0769a2.659,2.659,0,0,0,2.6456-2.659h0a2.6591,2.6591,0,0,0-2.671-2.659l-19.51.0874L4.5,12.9468l27.9576.0033A11.0436,11.0436,0,0,1,43.5,23.9938h0A11.0436,11.0436,0,0,1,32.4813,35.0374Z"/>',
  tripadvisor: '<path class="a" d="M3 14c8-6 34-6 42 0l-8 3H11z"/><path class="a" fill-rule="evenodd" d="M2.5 27a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM8 27a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z"/><path class="a" fill-rule="evenodd" d="M23.5 27a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM29 27a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z"/><circle cx="13.5" cy="27" r="2.2"/><circle cx="34.5" cy="27" r="2.2"/>',
  yelp: '<path d="M23 21V7M29 24l12-5M28.5 31l8 9M19 31.5l-7 10M17.5 25L6 21" fill="none" stroke="currentColor" stroke-width="8.5" stroke-linecap="round"/>',
  opentable: '<circle class="a" cx="7" cy="24" r="4"/><path class="a" fill-rule="evenodd" d="M15 24a15 15 0 1 0 30 0a15 15 0 1 0 -30 0zM24.5 24a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z"/>',
  wanderlog: '<circle class="a" cx="24" cy="24" r="20"/><path class="b" d="M33 15l-5 13-13 5 5-13z"/><circle cx="24" cy="24" r="2.6"/>',
  other: '<rect class="a" x="6" y="24" width="9" height="18" rx="2"/><rect class="a" x="19.5" y="14" width="9" height="28" rx="2"/><rect class="a" x="33" y="6" width="9" height="36" rx="2"/>',
};
function venueIcon(body) {
  return '<svg class="ico" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false">' + body + '</svg>';
}
document.querySelectorAll('.wwww-icon').forEach(function(tile) {
  var kind = Object.keys(VENUE_ICONS).find(function(k) { return tile.classList.contains(k); });
  if (kind) { tile.innerHTML = venueIcon(VENUE_ICONS[kind]); tile.setAttribute('aria-hidden', 'true'); }
});
// The card that leads back to the Eat & Drink page carries that section's icon.
document.querySelectorAll('.suggest-back-icon').forEach(function(el) { el.innerHTML = siteIcon('food'); });

// ── INSTAGRAM VIDEO: nothing is requested from Instagram until the visitor asks for the video ──
document.querySelectorAll('.venue-video').forEach(function(box) {
  box.querySelector('.venue-video-play').addEventListener('click', function() {
    const frame = document.createElement('iframe');
    frame.title = venueText('video.title');
    frame.src = box.dataset.video;
    frame.allowFullscreen = true;
    frame.setAttribute('scrolling', 'no');
    box.replaceWith(frame);
    frame.focus();
  });
});

// ── PUBLIC OPINION ──
const platformNames = {
  google: "Google Reviews", facebook: "Facebook", happycow: "HappyCow", uber_eats: "Uber Eats", doordash: "DoorDash",
  tripadvisor: "Tripadvisor", yelp: "Yelp", opentable: "OpenTable", wanderlog: "Wanderlog"
};
const LINK_ARROW = '<svg class="link-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M5 3h8v8M13 3L3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// A platform's own rating scale (5, 10 or 100) as stars out of 5.
function toFiveStars(rating, scale) {
  if (scale === 10) return rating / 2;
  if (scale === 100) return rating / 20;
  return rating;
}

function platformCell(key, url) {
  const inner = '<div class="platform-icon">' + venueIcon(PLATFORM_ICONS[key] || PLATFORM_ICONS.other) + '</div>' +
    '<span class="platform-name">' + (platformNames[key] || key) + '</span>';
  return url
    ? '<a href="' + url + '" target="_blank" rel="noopener" class="opinion-platform opinion-link">' + inner + LINK_ARROW + '</a>'
    : '<div class="opinion-platform">' + inner + '</div>';
}

// One row per platform with votes, then the platforms we only link to.
function renderOpinions(venue, votes) {
  const ol = document.getElementById('opinionList');
  const rows = votes.counted.map(function(r) {
    const capped = siteCappedVotes(r.key, r.votes);
    return '<div class="opinion-row">' + platformCell(r.key, r.url) +
      '<div class="opinion-votes"><span class="votes-num">' + siteFmtVotes(r.votes, capped) + '</span> <em class="votes-label">' + SITE_VENUE_TEXT.votes + '</em></div>' +
      '<div class="opinion-stars">' + starsHTML(toFiveStars(r.rating, r.scale)) + '</div></div>';
  });
  Object.keys(venue.reviews || {}).forEach(function(key) {
    const r = venue.reviews[key];
    if (key === 'bvg' || !r.url || votes.counted.some(function(c) { return c.key === key; })) return;
    rows.push('<div class="opinion-row opinion-row-link-only">' + platformCell(key, r.url) +
      '<div class="opinion-votes">—</div><div class="opinion-stars">' + venueText('opinion.linkonly') + '</div></div>');
  });
  ol.innerHTML = rows.length ? rows.join('') : '<div class="opinion-empty">' + venueText('opinion.empty') + '</div>';
}

// Rating number and stars (top of the page and Final Rating block); a venue without votes shows "No rating yet".
function renderRating(rating) {
  document.querySelectorAll('.venue-rating-number, .final-number').forEach(function(el) {
    el.textContent = rating === null ? SITE_VENUE_TEXT.noRating : siteFmtRating(rating);
    el.classList.toggle('no-rating', rating === null);
  });
  ['mainStars', 'finalStars'].forEach(function(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = rating === null ? '' : starsHTML(rating / 2);
    el.style.display = rating === null ? 'none' : '';
  });
}

function renderVenue(venue) {
  const votes = siteVenueVotes(venue);
  const n = votes.counted.length;
  renderOpinions(venue, votes);
  // published 0-10 rating; a venue without votes has no rating yet (its score would only be the base value)
  renderRating(votes.total > 0 ? venue.final_result : null);

  // "Based on N platforms · N votes" only when at least one platform has votes
  const fm = document.querySelector('.final-meta');
  if (fm) fm.style.display = n > 0 ? '' : 'none';
  const based = document.querySelector('[data-i18n="final.based"]');
  if (based) based.textContent = SITE_LANG === 'pt' ? 'Com base em ' + n + (n === 1 ? ' plataforma' : ' plataformas') : 'Based on ' + n + (n === 1 ? ' platform' : ' platforms');
  const tv = document.getElementById('totalVotes');
  if (tv) tv.textContent = siteFmtVotes(votes.total, votes.capped) + ' ' + SITE_VENUE_TEXT.votes;
  // the rating confidence tooltip (partials.js) reads the total number of reviews
  if (votes.total > 0) ['.venue-stars-row', '.final-rating-left'].forEach(function(sel) {
    const el = document.querySelector(sel);
    if (el) { el.setAttribute('data-conf-votes', votes.total); el.setAttribute('tabindex', '0'); }
  });

  const tagsEl = document.querySelector('.venue-tags');
  if (tagsEl && venue.tags && venue.tags.length) {
    tagsEl.innerHTML = venue.tags.map(function(t) { return '<span class="tag' + siteTagClass(t) + '">' + siteTagName(t, SITE_LANG) + '</span>'; }).join('');
  }

  // badge: hidden unless bvg_data.json sets one
  const badgeWrap = document.getElementById('badgePopular');
  const badgeEl = document.getElementById('badgeText');
  if (badgeWrap && badgeEl) {
    if (venue.badge) badgeEl.textContent = SITE_LANG === 'pt' ? (venue.badge_pt || (venue.badge === 'Closed' ? SITE_VENUE_TEXT.closed : venue.badge)) : venue.badge;
    badgeWrap.style.display = venue.badge ? 'inline-flex' : 'none';
  }
  // closed venues: no "Words from the owner" block
  const wordsCard = document.getElementById('wordsCard');
  if (wordsCard && siteVenueClosed(venue)) wordsCard.style.display = 'none';
}

fetch(SITE_ROOT + 'bvg_data.json')
  .then(function(res) { return res.json(); })
  .then(function(data) {
    const venue = data.find(function(v) { return v.slug === VENUE_SLUG; });
    if (venue) renderVenue(venue);
  })
  .catch(function(err) { console.warn('bvg_data.json could not be loaded: the page keeps the rating written in it.', err); });

// Until the data loads, the page shows the rating written in it ("No rating yet" when it has none).
(function () {
  const el = document.querySelector('.venue-rating-number');
  const written = el ? parseFloat(el.textContent.replace(',', '.')) : NaN;
  renderRating(isNaN(written) ? null : written);
})();

// Opens to the real height of its content (a fixed max-height cut the end of it on phones), then lets go of the
// limit so a narrower window can't cut it either.
function toggleMethodology() {
  const btn = document.getElementById('methToggle');
  const body = document.getElementById('methBody');
  const opening = !body.classList.contains('open');
  btn.classList.toggle('open', opening);
  btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
  if (opening) {
    body.style.maxHeight = '0px';
    body.classList.add('open');
    body.style.maxHeight = body.scrollHeight + 'px';
    clearTimeout(body._methTimer);
    body._methTimer = setTimeout(function () { if (body.classList.contains('open')) body.style.maxHeight = 'none'; }, 450);
  } else {
    clearTimeout(body._methTimer);
    body.style.maxHeight = body.scrollHeight + 'px';
    void body.offsetHeight;   // start the closing animation from the current height
    body.classList.remove('open');
    body.style.maxHeight = '';
  }
}

siteRevealOnScroll('.anim', 0.08);

// Venue pages: ratings, votes, tags and badge from bvg_data.json, and the page texts in the page language.
// Each page declares, before loading this file:  VENUE_SLUG (its record in bvg_data.json)  and  i18n = { en, pt }.
function createStar(type) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "star-icon");
  const d = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

  if (type === 'full') {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d); p.setAttribute("fill", "var(--star)");
    svg.appendChild(p);
  } else if (type === 'half') {
    const id = "h" + Math.random().toString(36).substr(2,5);
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const cp = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
    cp.setAttribute("id", id);
    const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    r.setAttribute("x","0"); r.setAttribute("y","0");
    r.setAttribute("width","12"); r.setAttribute("height","24");
    cp.appendChild(r); defs.appendChild(cp); svg.appendChild(defs);
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "path");
    bg.setAttribute("d", d); bg.setAttribute("fill", "var(--star-empty)");
    svg.appendChild(bg);
    const fg = document.createElementNS("http://www.w3.org/2000/svg", "path");
    fg.setAttribute("d", d); fg.setAttribute("fill", "var(--star)");
    fg.setAttribute("clip-path", "url(#"+id+")");
    svg.appendChild(fg);
  } else {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d); p.setAttribute("fill", "var(--star-empty)");
    svg.appendChild(p);
  }
  return svg;
}

function renderStars(el, rating) {
  el.innerHTML = '';
  const full = Math.floor(rating);
  const hasHalf = (rating % 1) >= 0.25 && (rating % 1) < 0.75;
  const extra = (rating % 1) >= 0.75 ? 1 : 0;
  for (let i = 0; i < full + extra; i++) el.appendChild(createStar('full'));
  if (hasHalf) el.appendChild(createStar('half'));
  const rem = 5 - (full + extra) - (hasHalf ? 1 : 0);
  for (let i = 0; i < rem; i++) el.appendChild(createStar('empty'));
}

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
  happycow: '<path class="a" d="M16 12c-4-2-6-5-5-10 4 1 8 4 9 9zM32 12c4-2 6-5 5-10-4 1-8 4-9 9z"/><path class="a" d="M10 17L1 15c0 6 3 10 9 10zM38 17l9-2c0 6-3 10-9 10z"/><path class="a" d="M15 11h18a6 6 0 0 1 6 6v14a13 13 0 0 1-13 13h-4A13 13 0 0 1 9 31V17a6 6 0 0 1 6-6z"/><rect class="b" x="13" y="28" width="22" height="12" rx="6"/><circle cx="20" cy="34" r="2"/><circle cx="28" cy="34" r="2"/><circle class="b" cx="18" cy="21" r="2"/><circle class="b" cx="30" cy="21" r="2"/>',
  uber_eats: '<path d="M17 16v-4a7 7 0 0 1 14 0v4" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path class="a" d="M8 16h32l-2.6 24a4 4 0 0 1-4 3.5H14.6a4 4 0 0 1-4-3.5z"/><circle class="b" cx="17" cy="23" r="2"/><circle class="b" cx="31" cy="23" r="2"/>',
  doordash: '<path class="a" d="M32.4813,35.0374l-6.9545.0158-7.8326-8.3746,15.0819-.0769a2.659,2.659,0,0,0,2.6456-2.659h0a2.6591,2.6591,0,0,0-2.671-2.659l-19.51.0874L4.5,12.9468l27.9576.0033A11.0436,11.0436,0,0,1,43.5,23.9938h0A11.0436,11.0436,0,0,1,32.4813,35.0374Z"/>',
  tripadvisor: '<path class="a" d="M3 14c8-6 34-6 42 0l-8 3H11z"/><circle class="a" cx="13.5" cy="27" r="11"/><circle class="a" cx="34.5" cy="27" r="11"/><circle class="b" cx="13.5" cy="27" r="5.5"/><circle class="b" cx="34.5" cy="27" r="5.5"/><circle cx="13.5" cy="27" r="2.2"/><circle cx="34.5" cy="27" r="2.2"/>',
  yelp: '<path d="M23 21V7M29 24l12-5M28.5 31l8 9M19 31.5l-7 10M17.5 25L6 21" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
  opentable: '<circle class="a" cx="7" cy="24" r="4"/><circle class="a" cx="30" cy="24" r="15"/><circle class="b" cx="30" cy="24" r="5.5"/>',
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

// ── LOAD DATA FROM bvg_data.json ──

const platformNames = {
  google: "Google Reviews", facebook: "Facebook", happycow: "HappyCow", uber_eats: "Uber Eats", doordash: "DoorDash",
  tripadvisor: "Tripadvisor", yelp: "Yelp", opentable: "OpenTable", wanderlog: "Wanderlog"
};
function platformMeta(key) {
  return { name: platformNames[key] || key, icon: venueIcon(PLATFORM_ICONS[key] || PLATFORM_ICONS.other) };
}

function toFiveStars(rating, scale) {
  if (scale === 5) return rating;
  if (scale === 10) return rating / 2;
  if (scale === 100) return rating / 20;
  return rating;
}

let totalVotes = 0;
let totalVotesCapped = false; // true when a capped platform count ("500+") is part of the total
let votesLoaded = false;      // the total is only written once bvg_data.json has loaded
let finalRatingValue = null;  // published 0-10 rating; null = no rating yet (venue without votes)

// ── NUMBER FORMATTING (follows the page language: 8.6 / 1,517 in English, 8,6 / 1.517 in Portuguese) ──
function numLocale(lang) { return (lang || currentLang) === 'pt' ? 'pt-BR' : 'en-AU'; }
function fmtInt(n, lang) { return Number(n).toLocaleString(numLocale(lang)); }
function fmtRating(n, lang) { return Number(n).toLocaleString(numLocale(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
function votesWord() { return currentLang === 'pt' ? 'votos' : 'votes'; }
// Uber Eats and DoorDash only publish capped review counts ("500+", "4,000+"),
// so a round count from them (100 or more, multiple of 100) is shown with a "+". The stored number is not changed.
function isCappedVotes(key, votes) {
  return (key === 'uber_eats' || key === 'doordash') && typeof votes === 'number' && votes >= 100 && votes % 100 === 0;
}
function fmtVotes(n, capped) { return fmtInt(n) + (capped ? '+' : ''); }

// Vote counts (each platform and the total) in the current language
function renderVotes() {
  document.querySelectorAll('.votes-num').forEach(function(el) {
    el.textContent = fmtVotes(Number(el.getAttribute('data-votes')), el.getAttribute('data-capped') === '1');
  });
  document.querySelectorAll('.votes-label').forEach(function(el) { el.textContent = votesWord(); });
  var tv = document.getElementById('totalVotes');
  if (tv && votesLoaded) tv.textContent = fmtVotes(totalVotes, totalVotesCapped) + ' ' + votesWord();
}

// Rating number and stars (top of page and Final Rating block) in the current language.
// A venue without votes shows "No rating yet" and no stars.
function renderRating() {
  var has = finalRatingValue !== null;
  i18n.en["rating.value"] = has ? fmtRating(finalRatingValue, 'en') : i18n.en["rating.none"];
  i18n.pt["rating.value"] = has ? fmtRating(finalRatingValue, 'pt') : i18n.pt["rating.none"];
  document.querySelectorAll('.venue-rating-number, .final-number').forEach(function(el) {
    el.textContent = i18n[currentLang]["rating.value"];
    el.classList.toggle('no-rating', !has);
  });
  ['mainStars', 'finalStars'].forEach(function(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    el.style.display = has ? '' : 'none';
    if (has) renderStars(el, finalRatingValue / 2);
  });
}

function loadVenueData() {
  fetch(SITE_ROOT + 'bvg_data.json')
    .then(function(res) { return res.json(); })
    .then(function(data) {
      var venue = data.find(function(v) { return v.slug === VENUE_SLUG; });
      if (!venue) return;

      var ol = document.getElementById('opinionList');
      var reviews = venue.reviews;

      var withVotes = [];
      var linkOnly = [];

      Object.keys(reviews).forEach(function(key) {
        if (key === 'bvg') return;
        var r = reviews[key];
        if (r.link_only) {
          linkOnly.push({ key: key, votes: r.votes, rating: r.rating, scale: r.scale, url: r.url, link_only: true });
        } else if (r.votes !== null && r.rating !== null) {
          withVotes.push({ key: key, votes: r.votes, rating: r.rating, scale: r.scale, url: r.url });
        } else if (r.url) {
          // has a review link but no vote data yet: list it as link-only
          linkOnly.push({ key: key, votes: null, rating: null, scale: null, url: r.url, link_only: true });
        }
      });

      var platformCount = withVotes.length;
      var totalVotesCalc = 0;
      withVotes.forEach(function(r) { totalVotesCalc += r.votes; });
      totalVotes = totalVotesCalc; // keep the module-level var in sync so toggleLang() re-renders the real count, not 0

      withVotes.forEach(function(r) {
        var meta = platformMeta(r.key);
        var normalized = toFiveStars(r.rating, r.scale);
        var row = document.createElement('div');
        row.className = 'opinion-row';

        var platformHtml = r.url
          ? '<a href="' + r.url + '" target="_blank" rel="noopener" class="opinion-platform opinion-link">' +
              '<div class="platform-icon">' + meta.icon + '</div>' +
              '<span class="platform-name">' + meta.name + '</span>' +
              '<svg class="link-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M5 3h8v8M13 3L3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</a>'
          : '<div class="opinion-platform">' +
              '<div class="platform-icon">' + meta.icon + '</div>' +
              '<span class="platform-name">' + meta.name + '</span>' +
            '</div>';

        var capped = isCappedVotes(r.key, r.votes);
        if (capped) totalVotesCapped = true;
        row.innerHTML = platformHtml +
          '<div class="opinion-votes"><span class="votes-num" data-votes="' + r.votes + '" data-capped="' + (capped ? '1' : '0') + '">' + fmtVotes(r.votes, capped) + '</span> <em class="votes-label">' + votesWord() + '</em></div>' +
          '<div class="opinion-stars"></div>';
        ol.appendChild(row);
        renderStars(row.querySelector('.opinion-stars'), normalized);
      });

      // ── Render link-only (Wanderlog etc.) ──
      linkOnly.forEach(function(r) {
        if (!r.url) return;
        var meta = platformMeta(r.key);
        var row = document.createElement('div');
        row.className = 'opinion-row opinion-row-link-only';
        row.innerHTML =
          '<a href="' + r.url + '" target="_blank" rel="noopener" class="opinion-platform opinion-link">' +
            '<div class="platform-icon">' + meta.icon + '</div>' +
            '<span class="platform-name">' + meta.name + '</span>' +
            '<svg class="link-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M5 3h8v8M13 3L3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</a>' +
          '<div class="opinion-votes" style="opacity:0.35">—</div>' +
          '<div class="opinion-stars" style="opacity:0.35;font-size:11px;color:var(--sage)" data-i18n="opinion.linkonly">' + i18n[currentLang]["opinion.linkonly"] + '</div>';
        ol.appendChild(row);
      });

      if (!ol.children.length) {
        ol.innerHTML = '<div class="opinion-empty" data-i18n="opinion.empty">' + i18n[currentLang]["opinion.empty"] + '</div>';
      }
      // "Based on N platforms · N votes" is only shown when at least one platform has votes
      var fm = document.querySelector('.final-meta');
      if (fm) fm.style.display = platformCount > 0 ? '' : 'none';

      // published 0-10 rating (Resultado column); ranking uses the hidden final_score.
      // A venue without votes has no rating yet: the page says so instead of showing the base value.
      finalRatingValue = totalVotesCalc > 0 ? venue.final_result : null;

      votesLoaded = true;
      renderVotes();
      renderRating();

      // -- Rating confidence tooltip (hover): total reviews drive the percentage --
      if (totalVotesCalc > 0) ['.venue-stars-row', '.final-rating-left'].forEach(function(sel) { var el = document.querySelector(sel); if (el) { el.setAttribute('data-conf-votes', totalVotesCalc); el.setAttribute('tabindex', '0'); } });

      // ── Update "Based on X platforms · Y votes" ──
      var basedEl = document.querySelector('[data-i18n="final.based"]');
      if (basedEl) {
        i18n.en["final.based"] = "Based on " + platformCount + (platformCount === 1 ? " platform" : " platforms");
        i18n.pt["final.based"] = "Com base em " + platformCount + (platformCount === 1 ? " plataforma" : " plataformas");
        basedEl.textContent = currentLang === "pt" ? i18n.pt["final.based"] : i18n.en["final.based"];
        basedEl.setAttribute('data-en', i18n.en["final.based"]);
      }

      if (venue.tags && venue.tags.length > 0) {
        var tagsEl = document.querySelector('.venue-tags');
        if (tagsEl) {
          tagsEl.innerHTML = venue.tags.map(function(t) {
            return '<span class="tag' + (t === '100% Vegan' ? ' tag-vegan' : t === '99% Vegan' ? ' tag-vegan tag-vegan-99' : t === 'Vegan-Friendly' ? ' tag-friendly' : '') + '">' + t + '</span>';
          }).join('');
        }
      }

      // ── Update badge (hidden unless bvg_data.json sets one) ──
      var badgeWrap = document.getElementById('badgePopular');
      var badgeEl = document.getElementById('badgeText');
      if (badgeWrap && badgeEl) {
        if (venue.badge) {
          window.__badge = { en: venue.badge, pt: venue.badge_pt || (venue.badge === 'Closed' ? 'Encerrado' : venue.badge) };
          badgeEl.textContent = currentLang === "pt" ? window.__badge.pt : window.__badge.en;
          badgeWrap.style.display = 'inline-flex';
        } else {
          badgeWrap.style.display = 'none';
        }
      }

      // ── Closed venues: no "Words from the owner" block ──
      if (venue.closed || venue.badge === 'Closed') {
        var wordsCard = document.getElementById('wordsCard');
        if (wordsCard) wordsCard.style.display = 'none';
      }
    })
    .catch(function(err) {
      console.warn("bvg_data.json not loaded — this is normal when opening locally. Deploy to GitHub Pages for full functionality.", err);
    });
}

// Opens to the real height of its content (a fixed max-height cut the end of it on phones), then lets go of the
// limit so a language switch or a narrower window can't cut it either.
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

let currentLang = "en";
function toggleLang() {
  currentLang = currentLang === "en" ? "pt" : "en";
  document.getElementById("langBtn").textContent = currentLang === "en" ? "PT" : "EN";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) {
      if (el.querySelector('strong') || i18n[currentLang][key].includes('<strong>')) {
        el.innerHTML = i18n[currentLang][key];
      } else {
        el.textContent = i18n[currentLang][key];
      }
    }
  });
  if (window.__badge) { const be = document.getElementById("badgeText"); if (be) be.textContent = currentLang === "pt" ? window.__badge.pt : window.__badge.en; }
  renderVotes();
  renderRating();
}

// ── RATING WRITTEN IN THE PAGE (same value as bvg_data.json; shown until the JSON loads) ──
(function () {
  var staticRating = parseFloat(i18n.en["rating.value"]);
  finalRatingValue = isNaN(staticRating) ? null : staticRating;
  renderRating();
})();

loadVenueData();

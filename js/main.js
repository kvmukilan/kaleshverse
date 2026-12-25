(function () {
  const KV = window.KV, site = KV.config.site;
  const $ = id => document.getElementById(id);
  const hub = $('hub'), play = $('play'), stage = $('stage'), overlay = $('overlay'), hud = $('hud'), wrap = $('stage-wrap');
  const HUB_TITLE = document.title;
  const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty', 'Twenty one'];
  let current = null, currentId = null, hudCache = '', round = 0, hubScroll = 0, lastW = 0, lastH = 0;

  // ---------- saved progress (all of it tolerates missing or garbage storage) ----------
  const kalIds = (site.kal || []).map(k => 'kal-' + k), order = kalIds.concat(site.order), ids = () => order.filter(id => KV.games[id]);
  const obj = (k) => { const v = KV.store.get(k, null); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; };
  const best = id => { const v = KV.store.get('best:' + id, null); return typeof v === 'number' && isFinite(v) ? v : null; };
  const fmtScore = (id, v) => KV.games[id].money ? KV.inr(v) : Number(v).toLocaleString('en-IN');
  const hasPlayed = id => !!obj('played')[id] || best(id) != null;
  const shortName = id => (site.short && site.short[id]) || KV.games[id].name;
  // A game's own campaign summary for its hub card, e.g. "Day 4 of 10 · 9 stars". '' when nothing is saved.
  const progressOf = id => {
    const g = KV.games[id]; if (typeof g.progress !== 'function') return '';
    try { const s = g.progress(); return typeof s === 'string' ? s : ''; } catch (e) { return ''; }
  };
  const clampStars = v => { const n = Math.round(Number(v)); return isFinite(n) ? KV.clamp(n, 0, 3) : null; };

  const dayKey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dayKey(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  // Daily streak: consecutive days with at least one finished round.
  function streak() {
    const s = obj('streak'), n = Math.floor(Number(s.n)) || 0;
    return n > 0 && (s.day === today() || s.day === yesterday()) ? n : 0;
  }
  function bumpStreak() {
    const s = obj('streak'), t = today();
    if (s.day === t && Number(s.n) > 0) return;
    KV.store.set('streak', { day: t, n: s.day === yesterday() ? (Math.floor(Number(s.n)) || 0) + 1 : 1 });
  }
  // Stars: best stars seen per level (keyed by the result's `sub` line) per game. A game may instead expose stars() returning its own total.
  function starsOf(id) {
    const g = KV.games[id];
    if (typeof g.stars === 'function') { try { const n = Number(g.stars()); if (isFinite(n) && n >= 0) return Math.floor(n); } catch (e) { /* fall through */ } }
    const m = obj('stars:' + id); let t = 0;
    for (const k in m) t += clampStars(m[k]) || 0;
    return t;
  }
  const totalStars = () => ids().reduce((t, id) => t + starsOf(id), 0);

  function recordRound(id, r) {
    const p = obj('played'); p[id] = (Math.floor(Number(p[id])) || 0) + 1; KV.store.set('played', p); KV.store.set('last', id);
    const st = clampStars(r.stars);
    if (r.stars != null && st != null) {
      const m = obj('stars:' + id), k = String(r.sub || 'round').slice(0, 60);
      if (!(clampStars(m[k]) >= st)) { m[k] = st; KV.store.set('stars:' + id, m); }
    }
    bumpStreak();
  }

  function todaysGame() {
    const list = ids(), d = new Date();
    return list[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % list.length];
  }
  // The next game to suggest after `id`: first unplayed one further down the list, else simply the next one.
  function nextGame(id) {
    const list = ids(), i = list.indexOf(id), rest = list.slice(i + 1).concat(list.slice(0, Math.max(i, 0)));
    return rest.find(x => !hasPlayed(x)) || rest[0] || null;
  }
  function randomGame() {
    const list = ids(), last = KV.store.get('last', null);
    let pool = list.filter(id => !hasPlayed(id));
    if (!pool.length) pool = list.filter(id => id !== last);
    return KV.pick(pool.length ? pool : list);
  }

  // ---------- hub ----------
  function renderHub() {
    const list = ids(), n = list.length, done = list.filter(hasPlayed);
    $('count').textContent = WORDS[n] || n;

    const boards = $('boards'); boards.innerHTML = '';
    const HEADS = { kal: ['Dimaag wale', 'Chuno, baanto, behas jeeto.'], '': ['Haath wale', 'Swipe, dodge, drag. Jaldi jaldi.'] }; let group = null;
    list.forEach(id => {
      const g = KV.games[id], b = best(id), played = hasPlayed(id), prog = progressOf(id);
      if ((g.group || '') !== group) { group = g.group || ''; boards.append(KV.el('h2', 'boards-head', HEADS[group][0] + ' <small>' + HEADS[group][1] + '</small>')); }
      const bestTxt = b != null ? 'Best ' + fmtScore(id, b) : played ? 'Played' : 'Not played yet';
      const a = KV.el('a', 'board' + (played ? ' done' : ''),
        '<span class="deva" lang="hi" aria-hidden="true">' + g.deva + '</span><h3>' + shortName(id) + '</h3><p class="tag">' + g.tagline + '</p>' +
        '<span class="meta"><span class="best">' + (prog ? '<span class="prog">' + prog + '</span>' + (b != null ? '<span class="also"> \u00b7 ' + bestTxt + '</span>' : '') : bestTxt) + '</span><span class="go">' + (prog ? 'Continue' : 'Play') + '</span></span>');
      a.href = '#' + id; a.dataset.game = id;
      boards.appendChild(a);
    });

    const fid = todaysGame(), feature = $('feature');
    feature.hidden = !fid;
    if (fid) {
      const g = KV.games[fid], b = best(fid), prog = progressOf(fid);
      const day = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      feature.href = '#' + fid; feature.dataset.game = fid;
      feature.innerHTML = '<span class="ribbon">Aaj ka kalesh \u00b7 ' + day + '</span><span class="deva" lang="hi" aria-hidden="true">' + g.deva + '</span>' +
        '<h2>' + g.name + '</h2><p class="tag">' + g.tagline + '</p><span class="meta"><span class="go">' + (prog ? 'Continue' : 'Play today\u2019s game') + '</span>' +
        (prog || b != null ? '<span class="best">' + (prog || 'Best ' + fmtScore(fid, b)) + '</span>' : '') + '</span>';
    }

    const st = totalStars(), sk = streak();
    $('tally-n').textContent = done.length + ' of ' + n + ' played';
    $('tally-stars').hidden = !st; $('tally-stars').innerHTML = '<i class="star on"></i>' + st + (st === 1 ? ' star' : ' stars');
    $('tally-streak').hidden = sk < 2; $('tally-streak').textContent = sk + '-day streak';
    $('tally-n').closest('.tally').classList.toggle('badged', !!(st || sk > 1));
    const todo = list.find(id => !hasPlayed(id)), playedToday = obj('streak').day === today();
    $('tally-msg').textContent = !done.length ? 'Start anywhere. Rounds are quick.'
      : sk && !playedToday ? 'Play one round today to keep your streak.'
      : todo ? 'Next up: ' + shortName(todo) + '.' : 'Full house. Now beat your own scores.';
    $('pips').innerHTML = list.map(id => '<i' + (hasPlayed(id) ? ' class="on"' : '') + '></i>').join('');
  }

  // ---------- shell ----------
  function fit() {
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    const avail = window.innerHeight - top - 46;
    const w = Math.round(Math.max(260, Math.min(play.clientWidth - 24, 440, avail * 0.6)));
    play.style.setProperty('--stage-w', w + 'px');
    wrap.style.width = w + 'px'; wrap.style.minHeight = Math.round(w / 0.6) + 'px';
    lastW = window.innerWidth; lastH = window.innerHeight;
  }

  function destroyCurrent() { if (current) { const c = current; current = null; try { c.destroy(); } catch (e) { console.warn('destroy failed', e); } } }
  function stop() { round++; destroyCurrent(); stage.innerHTML = ''; }

  function setHud(items) {
    const key = JSON.stringify(items); if (key === hudCache) return; hudCache = key;
    hud.innerHTML = (items || []).slice(0, 3).map(([k, v, warn]) => '<div class="chip' + (warn ? ' warn' : '') + '"><b>' + k + '</b><span>' + v + '</span></div>').join('');
  }

  function button(label, cls, fn) { const b = KV.el('button', 'btn ' + (cls || ''), label); b.type = 'button'; b.addEventListener('click', fn); return b; }
  const ghost = deva => { const s = KV.el('span', 'ghost', deva); s.lang = 'hi'; s.setAttribute('aria-hidden', 'true'); return s; };

  // Overlays replace the stage as a normal-flow sheet, so long text scrolls with the page instead of inside a box.
  function sheet(kind) {
    wrap.classList.add('sheet'); hud.hidden = true; fit(); overlay.hidden = false; overlay.innerHTML = '';
    overlay.className = 'overlay ' + kind; overlay.scrollTop = 0;
  }

  // First sentence of a rule is the skimmable part; the rest is detail.
  function ruleHtml(line) {
    line = String(line);
    const m = line.indexOf('<') < 0 && line.match(/^(.{12,}?[.?!])\s+(\S.*)$/);
    return m ? '<li><b>' + m[1] + '</b> <span>' + m[2] + '</span></li>' : '<li><b>' + line + '</b></li>';
  }

  function showIntro(id) {
    const g = KV.games[id], sponsor = site.sponsors && site.sponsors[id], b = best(id), n = ids().length;
    sheet('intro');
    overlay.append(
      KV.el('p', 'kicker', '<b>' + site.name + '</b> \u00b7 ' + n + ' small games about Indian chaos'),
      ghost(g.deva), KV.el('h3', '', g.name), KV.el('p', 'tagline', g.tagline),
      KV.el('ol', 'how', (((challengeFromHash() || roomFromHash()) && g.versusHow) || g.how || []).map(ruleHtml).join('')));
    const controls = ((challengeFromHash() || roomFromHash()) && g.versusControls) || g.controls;
    if (controls) overlay.append(KV.el('p', 'small controls', controls));
    const ch = challengeFromHash();
    if (ch && g.versus) overlay.append(KV.el('p', 'stamp', 'Your friend scored ' + fmtScore(id, ch.score) + (g.versusUnit ? ' ' + g.versusUnit : '') + '. Same match, your turn.'));
    else if (roomFromHash() && g.online) overlay.append(KV.el('p', 'stamp', 'Your friend is waiting. Tap Start to join.'));
    if (sponsor) overlay.append(KV.el('p', 'small', 'This round is sponsored by ' + sponsor + '.'));
    const acts = KV.el('div', 'actions sticky'), prog = progressOf(id);
    const start = button(prog ? 'Continue' : 'Start', 'go', () => startGame(id));
    acts.append(start);
    if (prog) acts.append(KV.el('span', 'bestline', 'Your progress<b>' + prog + '</b>'));
    else if (b != null) acts.append(KV.el('span', 'bestline', 'Your best<b>' + fmtScore(id, b) + '</b>'));
    if (g.online && KV.net.enabled() && !ch && !roomFromHash()) acts.append(button('Play a friend live', 'alt', () => startGame(id, true)));
    overlay.append(acts);
    start.focus({ preventScroll: true });
  }

  function showCrash(id) {
    sheet('intro');
    overlay.append(KV.el('h3', '', 'Yeh game abhi kalesh mein hai'), KV.el('p', '', 'Something broke while starting this one. Try again, or pick another game.'));
    const acts = KV.el('div', 'actions'), home = KV.el('a', 'btn alt', 'All games'); home.href = '#';
    acts.append(button('Try again', '', () => startGame(id)), home); overlay.append(acts);
  }

  // A challenge link looks like #train?c=<seed>.<score>: same seeded match, and a friend's score to beat. Digits only, so a hand-edited link is harmless.
  function challengeFromHash() {
    const m = /[?&]c=(\d{1,10})\.(\d{1,12})(?:&|$)/.exec(location.hash);
    return m ? { seed: Number(m[1]) >>> 0, score: Number(m[2]) } : null;
  }

  // An invitation to a live match looks like #gully?r=<room>. The game reads the room itself.
  const roomFromHash = () => /[?&]r=[A-HJ-NP-Z2-9]{6}(?:&|$)/i.test(location.hash);

  function startGame(id, live) {
    stop(); const mine = round; let ended = false;
    overlay.hidden = true; wrap.classList.remove('sheet'); hudCache = ''; hud.innerHTML = ''; hud.hidden = false;
    $('back').textContent = 'All games';
    fit(); window.scrollTo(0, 0);
    try {
      current = KV.games[id].create(stage, {
        config: KV.config[id],
        challenge: challengeFromHash(), link: linkFor(id), live: live === true,
        hud: items => { if (mine === round) setHud(items); },
        end: r => { if (mine !== round || ended) return; ended = true; showResult(id, r || {}); }
      });
    } catch (e) { console.error(e); stop(); showCrash(id); }
  }

  function linkFor(id) {
    let base = site.shareUrl;
    if (!base && /^https?:$/.test(location.protocol) && !/^(localhost$|127\.|0\.0\.0\.0$|\[::1\]$|192\.168\.|10\.)/.test(location.hostname)) base = location.origin + location.pathname;
    return base ? base.split('#')[0] + '#' + id : '';
  }

  function showResult(id, r) {
    destroyCurrent();
    const g = KV.games[id], score = Number(r.score) || 0, prev = best(id), vs = !!(r.versus || r.challenge), isBest = !vs && !r.practice && (prev == null || score > prev);   // versus has its own scale, so it never touches the campaign best
    const display = r.display != null ? String(r.display) : fmtScore(id, score), title = r.title || 'Round over';
    const stars = r.stars != null ? clampStars(r.stars) : null;
    KV.sfx((vs ? r.won !== false : isBest && score > 0) ? 'win' : 'lose');
    if (isBest) KV.store.set('best:' + id, score);
    recordRound(id, r);
    const ch = r.challenge && isFinite(r.challenge.seed) && isFinite(r.challenge.score) ? r.challenge : null;
    const base = linkFor(id), link = base && ch ? base + '?c=' + (r.challenge.seed >>> 0) + '.' + Math.max(0, Math.round(ch.score)) : base;
    const duel = !!(r.versus && /two players/.test(r.sub || '')), who = duel ? null : KV.persona(id, r);
    const share = r.shareText ? r.shareText + (who ? '\nMy kalesh personality: ' + who.name : '') + (link ? '\n' + link : '') : (who ? 'My kalesh personality: ' + who.name + '. ' : '') + (r.shareNote ? '\u201c' + r.shareNote + '\u201d ' : '') + title + '. ' + (vs && !ch ? '' : g.scoreLabel === 'earned' ? 'I made ' : 'I got ') + display + (g.scoreLabel === 'earned' ? '' : ' ' + g.scoreLabel) + ' in ' + g.name + (r.sub ? ' (' + r.sub + ')' : '') + ' on ' + site.name + '. ' + (ch ? 'Same match, your turn.' : g.shareTail || 'Beat that.') + (link ? ' ' + link : '');

    sheet('result');
    const card = KV.el('div', 'card');
    card.append(KV.el('p', 'kicker', '<b>' + site.name + '</b> \u00b7 ' + g.name), ghost(g.deva));
    if (r.sub) card.append(KV.el('p', 'sub', r.sub));
    card.append(KV.el('h3', '', title));
    if (stars != null) {
      const row = KV.el('p', 'stars', [0, 1, 2].map(i => '<i class="star' + (i < stars ? ' on' : '') + '"></i>').join(''));
      row.setAttribute('role', 'img'); row.setAttribute('aria-label', stars + ' of 3 stars'); card.append(row);
    }
    if (who) card.append(KV.el('div', 'persona', '<small>Your kalesh personality</small><b>' + who.name + '</b><span>' + who.line + '</span>'));
    card.append(KV.el('p', 'scoreline', '<span class="score">' + display + '</span> <span class="unit">' + (g.scoreLabel || '') + '</span>'));
    if (isBest && score > 0) card.append(KV.el('p', 'stamp', 'New personal best'));
    if (r.blurb && (vs || !who || g.group)) card.append(KV.el('p', 'blurb', r.blurb));
    if (r.note) card.append(KV.el('p', 'note', r.note));
    if (r.stats && r.stats.length) card.append(KV.el('dl', 'stats', r.stats.map(([k, v]) => '<dt>' + k + '</dt><dd>' + v + '</dd>').join('')));
    if (!vs && !isBest && prev != null) card.append(KV.el('p', 'small', 'Your best is still ' + fmtScore(id, prev) + '.'));

    const acts = KV.el('div', 'actions');
    const again = button('', r.nextLabel ? 'wide' : '', () => startGame(id)); again.textContent = r.nextLabel ? String(r.nextLabel) : 'Play again';
    const copy = button('Copy result', 'alt', () => {
      const done = ok => { copy.textContent = ok ? 'Copied' : 'Select the text below'; preview.hidden = false; };
      try { navigator.clipboard.writeText(share).then(() => done(true), () => done(false)); } catch (e) { done(false); }
    });
    const wa = KV.el('a', 'btn wa', ch ? 'Challenge a friend' : 'Send on WhatsApp'); wa.href = 'https://wa.me/?text=' + encodeURIComponent(share); wa.target = '_blank'; wa.rel = 'noopener';
    const preview = KV.el('p', 'small preview', ''); preview.textContent = share; preview.hidden = true;
    acts.append(again, wa, copy);
    overlay.append(card, acts, preview);

    const list = ids(), nid = nextGame(id), doneN = list.filter(hasPlayed).length, sk = streak();
    if (nid && nid !== id) {
      const ng = KV.games[nid];
      const next = KV.el('a', 'nextup', '<span class="deva" lang="hi" aria-hidden="true">' + ng.deva + '</span><span class="txt"><small>' + (r.nextLabel ? 'Or try another game' : 'Next game') + '</small><b>' + ng.name + '</b><span>' + ng.tagline + '</span></span>');
      next.href = '#' + nid; next.dataset.game = nid; overlay.append(next);
    }
    const all = KV.el('a', 'more', 'See all ' + list.length + ' games <span>' + doneN + ' of ' + list.length + ' played' + (sk > 1 ? ' \u00b7 ' + sk + '-day streak' : '') + '</span>'); all.href = '#';
    overlay.append(all);
    $('back').textContent = 'All ' + list.length + ' games';

    again.disabled = true;
    setTimeout(() => { again.disabled = false; if (!overlay.hidden && again.isConnected) again.focus({ preventScroll: true }); }, 900);
  }

  // ---------- routing ----------
  function hashId() {
    let h = location.hash.replace(/^#[!/]*/, '');
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    return h.split(/[?&/]/)[0].trim().toLowerCase();
  }

  function route() {
    const id = hashId(), wasHub = !currentId;
    stop();
    if (Object.prototype.hasOwnProperty.call(KV.games, id)) {
      if (wasHub && !hub.hidden) hubScroll = window.scrollY;
      currentId = id; hub.hidden = true; play.hidden = false;
      document.title = KV.games[id].name + ' \u00b7 ' + site.name;
      $('game-name').textContent = KV.games[id].name; $('back').textContent = 'All games'; hud.innerHTML = ''; hudCache = '';
      window.scrollTo(0, 0); fit();
      // Returning campaign players go straight to the game's own Continue screen; a first visit always gets the intro.
      if (KV.games[id].skipIntro === true && !challengeFromHash() && (progressOf(id) || hasPlayed(id))) startGame(id); else showIntro(id);
    } else {
      currentId = null; play.hidden = true; hub.hidden = false; document.title = HUB_TITLE;
      overlay.hidden = true; overlay.innerHTML = '';
      renderHub(); window.scrollTo(0, wasHub ? 0 : hubScroll);
    }
  }

  $('random').addEventListener('click', () => { const id = randomGame(); if (id) { KV.sfx('tap'); location.hash = id; } });

  const mute = $('mute'), paintMute = () => { mute.textContent = KV.muted ? 'Unmute' : 'Mute'; mute.setAttribute('aria-pressed', String(KV.muted)); };
  mute.addEventListener('click', () => { KV.setMuted(!KV.muted); paintMute(); KV.sfx('tap'); });
  paintMute();

  // Phone browsers fire resize whenever the address bar slides; only re-fit mid-round when the change is real (rotation, split screen).
  let fitTimer = 0;
  const refit = () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      if (!currentId || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return;   // the on-screen keyboard, not a real resize
      if (!overlay.hidden || window.innerWidth !== lastW || Math.abs(window.innerHeight - lastH) > 140) fit();
    }, 120);
  };
  addEventListener('resize', refit);
  addEventListener('orientationchange', refit);
  addEventListener('hashchange', route);
  addEventListener('pageshow', e => { if (e.persisted && !currentId) renderHub(); });
  addEventListener('storage', () => { if (!currentId) renderHub(); });
  route();

  // The thinking games arrive after the page is up. A link straight to one waits here for its file.
  function loadKal() {
    const css = KV.el('link'); css.rel = 'stylesheet'; css.href = 'css/kal.css'; document.head.append(css);
    Promise.all((site.kal || []).map(k => new Promise(done => { const s = document.createElement('script'); s.src = 'js/kal/' + k + '.js'; s.onload = s.onerror = done; document.head.append(s); })))
      .then(() => { if (!currentId) route(); });
  }
  if (kalIds.includes(hashId()) || document.readyState === 'complete') loadKal(); else addEventListener('load', loadKal);
})();

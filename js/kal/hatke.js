window.KV_CONFIG['kal-hatke'] = {
  start: '2026-12-25',          // day 1 (IST) of every edition
  utcOffsetHours: 5.5,          // the day changes at midnight in India
  seconds: 30, hurry: 8,
  stakes: [3, 2, 2, 1, 1],      // one multiplier per question, placed by the player
  points: [1, 2, 3, 5],         // by rarity, common to rare
  stars: [9, 18, 27],
  rareShown: 3,                 // rarer answers listed after each question
  editions: ['gujarat', 'bengaluru'],
  data: 'data/trivia/play/',
  extras: ['js/kal/hatke-match.js'], css: 'css/kal-hatke.css'
};
(function () {
  const KV = window.KV, C = KV.config['kal-hatke'], ID = 'kal-hatke', el = KV.el;
  const MAX = C.stakes.reduce((a, b) => a + b, 0) * Math.max(...C.points);
  const TIERS = ['Sabne bola', 'Thoda hatke', 'Kaafi hatke', 'Ekdum hatke'];
  const CHEER = ['Sahi. Par yeh toh sabko pata tha.', 'Sahi, aur thoda alag.', 'Arre wah, yeh sabko yaad nahi aata.', 'Yeh kahan se yaad aaya?'];
  const MISS = ['Time khatam. Ab yaad aayega.', 'Zubaan pe tha na? Rehne do.', 'Khamoshi bhi ek jawaab hai. Zero wala.'];
  const RESULTS = [['Ekdum hatke dimaag', 'Google bhi tumse poochta hai.'], ['Kaafi hatke', 'Bheed se alag, par pahunch mein.'], ['Thoda hatke', 'Kuch apna, kuch sabka.'], ['Sabka wala jawaab', 'Jo sabne socha, wahi tumne bola.']];

  const kite = (x, y, s, a, b, cls) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="' + (cls || '') + '"><path d="M0 -24 L20 0 L0 24 L-20 0Z" fill="' + a + '" stroke="#06222a" stroke-width="2.5"/><path d="M0 -24 L20 0 L0 24Z" fill="' + b + '"/><path d="M-20 0 Q0 -20 20 0 M0 -24 V24" fill="none" stroke="#06222a" stroke-width="1.6"/><path d="M-6 30 L0 24 L6 30Z" fill="' + b + '" stroke="#06222a" stroke-width="2"/><path d="M0 24 Q9 48 -3 76" fill="none" stroke="#06222a" stroke-width="1" opacity=".45"/></g></g>';
  const EDITIONS = {
    gujarat: {
      name: 'Gujarat', script: '\u0a97\u0ac1\u0a9c\u0ab0\u0abe\u0aa4', lang: 'gu', line: 'Terrace pe patang. Hatke jawaab, bada pench.',
      hit: ['Chhoti patang kati', 'Pench jeeta', 'Badi patang kati', 'Kai po che!'], miss: 'Tumhari patang gayi',
      // A rooftop on Uttarayan. One rival kite per question; a right answer cuts it, a miss costs you yours.
      scene() {
        const P = [[52, 74, .8, '#e8327c', '#ff8fb4'], [126, 40, .95, '#f5b700', '#fff1cf'], [196, 82, .8, '#35b37a', '#c9f0dc'], [262, 38, 1, '#7a3ea8', '#d9b8f2'], [322, 88, .85, '#e85d2a', '#ffd0b0']];
        const house = (x, w, h, c, win) => '<path d="M' + x + ' 240 V' + (240 - h) + ' H' + (x + w) + ' V240Z" fill="' + c + '" stroke="#06222a" stroke-width="2.5"/><path d="M' + (x - 3) + ' ' + (240 - h) + ' h' + (w + 6) + '" stroke="#06222a" stroke-width="5"/>' +
          Array.from({ length: win }, (_, i) => '<path d="M' + (x + 12 + i * 24) + ' ' + (240 - h + 34) + ' v-12 q6 -9 12 0 v12Z" fill="#06222a"/>').join('');
        return '<svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="318" cy="30" r="17" fill="#fff1cf"/>' +
          P.map((p, i) => kite(p[0], p[1], p[2], p[3], p[4], 'hatke-rival hatke-r' + i)).join('') +
          house(-6, 84, 60, '#d9713c', 3) + house(78, 60, 84, '#f0b75a', 2) + house(222, 66, 72, '#c9536b', 2) + house(288, 80, 54, '#e79a4b', 3) + house(138, 84, 48, '#f7dfae', 3) +
          '<path d="M96 156 v-18 h26 v18" fill="#0f4857" stroke="#06222a" stroke-width="2.5"/>' +
          '<path class="hatke-string" d="M184 168 Q196 140 180 124" fill="none" stroke="#06222a" stroke-width="1.2"/>' +
          '<g stroke="#06222a" stroke-width="2"><circle cx="176" cy="164" r="7" fill="#c98a5a"/><path d="M166 192 q0 -19 10 -19 q10 0 10 19Z" fill="#e8327c"/><path d="M183 178 l5 -9" stroke-width="4"/></g>' +
          kite(180, 122, .5, '#ffffff', '#0f8fb0', 'hatke-mine') + '</svg>';
      },
      after(root, i, tier) { root.querySelector(tier ? '.hatke-r' + i : '.hatke-mine').classList.add(tier ? 'hatke-cut' : 'hatke-lost'); }
    },
    bengaluru: {
      name: 'Bengaluru', script: '\u0cac\u0cc6\u0c82\u0c97\u0cb3\u0cc2\u0cb0\u0cc1', lang: 'kn', line: 'Baarish, auto, jam. Hatke jawaab, khaali gully.',
      hit: ['Sab isi road pe hain', 'Service road mil gayi', 'Gully se nikal gaye', 'Khaali road. Bengaluru mein.'], miss: 'Signal pe phas gaye',
      // An auto in evening rain. Rarer answers carry it further along the road; a miss leaves it at the signal.
      scene() {
        const drop = Array.from({ length: 34 }, (_, i) => '<path d="M' + (i * 47 % 372) + ' ' + (i * 83 % 200 - 10) + ' l-5 15"/>').join('');
        const block = (x, w, h, c) => '<path d="M' + x + ' 180 V' + (180 - h) + ' h' + w + ' V180Z" fill="' + c + '"/>' + Array.from({ length: Math.floor(h / 16) - 1 }, (_, r) => Array.from({ length: Math.floor(w / 13) - 1 }, (_, k) => (r * 5 + k * 3 + x) % 4 ? '' : '<path d="M' + (x + 9 + k * 13) + ' ' + (190 - h + r * 16) + ' h6 v7 h-6Z" fill="#ffd34d"/>').join('')).join('');
        return '<svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + block(0, 58, 96, '#2b2458') + block(64, 40, 134, '#352c69') + block(112, 74, 78, '#2b2458') + block(194, 46, 118, '#352c69') + block(248, 62, 90, '#2b2458') + block(316, 50, 126, '#352c69') +
          '<path d="M0 126 H360" stroke="#7d72c9" stroke-width="9"/><path d="M40 130 V180 M150 130 V180 M260 130 V180" stroke="#7d72c9" stroke-width="7"/><path d="M196 104 h118 q9 0 9 9 v8 H190 v-8 q0 -9 6 -9Z" fill="#b65fd0" stroke="#06222a" stroke-width="2.5"/><path d="M202 110 h108" stroke="#fff1cf" stroke-width="5" stroke-dasharray="13 6"/>' +
          '<path d="M0 180 H360 V240 H0Z" fill="#17142f"/><path d="M0 211 H360" stroke="#fff1cf" stroke-width="3" stroke-dasharray="20 16" opacity=".6"/>' +
          '<g class="hatke-auto"><g transform="translate(6 176)" stroke="#06222a" stroke-width="2.5"><path d="M4 32 V14 Q6 2 20 2 H40 Q50 4 55 22 L58 32Z" fill="#35b37a"/><path d="M4 15 Q6 1 20 1 H40 Q47 3 51 13Z" fill="#f5b700"/><path d="M34 14 h13 l5 10 h-18Z" fill="#cfe9f5"/><circle cx="15" cy="34" r="6" fill="#06222a"/><circle cx="50" cy="34" r="6" fill="#06222a"/></g></g>' +
          '<g class="hatke-rain" stroke="#a9b8ff" stroke-width="1.5" opacity=".55">' + drop + '</g></svg>';
      },
      after(root, i, tier, far) { root.querySelector('.hatke-auto').style.transform = 'translateX(' + Math.round(far * 288) + 'px)'; }
    }
  };

  // ---------- saved state: { gujarat: { done: { day: { s, m: [tier 0-4], w: [stake], a: [answer] } }, run: {...} } } ----------
  const plain = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const load = () => { const s = plain(KV.store.get('hatke', null)); for (const e of C.editions) { s[e] = plain(s[e]); s[e].done = plain(s[e].done); } return s; };
  const save = s => KV.store.set('hatke', s);
  const istDay = ms => Math.floor((ms + C.utcOffsetHours * 36e5) / 864e5), today = () => Math.max(1, istDay(Date.now()) - Math.floor(Date.parse(C.start) / 864e5) + 1);
  const dateOf = day => new Date(Date.parse(C.start) + (day - 1) * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  let ready = null;
  const getJson = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
  const prepare = () => ready = ready || Promise.all([getJson(C.data + 'index.json')].concat(C.extras.map(src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); }))))
    .then(r => r[0]).catch(e => { ready = null; throw e; });
  const sheet = el('link'); sheet.rel = 'stylesheet'; sheet.href = C.css; document.head.append(sheet);

  KV.games[ID] = {
    name: 'Hatke Bol', deva: '\u0939\u091f\u0915\u0947', group: 'kal', scoreLabel: 'of ' + MAX,
    tagline: 'Roz 5 sawaal. Sahi bolo, par woh jo kisi aur ko na soojhe.',
    how: ['Pehle daav lagao. See the five topics and decide which one gets x3.', 'Ek sahi jawaab type karo. ' + C.seconds + ' seconds, galat ho toh phir se try karo.', 'Jitna hatke, utne points. The answer everyone gives earns ' + C.points[0] + ', the one nobody remembers earns ' + C.points[3] + '.', 'Spelling ki tension mat lo. Close enough is accepted.'],
    controls: 'Naye sawaal har raat 12 baje. Rarity is our guess for now, not player data.',
    skipIntro: true,
    progress() {
      const s = load(), d = today(), got = C.editions.filter(e => s[e].done[d]);
      return got.length ? 'Aaj: ' + got.map(e => EDITIONS[e].name + ' ' + s[e].done[d].s).join(', ') : C.editions.some(e => plain(s[e].run).day === d) ? 'Aaj ka set adhoora' : '';
    },
    create(stage, api) {
      let alive = true, loop = null, meta = {}, onTop = null;
      const root = el('div', 'hatke'); stage.append(root);
      const halt = () => { if (loop) { loop.stop(); loop = null; } onTop = null; };
      const btn = (label, cls, fn) => { const b = el('button', 'btn ' + cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };
      const wear = e => { root.className = 'hatke hatke-' + e; };
      const top = () => { if (alive) window.scrollTo(0, 0); };
      // With the keyboard open, keep the question and the box in the part of the screen that is left.
      const keep = () => { if (onTop) window.scrollTo(0, window.scrollY + onTop.getBoundingClientRect().top - 4); };
      const vv = window.visualViewport; if (vv) vv.addEventListener('resize', keep);

      function broken(again) {
        halt(); root.innerHTML = ''; const box = el('div', 'hatke-pad');
        box.append(el('h3', '', 'Sawaal nahi aaye'), el('p', '', 'Network check karo, phir try karo.'), btn('Phir se', '', again)); root.append(box);
      }

      function home(ed) {
        halt(); api.hud([]); const s = load(), d = today(), open = C.editions.filter(e => meta[e]);
        ed = open.includes(ed) ? ed : open.includes(s.last) ? s.last : open[0]; if (!ed) return broken(boot);
        const E = EDITIONS[ed], mine = s[ed], n = meta[ed], done = mine.done[d], run = plain(mine.run);
        s.last = ed; save(s); wear(ed); root.innerHTML = ''; top();
        const tabs = el('div', 'hatke-tabs');
        C.editions.forEach(e => { const b = el('button', e === ed ? 'on' : '', EDITIONS[e].name + (meta[e] ? '' : ' <small>jald</small>')); b.type = 'button'; b.disabled = !meta[e]; b.setAttribute('aria-pressed', String(e === ed)); b.addEventListener('click', () => { KV.sfx('tap'); home(e); }); tabs.append(b); });
        const art = el('div', 'hatke-art', E.scene() + '<b class="hatke-script" lang="' + E.lang + '">' + E.script + '</b>');
        const box = el('div', 'hatke-pad');
        box.append(el('p', 'hatke-day', 'Day ' + d + ' \u00b7 ' + dateOf(d)), el('p', 'hatke-line', done ? 'Aaj ka ho gaya: <b>' + done.s + ' of ' + MAX + '</b>. Naya set raat 12 baje.' : E.line));
        const go = day => { KV.sfx('tap'); fetchDay(ed, day); };
        box.append(btn(done ? 'Aaj ka phir se (practice)' : run.day === d ? 'Aaj ka set pura karo' : 'Aaj ke 5 sawaal', done ? 'alt' : 'go', () => go(d)));
        const past = Math.min(d - 1, n - 1);
        if (past > 0) {
          const grid = el('div', 'hatke-grid');
          for (let k = d - 1; k >= d - past; k--) { const p = mine.done[k], b = el('button', p ? 'on' : '', '<b>' + k + '</b>' + (p ? p.s : dateOf(k))); b.type = 'button'; b.setAttribute('aria-label', 'Day ' + k + ', ' + dateOf(k) + (p ? ', score ' + p.s : ', not played')); b.addEventListener('click', () => go(k)); grid.append(b); }
          box.append(el('h4', '', 'Purane din'), grid);
        }
        box.append(el('p', 'hatke-fine', n + ' days of questions, ' + n * C.stakes.length + ' in all. After that they repeat. Rarity is our guess for now, not player data. Some place names \u00a9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>.'));
        root.append(tabs, art, box);
      }

      function fetchDay(ed, day) {
        root.classList.add('hatke-wait');
        getJson(C.data + ed + '/' + ((day - 1) % meta[ed] + 1) + '.json').then(qs => {
          if (!alive) return;
          const s = load(), r = plain(s[ed].run);
          // A half-played day carries on where it stopped, with its clock still running, so a reload buys no thinking time.
          if (r.day === day && Array.isArray(r.w) && r.ids === qs.map(q => q.id).join() && !s[ed].done[day]) play(ed, day, qs, r); else stakes(ed, day, qs);
        }).catch(e => { console.warn(e); if (alive) broken(() => fetchDay(ed, day)); });
      }

      function stakes(ed, day, qs) {
        halt(); wear(ed); root.innerHTML = ''; top();
        const chips = C.stakes.slice().sort((a, b) => b - a), given = qs.map(() => -1);   // question -> index into chips
        const box = el('div', 'hatke-pad'); box.append(el('h3', '', 'Daav lagao'), el('p', 'hatke-line', 'Jis topic pe sabse zyada bharosa, uspe x' + chips[0] + '. Topic tap karo.'));
        const list = el('div', 'hatke-stakes'), rows = qs.map((q, i) => { const b = el('button', '', '<span>' + q.tag + '</span><b></b>'); b.type = 'button'; b.addEventListener('click', () => tap(i)); list.append(b); return b; });
        const start = btn('Shuru karo', 'go', () => { KV.sfx('tap'); const r = { day, ids: qs.map(q => q.id).join(), w: given.map(g => chips[g]), m: [], a: [], t0: 0 }; play(ed, day, qs, r); });
        const paint = () => {
          const next = chips.findIndex((_, k) => !given.includes(k));
          rows.forEach((b, i) => { const g = given[i]; b.className = g < 0 ? '' : 'on hatke-x' + chips[g]; b.lastChild.textContent = g < 0 ? (next < 0 ? '' : 'x' + chips[next] + '?') : 'x' + chips[g]; b.setAttribute('aria-label', qs[i].tag + (g < 0 ? ', no stake yet' : ', stake x' + chips[g])); });
          start.disabled = next >= 0;
        };
        const tap = i => { KV.sfx('tap'); given[i] = given[i] >= 0 ? -1 : chips.findIndex((_, k) => !given.includes(k)); const rest = chips.map((_, k) => k).filter(k => !given.includes(k)), free = given.indexOf(-1); if (rest.length === 1 && given[i] >= 0) given[free] = rest[0]; paint(); };
        box.append(list, el('p', 'hatke-fine', 'Galat laga? Topic phir se tap karke hatao.'), start); root.append(box); paint();
      }

      function play(ed, day, qs, run) {
        const E = EDITIONS[ed], practice = !!load()[ed].done[day], keepRun = () => { if (!practice) { const s = load(); s[ed].run = run; save(s); } };
        const points = i => run.m[i] ? C.points[run.m[i] - 1] * run.w[i] : 0, total = () => run.m.reduce((t, _, i) => t + points(i), 0);
        halt(); wear(ed); root.innerHTML = ''; root.classList.add('hatke-live');
        const ask = el('div', 'hatke-ask'), bar = el('div', 'hatke-timer', '<i></i>'), head = el('p', 'hatke-head'), text = el('h3');
        const form = el('form', 'hatke-form'), input = el('input'), send = btn('Bol', '', () => {}), say = el('p', 'hatke-say'); send.type = 'submit'; say.setAttribute('aria-live', 'polite');
        Object.assign(input, { type: 'text', autocomplete: 'off', maxLength: 60, enterKeyHint: 'send', placeholder: 'Ek jawaab likho' }); input.setAttribute('autocorrect', 'off'); input.setAttribute('autocapitalize', 'off'); input.setAttribute('spellcheck', 'false'); input.setAttribute('aria-label', 'Your answer');
        const pass = btn('Pass', 'hatke-pass', () => close(0, null));
        form.append(input, send); ask.append(bar, head, text, form, say, pass);
        const art = el('div', 'hatke-art', E.scene()), shout = el('b', 'hatke-shout'); art.append(shout); art.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMax meet'); root.append(ask, art);
        let i = run.m.length, rows = null, tries = [], open = false, tick = 0;
        const far = () => total() / MAX;
        run.m.forEach((t, k) => E.after(art, k, t, far()));
        const hud = left => api.hud([['Score', total() + ' of ' + MAX], ['Sawaal', Math.min(i + 1, qs.length) + ' of ' + qs.length], ['Time', left == null ? '-' : Math.ceil(left) + 's', left != null && left <= C.hurry]]);

        function begin() {
          const q = qs[i]; rows = KV.hatke.compile(q); tries = []; open = true; tick = C.hurry;
          if (!run.t0) { run.t0 = Date.now(); keepRun(); }
          ask.classList.remove('hatke-done'); const old = ask.querySelector('.hatke-out'); if (old) old.remove(); shout.textContent = ''; shout.className = 'hatke-shout';
          head.innerHTML = '<b class="hatke-x' + run.w[i] + '">x' + run.w[i] + '</b> ' + q.tag; text.textContent = q.q; say.textContent = ''; input.value = ''; form.hidden = pass.hidden = false;
          onTop = root; input.focus({ preventScroll: true }); keep();
          loop = KV.loop(() => {
            const left = Math.max(0, C.seconds - (Date.now() - run.t0) / 1000);
            bar.firstChild.style.transform = 'scaleX(' + left / C.seconds + ')'; bar.classList.toggle('hatke-low', left <= C.hurry); hud(left);
            if (left <= 0) { submit(true); if (open) close(0, null); } else if (left < tick) { tick = Math.ceil(left) - 1; KV.sfx('tick'); }
          });
        }
        function submit(last) {
          const v = input.value.trim(); if (!open || !v) return;
          const r = KV.hatke.match(rows, v);
          if (r.ok) return close(r.ok.t, r.ok);
          if (last) { tries.push(v); return; }
          if (r.vague) say.textContent = '\u201c' + v + '\u201d kaunsa wala? Pura naam likho.';
          else if (r.many) say.textContent = 'Ek hi jawaab, please.';
          else { tries.push(v); say.textContent = r.no ? '\u201c' + v + '\u201d nahi chalega: ' + r.no.why : '\u201c' + v + '\u201d nahi mila. Kuch aur bolo.'; }
          KV.sfx('bad'); say.classList.remove('hatke-shake'); void say.offsetWidth; say.classList.add('hatke-shake'); input.select();
        }
        form.addEventListener('submit', e => { e.preventDefault(); submit(false); });

        function close(tier, ans) {
          if (!open) return; open = false; halt(); input.blur();
          const q = qs[i], k = i; run.m[k] = tier; run.a[k] = ans ? ans.a : ''; run.t0 = 0; i++; keepRun(); hud(null);
          KV.sfx(tier > 2 ? 'win' : tier ? 'good' : 'bad'); E.after(art, k, tier, far());
          shout.textContent = tier ? E.hit[tier - 1] : E.miss; shout.className = 'hatke-shout on' + (tier ? '' : ' hatke-bad');
          form.hidden = pass.hidden = true; say.textContent = ''; ask.classList.add('hatke-done');
          const native = o => o.gu || o.kn ? ' <span lang="' + (o.gu ? 'gu' : 'kn') + '">' + (o.gu || o.kn) + '</span>' : '';
          const out = el('div', 'hatke-out');
          out.append(el('p', 'hatke-verdict hatke-t' + tier, tier ? '<b>' + ans.a + native(ans) + '</b><span>' + TIERS[tier - 1] + ' \u00b7 ' + C.points[tier - 1] + ' x ' + run.w[k] + ' = ' + points(k) + '</span>' : '<b>0</b><span>' + KV.pick(MISS) + '</span>'));
          if (tier) out.append(el('p', 'hatke-cheer', ans.fact || CHEER[tier - 1]));
          const rarer = q.answers.filter(o => o !== ans && !o.quiet && o.t > Math.max(tier, 1)).sort((a, b) => b.t - a.t || (a.a < b.a ? -1 : 1)).slice(0, C.rareShown);
          if (rarer.length) out.append(el('p', 'hatke-more', 'Aur hatke: <b>' + rarer.map(o => o.a).join('</b>, <b>') + '</b>'));
          if (q.complete) out.append(el('p', 'hatke-fine', 'Is sawaal ke kul ' + q.answers.length + ' sahi jawaab hain.'));
          if (tries.length && !tier) {
            const a = el('a', 'hatke-fine', 'Tumhara jawaab sahi tha? Hume batao'); a.target = '_blank'; a.rel = 'noopener';
            a.href = 'https://wa.me/?text=' + encodeURIComponent('Hatke Bol, ' + q.id + ': "' + q.q + '" Yeh jawaab sahi hona chahiye: ' + tries.join(', ')); out.append(a);
          }
          const next = btn(i < qs.length ? 'Agla sawaal' : 'Result dekho', 'go', () => { if (i < qs.length) { KV.sfx('tap'); begin(); } else finish(); });
          next.disabled = true; setTimeout(() => { next.disabled = false; if (alive && next.isConnected) next.focus({ preventScroll: true }); }, 450);
          out.append(next); ask.append(out); top();
        }

        function finish() {
          const score = total(), stars = C.stars.filter(x => score >= x).length, right = run.m.filter(Boolean).length, s = load();
          if (!practice) s[ed].done[day] = { s: score, m: run.m, w: run.w, a: run.a }; s[ed].run = practice ? s[ed].run : null; save(s);
          const [title, blurb] = RESULTS[3 - stars], bars = t => '\u25a0'.repeat(t) + '\u25a1'.repeat(4 - t), hi = run.w.indexOf(Math.max(...run.w));
          const stats = qs.map((q, k) => [q.tag + ' \u00b7 x' + run.w[k], run.a[k] ? run.a[k] + ' \u00b7 ' + points(k) : 'Miss \u00b7 0']);
          stats.push(['Sahi jawaab', right + ' of ' + qs.length], ['Ekdum hatke', run.m.filter(t => t === 4).length], ['Sabne bola', run.m.filter(t => t === 1).length], ['x' + run.w[hi] + ' se mile', points(hi)]);
          const head = 'Hatke Bol: ' + E.name + ', Day ' + day;
          api.end({ score, display: String(score), title, blurb, stars, stats, practice, sub: E.name + ' \u00b7 Day ' + day + (practice ? ' \u00b7 practice' : ''), nextLabel: 'Sab din aur editions',
            note: 'Rarity is our guess for now. Player numbers will come later.',
            shareText: head + (practice ? ' (practice)' : '') + '\n' + score + ' of ' + MAX + '\n' + run.m.map((t, k) => bars(t) + ' x' + run.w[k]).join('\n') });
        }

        const cont = () => { if (i >= qs.length) finish(); else begin(); };
        cont();
      }

      function boot() {
        root.innerHTML = ''; root.append(el('p', 'hatke-pad', 'Sawaal aa rahe hain...'));
        prepare().then(m => { if (alive) { meta = m; home(); } }).catch(e => { console.warn(e); if (alive) broken(boot); });
      }
      boot();
      return { destroy() { alive = false; halt(); if (vv) vv.removeEventListener('resize', keep); } };
    }
  };
})();

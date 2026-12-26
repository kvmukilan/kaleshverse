(function () {
  const KV = window.KV = { games: {}, config: window.KV_CONFIG };

  // Falls back to memory when localStorage is blocked or full, so a session still keeps its scores.
  const mem = {};
  KV.store = {
    get(k, d) {
      try { const v = localStorage.getItem('kv:' + k); if (v != null) return JSON.parse(v); } catch (e) { /* storage unavailable */ }
      return k in mem ? mem[k] : d;
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem('kv:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  // Stretches the listed times of a config by `by`. '*' in a path means every entry; a list of numbers is scaled whole.
  KV.stretch = (cfg, by, paths) => {
    const scale = v => Array.isArray(v) ? v.map(scale) : typeof v === 'number' ? Math.round(v * by * 100) / 100 : v;
    const walk = (o, keys) => {
      if (!o || typeof o !== 'object') return;
      const [k, ...rest] = keys;
      for (const x of k === '*' ? Object.keys(o) : [k]) if (rest.length) walk(o[x], rest); else if (x in o) o[x] = scale(o[x]);
    };
    paths.forEach(p => walk(cfg, p.split('.')));
  };
  KV.rand = (a, b) => a + Math.random() * (b - a);
  KV.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  KV.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  KV.inr = n => '\u20b9' + Math.round(n).toLocaleString('en-IN');
  KV.titleFor = (titles, score) => titles.find(t => score >= t[0]);
  KV.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  KV.makeCanvas = (stage, W, H) => {
    const c = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = W * dpr; c.height = H * dpr;
    c.style.aspectRatio = W + ' / ' + H;
    stage.appendChild(c);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    return {
      canvas: c, ctx,
      toLocal(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
    };
  };

  KV.loop = step => {
    let alive = true, last = null;
    const frame = t => {
      if (!alive) return;
      const dt = last == null ? 0 : Math.min((t - last) / 1000, 0.05);
      last = t;
      step(dt);
      if (alive) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return { stop() { alive = false; } };
  };

  // Tracks held keys and fires onPress once per keydown. Returns a disposer.
  KV.keys = onPress => {
    const down = new Set();
    const kd = e => {
      const k = e.key.toLowerCase();
      if (k.startsWith('arrow') || k === ' ') e.preventDefault();
      if (!down.has(k) && onPress) onPress(k);
      down.add(k);
    };
    const ku = e => down.delete(e.key.toLowerCase());
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    return { down, dispose() { removeEventListener('keydown', kd); removeEventListener('keyup', ku); } };
  };

  // Tiny synthesised sound effects. KV.sfx('good' | 'bad' | 'tap' | 'tick' | 'win' | 'lose' | 'coin'). Safe to call any time; silent until the first click and when muted.
  const SFX = {
    tap: [[520, 0.05, 'square', 0.04]], tick: [[880, 0.03, 'square', 0.03]],
    good: [[660, 0.07, 'triangle', 0.09], [990, 0.1, 'triangle', 0.09]],
    coin: [[1040, 0.05, 'square', 0.05], [1560, 0.12, 'square', 0.05]],
    bad: [[220, 0.12, 'sawtooth', 0.07], [150, 0.18, 'sawtooth', 0.07]],
    win: [[523, 0.1, 'triangle', 0.1], [659, 0.1, 'triangle', 0.1], [784, 0.1, 'triangle', 0.1], [1047, 0.22, 'triangle', 0.1]],
    lose: [[392, 0.14, 'triangle', 0.1], [330, 0.14, 'triangle', 0.1], [262, 0.3, 'triangle', 0.1]]
  };
  let actx = null;
  const audio = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!actx && AC) actx = new AC();
    if (actx && actx.state === 'suspended') { const p = actx.resume(); if (p && p.catch) p.catch(() => {}); }
    return actx;
  };
  // Browsers only let audio start inside a tap or key press; unlock on the first one.
  let gesture = false;
  const unlock = () => { gesture = true; if (!KV.muted) try { audio(); } catch (e) { /* audio unavailable */ } };
  addEventListener('pointerdown', unlock, true); addEventListener('keydown', unlock, true);
  KV.muted = KV.store.get('muted', false) === true;
  KV.setMuted = m => { KV.muted = !!m; KV.store.set('muted', KV.muted); };
  KV.sfx = name => {
    if (KV.muted || !SFX[name]) return;
    try {
      if (!audio() || (!gesture && actx.state !== 'running')) return;
      let t = actx.currentTime;
      for (const [f, d, type, vol] of SFX[name]) {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + 0.02); t += d;
      }
    } catch (e) { /* audio unavailable */ }
  };

  // Shared canvas drawing helpers
  KV.draw = {
    rr(ctx, x, y, w, h, r, fill, stroke) {
      ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
    },
    person(ctx, x, y, shirt, label, skin) {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 9, 4, 0, 0, 7); ctx.fill();
      KV.draw.rr(ctx, x - 8, y - 4, 16, 14, 5, shirt);
      ctx.fillStyle = skin || '#c98a5a'; ctx.beginPath(); ctx.arc(x, y - 8, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#1d1410'; ctx.beginPath(); ctx.arc(x, y - 10, 6, Math.PI, 0); ctx.fill();
      if (label) KV.draw.text(ctx, label, x, y - 20, 10, '#fff1cf', 'center', 800);
    },
    text(ctx, s, x, y, size, color, align, weight) {
      ctx.font = (weight || 700) + ' ' + size + 'px "Baloo 2", system-ui, sans-serif';
      ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = color; ctx.fillText(s, x, y);
    },
    banner(ctx, s, W, y, bg, fg) {
      ctx.font = '800 15px "Baloo 2", system-ui, sans-serif';
      const w = Math.min(W - 16, ctx.measureText(s).width + 26);
      KV.draw.rr(ctx, (W - w) / 2, y - 15, w, 30, 9, bg || '#06222a');
      ctx.save(); ctx.beginPath(); ctx.rect((W - w) / 2 + 6, y - 15, w - 12, 30); ctx.clip();
      KV.draw.text(ctx, s, W / 2, y + 1, 15, fg || '#fff1cf', 'center', 800);
      ctx.restore();
    }
  };
})();

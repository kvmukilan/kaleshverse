// Live rooms for two players, over the relay in /server. A room survives dropped connections: the same token takes the same seat back.
(function () {
  const PING = 4000, SILENCE = 9000, KV = window.KV, LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', FATAL = { 4001: 'full', 4002: 'none', 4004: 'replaced', 4005: 'abuse', 4006: 'closed' };
  const pick = (set, n) => Array.from(crypto.getRandomValues(new Uint32Array(n)), v => set[v % set.length]).join('');
  const cfg = () => KV.config.site.online || {};
  // The last room is remembered, so reopening its link takes the same seat instead of finding the room full.
  const seat = (code, token) => { if (token) KV.store.set('net:seat', { code, token }); const s = KV.store.get('net:seat', null); return s && s.code === code && /^[a-z0-9]{24}$/.test(s.token) ? s.token : null; };

  KV.net = {
    enabled: () => !!cfg().url && 'WebSocket' in window,
    // Opens a new room, or joins `code`. on(type, msg) hears: hi, peer, start, again, fresh, bye, msg (from the other player), state, fail.
    room(code) {
      let create = !code, ws = null, tries = 0, timer = 0, beat = 0, first = true, token = (code && seat(code)) || pick('abcdefghijklmnopqrstuvwxyz0123456789', 24);
      const R = { code: code || pick(LETTERS, 6), you: null, peer: false, met: false, open: false, over: false, on: null, again, close, send };
      const emit = (t, m) => { if (R.on) R.on(t, m || {}); };
      function connect() {
        clearTimeout(timer); if (R.over) return;
        const s = ws = new WebSocket(cfg().url.replace(/^http/, 'ws').replace(/\/$/, '') + '/room/' + R.code + '?k=' + token + (create ? '&new=1' : '') + (first ? '&fresh=1' : ''));
        let heard = Date.now(); clearInterval(beat);
        // Phones often lose the network without the socket noticing: silence counts as closed.
        beat = setInterval(() => { if (Date.now() - heard > SILENCE) { s.close(); closed({}); } else if (s.readyState === 1) s.send('ping'); }, PING);
        s.onmessage = e => {
          heard = Date.now(); if (s !== ws || e.data === 'pong') return;
          if (e.data[0] === '>') { let m; try { m = JSON.parse(e.data.slice(1)); } catch (x) { return; } if (m && typeof m === 'object') emit('msg', m); return; }
          const m = JSON.parse(e.data);
          if (m.t === 'hi') { create = first = false; tries = 0; R.open = true; R.you = m.you; R.peer = m.peer; seat(R.code, token); }
          if (m.t === 'peer') R.peer = m.on;
          if (R.peer) R.met = true;
          if (m.t === 'bye') { R.over = true; R.peer = false; quit(); s.close(); }
          emit(m.t, m);
        };
        const closed = s.onclose = e => {
          if (s !== ws || R.over) return;
          clearInterval(beat); ws = null; R.open = false;
          if (e.code === 4003) { R.code = pick(LETTERS, 6); return connect(); }
          if (FATAL[e.code]) { R.over = true; quit(); return emit('fail', { why: FATAL[e.code] }); }
          emit('state'); timer = setTimeout(connect, Math.min(5000, 400 * Math.pow(1.7, tries++)) * (0.8 + Math.random() * 0.4));
        };
      }
      const raw = d => { if (ws && ws.readyState === 1 && R.open) { ws.send(d); return true; } return false; };
      function send(m) { return raw('>' + JSON.stringify(m, (k, v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v))); }
      function again() { return raw('{"t":"again"}'); }
      function close() { if (R.over) return; raw('{"t":"bye"}'); R.over = true; quit(); if (ws) ws.close(); }
      function quit() { clearTimeout(timer); clearInterval(beat); removeEventListener('online', wake); document.removeEventListener('visibilitychange', wake); }
      // Coming back from WhatsApp or a tunnel: reconnect at once instead of waiting for the next try.
      function wake() { if (!R.over && !document.hidden && (!ws || ws.readyState > 1)) { tries = 0; connect(); } }
      addEventListener('online', wake); document.addEventListener('visibilitychange', wake);
      connect(); return R;
    }
  };
})();

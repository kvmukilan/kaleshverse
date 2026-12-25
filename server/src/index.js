import { DurableObject } from 'cloudflare:workers';

// Two-player rooms. The server pairs players and passes messages on; it knows nothing about the games.
// GET /room/<CODE>?k=<token>[&new=1][&fresh=1] upgrades to a WebSocket.
//   k      private token that holds a player's seat across reconnects
//   new    open the room (refused if the code is taken)
//   fresh  the page was just loaded, so it holds no match state
// Text starting with '>' goes to the other player unchanged. Everything else is control JSON.
const CODE = /^[A-HJ-NP-Z2-9]{6}$/, TOKEN = /^[a-z0-9]{16,40}$/;
const CLOSE = { full: 4001, none: 4002, taken: 4003, replaced: 4004, abuse: 4005, idle: 4006 };

export default {
  async fetch(req, env) {
    const url = new URL(req.url), m = /^\/room\/([^/]+)$/.exec(url.pathname);
    if (url.pathname === '/') return new Response('ok');
    if (!m || !CODE.test(m[1]) || !TOKEN.test(url.searchParams.get('k') || '')) return new Response('Not found', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket only', { status: 426 });
    if (!env.ALLOWED_ORIGINS.split(',').map(s => s.trim()).includes(req.headers.get('Origin'))) return new Response('Forbidden', { status: 403 });
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  }
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new Map();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.room = await ctx.storage.get('room'); });
  }

  save() { return this.ctx.storage.put('room', this.room); }
  touch() { return this.ctx.storage.setAlarm(Date.now() + Number(this.env.IDLE_MINUTES) * 60000); }
  at(seat) { return this.ctx.getWebSockets(String(seat)).find(ws => ws.readyState === WebSocket.OPEN) || null; }
  tell(seat, msg) { const ws = this.at(seat); if (ws) try { ws.send(JSON.stringify(msg)); } catch { /* closing */ } }

  async fetch(req) {
    const q = new URL(req.url).searchParams, token = q.get('k'), { 0: client, 1: ws } = new WebSocketPair();
    const refuse = why => { ws.accept(); ws.close(CLOSE[why], why); return new Response(null, { status: 101, webSocket: client }); };
    let seat = this.room ? this.room.seats.indexOf(token) : -1;
    if (seat < 0) {
      if (q.has('new')) { if (this.room) return refuse('taken'); this.room = { seats: [token], ready: [false, false], left: [0, 0], games: 0, live: false }; seat = 0; }
      else if (!this.room) return refuse('none');
      else {
        // A link reopened in another browser arrives with a new token: it gets the seat that has been empty for a while.
        const grace = Number(this.env.SEAT_GRACE_SECONDS) * 1000;
        seat = this.room.seats.length < 2 ? 1 : [1, 0].find(i => !this.at(i) && Date.now() - (this.room.left[i] || 0) > grace);
        if (seat === undefined) return refuse('full');
        this.room.seats[seat] = token;
      }
    }
    for (const old of this.ctx.getWebSockets(String(seat))) old.close(CLOSE.replaced, 'replaced');
    this.ctx.acceptWebSocket(ws, [String(seat)]);
    const other = 1 - seat;
    ws.send(JSON.stringify({ t: 'hi', you: seat, peer: !!this.at(other) }));
    this.tell(other, { t: 'peer', on: true });
    if (q.has('fresh')) { this.room.ready[seat] = true; if (this.room.live) this.tell(other, { t: 'fresh' }); this.room.live = false; }
    this.begin(); await this.save(); await this.touch();
    return new Response(null, { status: 101, webSocket: client });
  }

  begin() {
    const r = this.room; if (!r.ready[0] || !r.ready[1] || !this.at(0) || !this.at(1)) return;
    const msg = { t: 'start', game: ++r.games, first: (r.games + 1) % 2, seed: crypto.getRandomValues(new Uint32Array(1))[0] };
    r.ready = [false, false]; r.live = true; this.tell(0, msg); this.tell(1, msg);
  }

  flooding(ws) {
    const now = Date.now(), r = this.rate.get(ws) || { from: now, n: 0 };
    if (now - r.from >= 1000) { r.from = now; r.n = 0; }
    r.n++; this.rate.set(ws, r); return r.n > Number(this.env.MAX_MESSAGES_PER_SECOND);
  }

  async webSocketMessage(ws, data) {
    if (typeof data !== 'string' || data.length > Number(this.env.MAX_MESSAGE_BYTES) || this.flooding(ws)) return ws.close(CLOSE.abuse, 'abuse');
    const seat = Number(this.ctx.getTags(ws)[0]);
    if (data[0] === '>') { const to = this.at(1 - seat); if (to) try { to.send(data); } catch { /* closing */ } return; }
    let msg; try { msg = JSON.parse(data); } catch { return; }
    if (!this.room || !msg) return;
    if (msg.t === 'again') { this.room.ready[seat] = true; this.room.live = false; this.tell(1 - seat, { t: 'again' }); this.begin(); await this.save(); await this.touch(); }
    else if (msg.t === 'bye') { this.tell(1 - seat, { t: 'bye' }); await this.close(); }
  }

  async webSocketClose(ws) { try { ws.close(); } catch { /* already closed */ } await this.gone(ws); }
  async webSocketError(ws) { await this.gone(ws); }
  async gone(ws) {
    this.rate.delete(ws);
    const seat = Number(this.ctx.getTags(ws)[0]), now = this.at(seat);
    if (now && now !== ws) return;
    this.tell(1 - seat, { t: 'peer', on: false });
    if (this.room) { this.room.left[seat] = Date.now(); await this.save(); }
  }

  async alarm() { await this.close(); }
  async close() {
    for (const ws of this.ctx.getWebSockets()) try { ws.close(CLOSE.idle, 'closed'); } catch { /* closed */ }
    this.room = undefined; await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll();
  }
}

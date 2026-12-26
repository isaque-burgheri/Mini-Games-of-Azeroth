// Servidor de presença dos Minijogos 3D de Azeroth.
// Só presença no hub + placar de fases concluídas. Cada um joga a sua fase, como offline.
export class HubRoom {
  constructor(state) {
    this.state = state;
    this.sessions = new Map(); // ws -> {id, nick, x,y,z, ry, activity, score}
  }
  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    const id = crypto.randomUUID().slice(0, 8);
    this.sessions.set(server, { id, nick: "Visitante", x: 0, y: 0, z: 6, ry: 0, activity: "hub", score: 0 });
    server.send(JSON.stringify({ t: "welcome", id }));
    await this.sendScores(server);
    this.broadcastState();
    return new Response(null, { status: 101, webSocket: client });
  }
  cleanNick(n) {
    return String(n || "").replace(/[^\p{L}\p{N} _.-]/gu, "").trim().slice(0, 16) || "Visitante";
  }
  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch { return; }
    const s = this.sessions.get(ws); if (!s) return;
    if (m.t === "hello") {
      s.nick = this.cleanNick(m.nick);
      s.score = Math.max(0, Math.min(264, m.score | 0));
      await this.saveScore(s.nick, s.score);
      this.broadcastState();
      await this.broadcastScores();
    } else if (m.t === "pos") {
      s.x = +m.x || 0; s.y = +m.y || 0; s.z = +m.z || 0; s.ry = +m.ry || 0;
      if (typeof m.activity === "string") s.activity = m.activity.slice(0, 40);
      const sc = Math.max(0, Math.min(264, m.score | 0));
      if (sc !== s.score) { s.score = sc; await this.saveScore(s.nick, sc); await this.broadcastScores(); }
      this.broadcastState();
    }
  }
  webSocketClose(ws) { this.sessions.delete(ws); this.broadcastState(); }
  webSocketError(ws) { this.sessions.delete(ws); this.broadcastState(); }
  broadcastState() {
    const players = [...this.sessions.values()];
    const msg = JSON.stringify({ t: "state", players });
    for (const ws of this.sessions.keys()) { try { ws.send(msg); } catch {} }
  }
  async saveScore(nick, score) {
    const scores = (await this.state.storage.get("scores")) || {};
    if (!scores[nick] || score > scores[nick].score) {
      scores[nick] = { score, last: Date.now() };
      await this.state.storage.put("scores", scores);
    }
  }
  async scoreList() {
    const scores = (await this.state.storage.get("scores")) || {};
    return Object.entries(scores)
      .filter(([nick]) => nick !== "TesteMuse")
      .map(([nick, v]) => ({ nick, score: v.score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }
  async sendScores(ws) { try { ws.send(JSON.stringify({ t: "scores", list: await this.scoreList() })); } catch {} }
  async broadcastScores() {
    const msg = JSON.stringify({ t: "scores", list: await this.scoreList() });
    for (const ws of this.sessions.keys()) { try { ws.send(msg); } catch {} }
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      if (request.headers.get("Upgrade") !== "websocket")
        return new Response("WebSocket esperado", { status: 426 });
      const id = env.HUB.idFromName("hub-principal");
      return env.HUB.get(id).fetch(request);
    }
    return new Response("Minijogos Azeroth — servidor de presença online.", { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
};

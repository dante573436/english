// Спільний поступ на кількох пристроях: один файл у приватному репозиторії. Ключ і назва лежать лише на пристрої.
function mergeProgress(a, b) {      // складає два поступи, нічиє не затирає
  const [x, y] = a.updated >= b.updated ? [a, b] : [b, a], out = { ...y, ...x };      // x новіший
  const both = (k, f) => { const p = x[k] || {}, q = y[k] || {}, r = { ...q, ...p }; for (const i in p) if (q[i] !== undefined) r[i] = f(p[i], q[i]); out[k] = r; };
  out.test = !x.test ? y.test : !y.test || x.test.date >= y.test.date ? x.test : y.test;
  both("topics", (p, q) => q.n > p.n ? q : p);
  both("cards", (p, q) => q.day > p.day ? q : p);
  both("days", (p, q) => Object.fromEntries([...new Set([...Object.keys(p), ...Object.keys(q)])].map(k => [k, Math.max(p[k] || 0, q[k] || 0)])));
  both("seen", Math.max);
  both("exams", (p, q) => { const n = q.tries > p.tries ? q : p; const pass = !!(p.pass || q.pass); return { ...n, pass, best: Math.max(p.best, q.best), weak: pass ? [] : n.weak }; });
  for (const k of ["free", "mine"]) if (x[k] || y[k]) { const m = new Map(); for (const i of [...(y[k] || []), ...(x[k] || [])]) m.set(i.id + "|" + i.at, i); out[k] = [...m.values()].sort((p, q) => p.at - q.at).slice(-200); }
  out.lessons = Math.max(x.lessons || 0, y.lessons || 0); return out;
}
var Sync = {
  last: null, error: "", busy: null,
  get conf() { try { return JSON.parse(localStorage.getItem("sync")) || null; } catch (e) { return null; } },
  set conf(c) { if (c) localStorage.setItem("sync", JSON.stringify(c)); else localStorage.removeItem("sync"); this.last = null; this.error = ""; },
  async call(method, body) {
    const c = this.conf, stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000);
    try { return await fetch("https://api.github.com/repos/" + c.repo + "/contents/progress.json", { method, cache: "no-store", signal: stop.signal, headers: { Authorization: "Bearer " + c.key, Accept: "application/vnd.github+json" }, ...(body && { body: JSON.stringify(body) }) }); }
    finally { clearTimeout(t); }
  },
  // take() — поточний поступ, put(p) — прийняти злитий. Одночасні виклики чекають на той самий обмін
  now(take, put) { return this.busy = this.busy || this.run(take, put).finally(() => { this.busy = null; }); },
  async run(take, put) {
    if (!this.conf) return false;
    try {
      for (let n = 0; n < 4; n++) {
        const r = await this.call("GET"); let sha, theirs = null;
        if (r.ok) { const f = await r.json(); sha = f.sha; theirs = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\s/g, "")), c => c.charCodeAt(0)))); if (!theirs || theirs.v !== 1) throw new Error("у сховищі не той файл"); }
        else if (r.status !== 404) throw new Error(r.status === 401 ? "ключ не підходить або прострочений" : r.status === 403 ? "ключ не має доступу" : "сховище відповіло " + r.status);
        const mine = take(), one = theirs ? mergeProgress(mine, theirs) : mine; if (theirs) put(one);
        const text = JSON.stringify(one); if (theirs && text === JSON.stringify(theirs)) break;
        const w = await this.call("PUT", { message: "Поступ", sha, content: btoa(Array.from(new TextEncoder().encode(text), c => String.fromCharCode(c)).join("")) });
        if (w.ok) break;
        if (w.status !== 409 && w.status !== 422 || n === 3) throw new Error(w.status === 404 || w.status === 403 ? "нема такого сховища або ключ лише для читання" : "не записалось, відповідь " + w.status);      // 409 — хтось записав раніше, зливаємо ще раз
      }
      this.last = Date.now(); this.error = ""; return true;
    } catch (e) { this.error = e.name === "AbortError" || e instanceof TypeError ? "нема зв'язку" : e.message; return false; }
  },
};

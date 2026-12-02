// Google sign-in and sync: the quizzes and practice games are kept in the app's own hidden folder of the player's
// Google Drive (permission "drive.appdata": the app cannot see any other file). No server of ours is involved.
// Sign-in is a full page redirect, which also works from the iPhone home screen icon. Google's key lasts about an hour;
// after that the player taps Sign in again.
'use strict';

// Offline use and Google sign-in need the secure address.
if (location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname)) location.replace('https:' + location.href.slice(5));

const Sync = (() => {
  const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
  const API = 'https://www.googleapis.com/drive/v3/files', UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files', NAME = 'math-puzzle.json';

  const here = () => location.origin + location.pathname.replace(/index\.html$/, '');
  const saved = () => read('google', null);
  const token = () => { const g = saved(); return g && g.token && g.until > Date.now() + 30000 ? g.token : ''; };

  // off: no client ID; out: never signed in; expired: sign in again; ready
  const state = () => !GOOGLE_CLIENT_ID ? 'off' : !saved() ? 'out' : token() ? 'ready' : 'expired';

  function signInUrl() {
    const secret = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
    write('google.state', secret);
    return 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, redirect_uri: here(), response_type: 'token', scope: SCOPE, state: secret });
  }
  // Takes Google's answer out of the address. Returns '' (nothing came back), 'in' or 'refused'.
  function arrive() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (!p.has('state')) return '';
    history.replaceState(null, '', location.pathname + location.search);
    const expected = read('google.state', '');
    localStorage.removeItem('mp.google.state');
    if (!expected || p.get('state') !== expected) return '';   // not an answer to our own request
    const granted = (p.get('scope') || SCOPE).split(' ').includes(SCOPE);
    if (!p.get('access_token') || !granted) return 'refused';
    return write('google', { token: p.get('access_token'), until: Date.now() + 1000 * (+p.get('expires_in') || 3600) }) ? 'in' : 'refused';
  }
  function signOut() { try { localStorage.removeItem('mp.google'); localStorage.removeItem('mp.google.at'); } catch (e) {} }

  // ---- merging two copies: nothing is lost, and the first answer to a daily puzzle is the one that counts ----
  const isDay = d => d && Array.isArray(d.set) && Array.isArray(d.result) && Array.isArray(d.seconds) && d.result.length === d.set.length &&
    d.set.every(p => p && typeof p.q === 'string' && Array.isArray(p.o) && p.l >= 0 && p.l < 4);
  const when = (d, i) => d.result[i] >= 0 ? (d.at && d.at[i]) || Number.MAX_SAFE_INTEGER : Infinity;
  const count = d => d.result.filter(r => r >= 0).length;
  const first = d => Math.min(...d.set.map((p, i) => when(d, i)));
  function mergeDay(a, b) {
    if (!a) return b;
    if (!b) return a;
    if (a.set.map(p => p.q).join('\n') !== b.set.map(p => p.q).join('\n'))      // two versions of the puzzles: one attempt stays whole
      return count(a) && count(b) ? (first(a) <= first(b) ? a : b) : count(b) > count(a) ? b : a;
    const m = { set: a.set, result: [], seconds: [], at: [] };
    for (let i = 0; i < a.set.length; i++) {
      const from = when(b, i) < when(a, i) ? b : a;
      m.result[i] = from.result[i]; m.seconds[i] = from.seconds[i]; m.at[i] = (from.at && from.at[i]) || 0;
    }
    // the clock of the open puzzle: the later puzzle, and for the same puzzle the earlier start
    const clock = a.startIdx > b.startIdx || (a.startIdx === b.startIdx && a.start <= b.start) ? a : b;
    m.startIdx = clock.startIdx; m.start = clock.start;
    return m;
  }
  function local() {
    const days = {};
    for (const k of Object.keys(localStorage)) if (/^mp\.daily\.\d{8}$/.test(k)) { const d = read(k.slice(3), null); if (isDay(d)) days[k.slice(9)] = d; }
    return { days: days, games: read('games', []) };
  }
  function merge(a, b) {
    const days = {};
    for (const copy of [a, b]) for (const [k, d] of Object.entries(copy.days || {})) if (/^\d{8}$/.test(k) && isDay(d)) days[k] = mergeDay(days[k], d);
    const games = new Map();
    for (const copy of [a, b]) for (const g of copy.games || []) if (g && g.k >= 1 && g.k <= 4 && /^\d{8}$/.test(g.d) && Number.isFinite(g.s)) games.set([g.d, g.k, g.t, g.s].join('|'), g);
    const finished = Object.keys(days).filter(k => count(days[k]) === days[k].set.length).map(k => ({ d: k, k: 0, s: tally(days[k].set, days[k].result, days[k].seconds).score }));
    const sorted = {};
    for (const k of Object.keys(days).sort()) sorted[k] = days[k];
    return { days: sorted, games: [...finished, ...games.values()].sort((x, y) => (x.d + x.k + (x.t || 0)).localeCompare(y.d + y.k + (y.t || 0))) };
  }

  // ---- Google Drive ----
  async function call(url, options = {}) {
    const key = token();
    if (!key) throw Object.assign(new Error('expired'), { status: 401 });
    const stop = new AbortController(), wait = setTimeout(() => stop.abort(), 15000);
    try {
      const r = await fetch(url, { ...options, cache: 'no-store', signal: stop.signal, headers: { ...options.headers, Authorization: 'Bearer ' + key } });
      if (r.status === 401) write('google', { token: '', until: 0 });
      if (!r.ok) throw Object.assign(new Error('Google answered ' + r.status), { status: r.status });
      return r;
    } finally { clearTimeout(wait); }
  }
  // Brings both copies together. Resolves true when this phone got something new.
  async function once() {
    const query = new URLSearchParams({ spaces: 'appDataFolder', q: "name='" + NAME + "'", fields: 'files(id)', orderBy: 'createdTime' });
    const files = (await (await call(API + '?' + query)).json()).files || [];
    let remote = { days: {}, games: [] }, firstText = '';
    for (const [n, f] of files.entries()) {
      const text = await (await call(API + '/' + encodeURIComponent(f.id) + '?alt=media')).text();
      if (n === 0) firstText = text;
      try { remote = merge(remote, JSON.parse(text)); } catch (e) {}   // a damaged copy is replaced below
    }
    const before = JSON.stringify(merge(local(), { days: {}, games: [] }));
    const all = merge(local(), remote), text = JSON.stringify(all);
    for (const [k, d] of Object.entries(all.days)) if (!write('daily.' + k, d)) throw new Error('storage full');
    if (!write('games', all.games)) throw new Error('storage full');
    if (!files.length) {
      const edge = 'math-puzzle-part';
      const body = '--' + edge + '\r\nContent-Type: application/json\r\n\r\n' + JSON.stringify({ name: NAME, parents: ['appDataFolder'] }) +
        '\r\n--' + edge + '\r\nContent-Type: application/json\r\n\r\n' + text + '\r\n--' + edge + '--';
      await call(UPLOAD + '?uploadType=multipart', { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + edge }, body: body });
    } else {
      if (text !== firstText) await call(UPLOAD + '/' + encodeURIComponent(files[0].id) + '?uploadType=media', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text });
      for (const extra of files.slice(1)) await call(API + '/' + encodeURIComponent(extra.id), { method: 'DELETE' });   // two devices started at once
    }
    write('google.at', Date.now());
    return text !== before;
  }

  // One run at a time; a request during a run is served by another run after it.
  let running = null, again = false;
  function now() {
    if (running) { again = true; return running; }
    running = (async () => {
      let changed = false;
      do { again = false; changed = await once() || changed; } while (again);
      return changed;
    })().finally(() => { running = null; });
    return running;
  }

  return { state, signInUrl, arrive, signOut, now, merge, mergeDay, local, busy: () => !!running, lastAt: () => read('google.at', 0) };
})();

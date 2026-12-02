// Accounts with a sign-in key and a password, kept in a small "dummy database": one localStorage entry (mpdb) on this
// phone, with one record per account holding a salted password hash and that account's progress. Nothing leaves the
// phone, so it is NOT real security: anyone who can open this browser's storage can read the records. It exists so
// that several players can keep their own progress on one device, and so that a real server can replace the store
// below later without touching the rest of the app (same calls: create, check, load, save, remove).
'use strict';

const Account = (() => {
  const DB = 'mpdb', ROUNDS = 150000;
  const KEY_OK = /^[a-z0-9._-]{3,32}$/;

  // ---- the dummy database ----
  const store = {
    all() { try { const d = JSON.parse(localStorage.getItem(DB)); return d && d.users ? d : { v: 1, users: {} }; } catch (e) { return { v: 1, users: {} }; } },
    put(db) { try { localStorage.setItem(DB, JSON.stringify(db)); return true; } catch (e) { return false; } },
    get(key) { return this.all().users[key] || null; },
    set(key, record) { const db = this.all(); db.users[key] = record; return this.put(db); },
    remove(key) { const db = this.all(); delete db.users[key]; return this.put(db); },
  };

  const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  async function hash(password, salt) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: ROUNDS }, material, 256);
    return hex(new Uint8Array(bits));
  }
  const fromHex = text => new Uint8Array(text.match(/../g).map(h => parseInt(h, 16)));
  const clean = key => String(key || '').trim().toLowerCase();

  // ---- who is signed in ----
  const current = () => { const k = read('account', ''); return k && store.get(k) ? k : ''; };
  const signedIn = () => !!current();

  // Returns '' when it worked, else the reason: 'badKey', 'badPassword', 'taken', 'unknown', 'wrong', 'storage', 'unsupported'.
  async function create(keyText, password) {
    const key = clean(keyText);
    if (!crypto || !crypto.subtle) return 'unsupported';
    if (!KEY_OK.test(key)) return 'badKey';
    if (typeof password !== 'string' || password.length < 6) return 'badPassword';
    if (store.get(key)) return 'taken';
    const salt = crypto.getRandomValues(new Uint8Array(16));
    // Whatever was played before signing up becomes the first progress of the account.
    const record = { salt: hex(salt), hash: await hash(password, salt), created: Date.now(), updated: Date.now(), data: Sync.local() };
    if (!store.set(key, record)) return 'storage';
    write('account', key);
    return '';
  }
  async function check(keyText, password) {
    const key = clean(keyText), record = store.get(key);
    if (!crypto || !crypto.subtle) return 'unsupported';
    if (!record) return 'unknown';
    if (await hash(password || '', fromHex(record.salt)) !== record.hash) return 'wrong';
    write('account', key);
    return '';
  }

  // ---- progress ----
  function apply(all) {
    for (const [k, d] of Object.entries(all.days)) if (!write('daily.' + k, d)) return false;
    return write('games', all.games);
  }
  // Brings the account's copy and this phone's progress together; nothing is lost. Resolves true when this phone got something new.
  function sync() {
    const key = current();
    if (!key) return Promise.resolve(false);
    const record = store.get(key), mine = Sync.local();
    const before = JSON.stringify(Sync.merge(mine, { days: {}, games: [] }));
    const all = Sync.merge(mine, record.data || { days: {}, games: [] });
    if (!apply(all)) return Promise.reject(new Error('storage full'));
    record.data = all; record.updated = Date.now();
    if (!store.set(key, record)) return Promise.reject(new Error('storage full'));
    return Promise.resolve(JSON.stringify(all) !== before);
  }
  // Signing out saves the progress to the account and empties this phone of it, so the next player starts clean.
  async function leave() {
    const key = current();
    if (key) {
      try { await sync(); } catch (e) { return false; }
      try { for (const k of Object.keys(localStorage)) if (/^mp\.daily\.\d{8}$/.test(k) || k === 'mp.games') localStorage.removeItem(k); localStorage.removeItem('mp.account'); } catch (e) { return false; }
    }
    return true;
  }
  // Deleting an account removes its record and its progress for good.
  function remove() {
    const key = current();
    if (!key) return false;
    store.remove(key);
    try { for (const k of Object.keys(localStorage)) if (/^mp\.daily\.\d{8}$/.test(k) || k === 'mp.games') localStorage.removeItem(k); localStorage.removeItem('mp.account'); } catch (e) {}
    return true;
  }

  return { current, signedIn, create, check, sync, leave, remove, count: () => Object.keys(store.all().users).length, updated: () => { const r = store.get(current()); return r ? r.updated : 0; } };
})();

// The facility wiki (MediaWiki), reached with MFF's one service account
// (a "bot password"). Config comes from coreApi.getModuleConfig():
//   WIKI_URL           the folder that holds api.php, e.g. http://127.0.0.1:8081/wiki
//   WIKI_BOT_USER      the bot password's login name, e.g. MFF-bot@mff
//   WIKI_BOT_PASSWORD  the bot password itself
// With no WIKI_URL there is no wiki and the module works without it.
const TIMEOUT_MS = 15000;

class WikiError extends Error {
  constructor(code, message) {
    super(message || code);
    this.code = code;
  }
}

function settings(config) {
  const url = String(config.WIKI_URL || '').trim().replace(/\/+$/, '').replace(/\/api\.php$/, '');
  if (!url) return null;
  return { url, user: String(config.WIKI_BOT_USER || ''), password: String(config.WIKI_BOT_PASSWORD || '') };
}

function createClient(getConfig) {
  let cookies = new Map();
  let csrf = null;
  let signingIn = null;

  const conf = () => settings(getConfig());
  const enabled = () => !!conf();

  function cookieHeader() {
    return [...cookies.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
  }
  function keepCookies(res) {
    const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
    for (const line of list) {
      const [pair] = line.split(';');
      const at = pair.indexOf('=');
      if (at > 0) cookies.set(pair.slice(0, at).trim(), pair.slice(at + 1).trim());
    }
  }

  async function raw(params, { post = false, timeout = TIMEOUT_MS } = {}) {
    const c = conf();
    if (!c) throw new WikiError('nowiki', 'No wiki is set up.');
    const body = new URLSearchParams({ format: 'json', formatversion: '2', ...params });
    const endpoint = `${c.url}/api.php`;
    const res = await fetch(post ? endpoint : `${endpoint}?${body}`, {
      method: post ? 'POST' : 'GET',
      headers: {
        'User-Agent': 'MFF-help/1.0',
        Cookie: cookieHeader(),
        ...(post ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {})
      },
      body: post ? body : undefined,
      signal: AbortSignal.timeout(timeout),
      redirect: 'manual'
    });
    keepCookies(res);
    if (!res.ok) throw new WikiError('http', `The wiki answered ${res.status}.`);
    const data = await res.json();
    if (data.error) throw new WikiError(data.error.code, data.error.info);
    return data;
  }

  async function signIn() {
    const c = conf();
    cookies = new Map();
    csrf = null;
    const { query } = await raw({ action: 'query', meta: 'tokens', type: 'login' });
    const result = await raw({ action: 'login', lgname: c.user, lgpassword: c.password, lgtoken: query.tokens.logintoken }, { post: true });
    if (result.login?.result !== 'Success') throw new WikiError('login', 'MFF could not sign in to the wiki. Check the service account.');
  }
  function ensureSignedIn() {
    if (!signingIn) signingIn = signIn().catch(err => { signingIn = null; throw err; });
    return signingIn;
  }

  // Every call asserts that MFF is signed in; a lost session signs in again once.
  async function call(params, opts = {}) {
    await ensureSignedIn();
    try {
      return await raw({ ...params, assert: 'user' }, opts);
    } catch (err) {
      if (!['assertuserfailed', 'assertbotfailed', 'notloggedin', 'badtoken'].includes(err.code)) throw err;
      signingIn = null;
      await ensureSignedIn();
      if (params.token) params = { ...params, token: await token() };
      return raw({ ...params, assert: 'user' }, opts);
    }
  }

  async function token() {
    if (!csrf) {
      const { query } = await call({ action: 'query', meta: 'tokens', type: 'csrf' });
      csrf = query.tokens.csrftoken;
    }
    return csrf;
  }
  async function write(params, opts) {
    try {
      return await call({ ...params, token: await token() }, { post: true, ...opts });
    } catch (err) {
      if (err.code !== 'badtoken') throw err;
      csrf = null;
      return call({ ...params, token: await token() }, { post: true, ...opts });
    }
  }

  // Every page of the given result, following "continue".
  async function queryAll(params, pick) {
    const found = [];
    let cont = {};
    for (let round = 0; round < 200; round += 1) {
      const data = await call({ action: 'query', ...params, ...cont });
      found.push(...pick(data));
      if (!data.continue) break;
      cont = data.continue;
    }
    return found;
  }

  // A file the wiki serves (an image on a page), with the service account's sign-in.
  async function fetchFile(src, maxBytes) {
    const c = conf();
    const url = new URL(src, `${c.url}/`);
    if (url.origin !== new URL(c.url).origin) return null;
    await ensureSignedIn();
    const res = await fetch(url, { headers: { Cookie: cookieHeader(), 'User-Agent': 'MFF-help/1.0' }, signal: AbortSignal.timeout(TIMEOUT_MS), redirect: 'manual' });
    if (!res.ok) return null;
    const type = (res.headers.get('content-type') || '').split(';')[0].trim();
    const length = Number(res.headers.get('content-length') || 0);
    if (length > maxBytes) return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length > maxBytes) return null;
    return { type, buffer };
  }

  return { enabled, call, write, queryAll, fetchFile, siteUrl: () => conf()?.url || '' };
}

module.exports = { createClient, WikiError };

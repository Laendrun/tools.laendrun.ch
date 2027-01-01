// Cloudflare Workers entry point. The files of the site are served before this runs, so only
// /api/ really arrives here. It stores the finds (finds.html) and lets the owner edit them (admin.html).

const SESSION_DAYS = 90;
const COLORS = ["purple", "green", "red", "sand", "blue", "black"]; // shown by find-card.js

// The table and its first entries, made the first time that the site uses an empty database.
const SETUP = [
  `CREATE TABLE finds (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT NOT NULL,
    tags TEXT NOT NULL,
    color TEXT NOT NULL,
    created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `INSERT INTO finds (name, url, description, tags, color) VALUES
    ('Reticulum', 'https://reticulum.network/', 'Software for building your own encrypted networks, over anything from LoRa radios to ordinary cables. It doesn''t need the internet, and nobody is in charge of the network.', '["network","radio"]', 'purple'),
    ('Cooklang', 'https://cooklang.org/', 'A way to write recipes as simple text files that people can read and apps can understand. Game Vault does the same for the rules of my games.', '["open format","cooking"]', 'green')`,
];

const fail = (status, message) => {
  throw Object.assign(new Error(message), { status });
};
const json = (body, headers = {}, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    try {
      return await api(request, url, env);
    } catch (err) {
      if (!err.status) console.error(err);
      return json({ error: err.status ? err.message : "Something went wrong on the server." }, {}, err.status ?? 500);
    }
  },
};

// ---------- Signing in ----------

// The cookie holds the day it ends and a signature made with the password.
// Changing ADMIN_PASSWORD therefore signs every device out.
const bytes = (text) => new TextEncoder().encode(text);
const signingKey = (env) =>
  crypto.subtle.importKey("raw", bytes(env.ADMIN_PASSWORD), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

async function newSession(env) {
  const ends = String(Date.now() + SESSION_DAYS * 86400000);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", await signingKey(env), bytes(`session ${ends}`)));
  return `${ends}.${[...signature].map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

async function signedIn(request, env) {
  const [, ends, hex] = /(?:^|;\s*)admin=(\d{13})\.([0-9a-f]{64})(?:;|$)/.exec(request.headers.get("cookie") ?? "") ?? [];
  if (!env.ADMIN_PASSWORD || !ends || Number(ends) < Date.now()) return false;
  const signature = Uint8Array.from(hex.match(/../g), (pair) => parseInt(pair, 16));
  return crypto.subtle.verify("HMAC", await signingKey(env), signature, bytes(`session ${ends}`));
}

// Comparing hashes means that the timing says nothing about the password.
async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map((text) => crypto.subtle.digest("SHA-256", bytes(text))));
  return String(new Uint8Array(x)) === String(new Uint8Array(y));
}

// ---------- What the form sends ----------

async function body(request) {
  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) fail(415, "Expected JSON.");
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") fail(400, "That request can't be read.");
  return data;
}

function cleanText(value, label, max) {
  const text = String(value ?? "").trim();
  if (!text) fail(400, `${label} is missing.`);
  if (text.length > max) fail(400, `${label} is too long. The limit is ${max} characters.`);
  return text;
}

function cleanUrl(value) {
  const text = cleanText(value, "The link", 2000);
  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch {}
  if (!url || !/^https?:$/.test(url.protocol) || !url.hostname.includes(".") || url.username) {
    fail(400, "That link isn't a web address.");
  }
  return url.href;
}

function cleanFind(data) {
  const tags = (Array.isArray(data.tags) ? data.tags : []).map((tag) => String(tag).trim().toLowerCase()).filter(Boolean);
  if (tags.length > 6 || tags.some((tag) => tag.length > 30)) fail(400, "Use at most 6 tags of 30 characters each.");
  return [
    cleanText(data.name, "The name", 80),
    cleanUrl(data.url),
    cleanText(data.description, "The description", 600),
    JSON.stringify([...new Set(tags)]),
    COLORS.includes(data.color) ? data.color : COLORS[0],
  ];
}

// ---------- API ----------

// Runs a query, and sets the table up first if the database doesn't have it yet.
async function query(db, text, ...values) {
  const run = async () => (await db.prepare(text).bind(...values).all()).results;
  try {
    return await run();
  } catch (err) {
    if (!/no such table: finds\b/.test(err.message)) throw err;
  }
  await db.batch(SETUP.map((step) => db.prepare(step))).catch((err) => {
    if (!/already exists/.test(err.message)) throw err; // another visitor was first
  });
  return run();
}

const FIELDS = "id, name, url, description, tags, color";
const asFind = (row) => ({ ...row, tags: JSON.parse(row.tags) });

async function api(request, url, env) {
  const call = `${request.method} ${url.pathname.slice(5)}`;
  const origin = request.headers.get("origin");
  if (request.method !== "GET" && origin && origin !== url.origin) fail(403, "This request comes from another site.");
  const cookie = (value, age) => ({
    "set-cookie": `admin=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${age}${url.protocol === "https:" ? "; Secure" : ""}`,
  });

  if (call === "GET session") return json({ signedIn: await signedIn(request, env) });

  if (call === "POST login") {
    if (!env.ADMIN_PASSWORD) fail(503, "ADMIN_PASSWORD isn't set in Cloudflare yet.");
    const key = request.headers.get("cf-connecting-ip") ?? "unknown";
    if (!(await env.LOGIN_LIMIT.limit({ key })).success) fail(429, "Too many attempts. Wait a minute, then try again.");
    if (!(await same(String((await body(request)).password ?? ""), env.ADMIN_PASSWORD))) fail(401, "That isn't the password.");
    return json({}, cookie(await newSession(env), SESSION_DAYS * 86400));
  }
  if (call === "POST logout") return json({}, cookie("", 0));

  if (!env.DB) fail(503, "There is no database here.");
  if (call === "GET finds") {
    return json({ finds: (await query(env.DB, `SELECT ${FIELDS} FROM finds ORDER BY id DESC`)).map(asFind) });
  }

  // Everything below changes the list.
  const id = Number(/^(?:PUT|DELETE) finds\/(\d{1,15})$/.exec(call)?.[1]);
  if (call !== "POST finds" && !id) fail(404, "There is nothing here.");
  if (!(await signedIn(request, env))) fail(401, "Please sign in again.");

  if (request.method === "DELETE") {
    await query(env.DB, "DELETE FROM finds WHERE id = ?", id);
    return json({});
  }
  const values = cleanFind(await body(request));
  const [row] = id
    ? await query(env.DB, `UPDATE finds SET name = ?, url = ?, description = ?, tags = ?, color = ? WHERE id = ? RETURNING ${FIELDS}`, ...values, id)
    : await query(env.DB, `INSERT INTO finds (name, url, description, tags, color) VALUES (?, ?, ?, ?, ?) RETURNING ${FIELDS}`, ...values);
  if (!row) fail(404, "This entry doesn't exist any more.");
  return json({ find: asFind(row) });
}

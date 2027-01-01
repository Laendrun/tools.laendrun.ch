import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import worker from "../worker.js";

// The parts of D1 that worker.js uses, on a database in memory.
function site(extra = {}) {
  const sql = new DatabaseSync(":memory:");
  const prepare = (text, args = []) => ({
    bind: (...values) => prepare(text, values),
    all: async () => ({ results: sql.prepare(text).all(...args) }),
  });
  const batch = async (steps) => {
    for (const step of steps) await step.all();
  };
  const env = { DB: { prepare, batch }, ADMIN_PASSWORD: "right", LOGIN_LIMIT: { limit: async () => ({ success: true }) }, ...extra };
  const call = async (method, path, { data, cookie, headers } = {}) => {
    const answer = await worker.fetch(new Request(`https://t.test/api/${path}`, {
      method,
      headers: { ...(data && { "content-type": "application/json" }), ...(cookie && { cookie }), ...headers },
      body: data && JSON.stringify(data),
    }), env);
    return { status: answer.status, body: await answer.json(), cookie: answer.headers.get("set-cookie") };
  };
  const signIn = async () => (await call("POST", "login", { data: { password: "right" } })).cookie.split(";")[0];
  return { call, signIn, env };
}
const sample = { name: "A", url: "example.com/x", description: "B", tags: ["Net", "net", " "], color: "red" };

test("an empty database gets its table and two entries once", async () => {
  const { call, signIn } = site();
  const cookie = await signIn();
  const { finds } = (await call("GET", "finds")).body;
  assert.deepEqual(finds.map((find) => find.name), ["Cooklang", "Reticulum"]);
  for (const { id } of finds) await call("DELETE", `finds/${id}`, { cookie });
  assert.deepEqual((await call("GET", "finds")).body.finds, []);
});

test("the owner adds, changes and deletes", async () => {
  const { call, signIn } = site();
  const cookie = await signIn();
  const { find } = (await call("POST", "finds", { cookie, data: sample })).body;
  assert.deepEqual(find, { id: 3, name: "A", url: "https://example.com/x", description: "B", tags: ["net"], color: "red" });
  const changed = await call("PUT", "finds/3", { cookie, data: { ...sample, name: "C" } });
  assert.equal(changed.body.find.name, "C");
  assert.equal((await call("GET", "finds")).body.finds[0].name, "C");
  await call("DELETE", "finds/3", { cookie });
  assert.equal((await call("PUT", "finds/3", { cookie, data: sample })).status, 404);
});

test("nobody else can change the list", async () => {
  const { call, signIn, env } = site();
  const cookie = await signIn();
  const ends = Date.now() + 1e9;
  for (const bad of [undefined, "admin=", `admin=${ends}.${"0".repeat(64)}`, cookie.replace(/=\d/, "=9")]) {
    assert.equal((await call("POST", "finds", { cookie: bad, data: sample })).status, 401);
    assert.equal((await call("PUT", "finds/1", { cookie: bad, data: sample })).status, 401);
    assert.equal((await call("DELETE", "finds/1", { cookie: bad })).status, 401);
  }
  assert.equal((await call("POST", "finds", { cookie, data: sample, headers: { origin: "https://evil.test" } })).status, 403);
  env.ADMIN_PASSWORD = "changed";
  assert.equal((await call("POST", "finds", { cookie, data: sample })).status, 401);
  assert.equal((await call("GET", "finds")).body.finds.length, 2);
});

test("sign-in refuses wrong, missing and repeated passwords", async () => {
  const { call, signIn } = site();
  assert.equal((await call("POST", "login", { data: { password: "wrong" } })).status, 401);
  const cookie = await signIn();
  assert.equal((await call("GET", "session", { cookie })).body.signedIn, true);
  assert.equal((await call("GET", "session")).body.signedIn, false);
  const unset = site({ ADMIN_PASSWORD: undefined });
  assert.equal((await unset.call("POST", "login", { data: {} })).status, 503);
  assert.equal((await unset.call("POST", "finds", { cookie, data: sample })).status, 401);
  const busy = site({ LOGIN_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal((await busy.call("POST", "login", { data: { password: "right" } })).status, 429);
});

test("only web addresses and complete entries are accepted", async () => {
  const { call, signIn } = site();
  const cookie = await signIn();
  for (const wrong of [{ url: "javascript:alert(1)" }, { url: "javascript://x.y/%0aalert(1)" }, { url: "ftp://a.b" }, { url: "hello" }, { url: "" }, { name: " " }, { description: "" }, { description: "x".repeat(601) }]) {
    assert.equal((await call("POST", "finds", { cookie, data: { ...sample, ...wrong } })).status, 400, JSON.stringify(wrong));
  }
});

test("a preview without a database says so", async () => {
  assert.equal((await site({ DB: undefined }).call("GET", "finds")).status, 503);
});

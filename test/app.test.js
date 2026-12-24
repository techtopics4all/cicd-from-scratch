import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let base;
const auth = { "Content-Type": "application/json", Authorization: "Bearer test-key" };

before(async () => {
  const app = createApp({ apiKey: "test-key", version: "test" });
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test("GET /health returns ok and the version", async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok", version: "test" });
});

test("POST /notes creates a note", async () => {
  const res = await fetch(`${base}/notes`, {
    method: "POST", headers: auth, body: JSON.stringify({ text: "Buy milk" }),
  });
  assert.equal(res.status, 201);
  const note = await res.json();
  assert.equal(note.text, "Buy milk");
  assert.equal(typeof note.id, "number");
});

test("POST /notes without the API key is refused", async () => {
  const res = await fetch(`${base}/notes`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: "Hi" }),
  });
  assert.equal(res.status, 401);
});

test("POST /notes with empty text is a 400", async () => {
  const res = await fetch(`${base}/notes`, {
    method: "POST", headers: auth, body: JSON.stringify({ text: "   " }),
  });
  assert.equal(res.status, 400);
});

test("GET /notes?search= ignores upper and lower case", async () => {
  await fetch(`${base}/notes`, {
    method: "POST", headers: auth, body: JSON.stringify({ text: "Call the dentist" }),
  });
  const res = await fetch(`${base}/notes?search=DENTIST`);
  const found = await res.json();
  assert.equal(found.length, 1);
  assert.equal(found[0].text, "Call the dentist");
});

test("GET /notes/:id returns 404 for a missing note", async () => {
  const res = await fetch(`${base}/notes/999`);
  assert.equal(res.status, 404);
});

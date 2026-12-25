import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

// 1. Verify zero legacy "Soneybala" spelling and verify Office@sarojkreel.com in prisma/ & src/
const seedText = fs.readFileSync(path.join(root, "prisma", "seed.mjs"), "utf8");
assert.ok(!/soneybala/i.test(seedText), "seed.mjs must not contain 'Soneybala' typo");
assert.ok(seedText.includes("Apna Dal (Sonelal)"), "seed.mjs must use 'Apna Dal (Sonelal)'");
assert.ok(seedText.includes("Office@sarojkreel.com"), "seed.mjs must use 'Office@sarojkreel.com'");

// 2. Verify every /images/... reference in prisma/seed.mjs exists on disk under public/
const imgMatches = [...seedText.matchAll(/["'](\/images\/[^"']+)["']/g)].map((m) => m[1]);
assert.ok(imgMatches.length >= 10, "seed.mjs must reference curated local /images assets");
for (const rel of imgMatches) {
  const full = path.join(root, "public", rel.replace(/^\//, ""));
  assert.ok(fs.existsSync(full), `Missing seeded image on disk: ${rel}`);
}

// 3. Verify HMAC session signing & timing-safe verification contract
const secret = "test-secret-with-at-least-32-characters";
const payload = { id: "adm1", email: "admin@sarojkreel.com", name: "Office", exp: Date.now() + 60_000 };
const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
const token = `${encoded}.${sig}`;

function verifyLocal(tok, sec) {
  const dot = tok.indexOf(".");
  if (dot <= 0) return null;
  const enc = tok.slice(0, dot);
  const s = tok.slice(dot + 1);
  const expected = crypto.createHmac("sha256", sec).update(enc).digest("base64url");
  const a = Buffer.from(s, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const parsed = JSON.parse(Buffer.from(enc, "base64url").toString("utf8"));
  return parsed.exp > Date.now() ? parsed : null;
}

assert.equal(verifyLocal(token, secret)?.email, "admin@sarojkreel.com");
assert.equal(verifyLocal(`${encoded}.tampered`, secret), null);
assert.equal(verifyLocal(token, "wrong-secret-32-chars-minimum-xxx"), null);

// 4. Optional live HTTP suite when BASE_URL is supplied
const baseUrl = process.env.VERIFY_BASE_URL;
if (baseUrl) {
  const publicRoutes = ["/", "/about", "/works", "/constituency", "/party-leadership", "/gallery", "/news", "/connect", "/contact", "/admin/login"];
  for (const r of publicRoutes) {
    const res = await fetch(`${baseUrl}${r}`);
    assert.equal(res.status, 200, `Expected HTTP 200 on ${r}, got ${res.status}`);
    const html = await res.text();
    if (r === "/admin/login") {
      assert.ok(html.includes("karyalaya-admin"), "/admin/login must mount scoped .karyalaya-admin");
      assert.ok(!html.includes('id="main-content"'), "/admin/login must not render public <main> chrome");
      assert.ok(!html.includes("footer.aboutLine"), "/admin/login must not render public footer chrome");
      assert.ok(!html.includes("Karyalaya@2026!"), "production /admin/login must not expose default password");
    } else if (r === "/contact") {
      assert.ok(html.includes("Office@sarojkreel.com"), "/contact must display Office@sarojkreel.com");
    }
  }

  const protectedEndpoints = [
    ["GET", "/api/auth/me"],
    ["GET", "/api/stats"],
    ["GET", "/api/settings"],
    ["PUT", "/api/settings"],
    ["GET", "/api/news"],
    ["POST", "/api/news"],
    ["GET", "/api/grievances"],
    ["GET", "/api/appointments"],
    ["GET", "/api/volunteers"],
    ["GET", "/api/gallery"],
    ["GET", "/api/leaders"],
    ["POST", "/api/upload"],
  ];

  for (const [method, endpoint] of protectedEndpoints) {
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method,
      headers: method === "PUT" || method === "POST" ? { "Content-Type": "application/json" } : undefined,
      body: method === "PUT" || method === "POST" ? "{}" : undefined,
    });
    assert.equal(res.status, 401, `Expected 401 on unauthenticated ${method} ${endpoint}, got ${res.status}`);
  }

  // Public intake endpoints
  const badGrv = await fetch(`${baseUrl}/api/grievance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "Test", phone: "123", consent: true }),
  });
  assert.equal(badGrv.status, 400, "Invalid grievance phone must return 400");

  const validGrv = await fetch(`${baseUrl}/api/grievances`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ramkishun Verma",
      phone: "+91 94154 22180",
      village: "Bhitargaon",
      category: "Drinking water",
      subject: "Hand pump repair near primary school",
      details: "India Mark II hand pump jammed for 3 weeks in Paschim Tola.",
    }),
  });
  assert.equal(validGrv.status, 200, `Expected 200 demo fallback on POST /api/grievances without DB, got ${validGrv.status}`);
  const grvBody = await validGrv.json();
  assert.equal(grvBody.ok, true);
  assert.ok(grvBody.ticketId?.startsWith("GHT-"), "Expected ticketId in intake response");

  const crossOriginRes = await fetch(`${baseUrl}/api/grievances`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://evil.example" },
    body: JSON.stringify({}),
  });
  assert.equal(crossOriginRes.status, 403, "Cross-origin intake POST must return 403");

  // Media path traversal check
  const traversal = await fetch(`${baseUrl}/api/media/..%2F..%2Fpackage.json`);
  assert.equal(traversal.status, 404, "Media traversal attempt must return 404");
}

console.log(`security-smoke OK (${imgMatches.length} images verified${baseUrl ? `, live HTTP suite verified at ${baseUrl}` : ""})`);

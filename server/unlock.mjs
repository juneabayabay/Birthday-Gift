import { timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const storePath = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "unlock-attempts.json");

export function passwordsMatch(input, secret) {
  const given = Buffer.from(String(input), "utf8");
  const expected = Buffer.from(String(secret), "utf8");
  if (expected.length === 0) {
    return false;
  }
  const length = Math.max(given.length, expected.length);
  const left = Buffer.alloc(length);
  const right = Buffer.alloc(length);
  given.copy(left);
  expected.copy(right);
  return given.length === expected.length && timingSafeEqual(left, right);
}

function positiveNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function unlockSettings(options = {}) {
  const source = typeof options === "string" ? { secret: options } : options;
  return {
    secret: typeof source.secret === "string" ? source.secret.trim() : "",
    limit: Math.floor(positiveNumber(source.limit, 5)),
    lockoutMs: positiveNumber(source.lockoutHours, 2) * 60 * 60 * 1000,
  };
}

function readStore() {
  try {
    const parsed = JSON.parse(readFileSync(storePath, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store) {
  mkdirSync(dirname(storePath), { recursive: true });
  writeFileSync(storePath, JSON.stringify(store));
}

function clientKey(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const raw =
    typeof forwarded === "string" && forwarded.trim().length > 0
      ? forwarded.split(",")[0].trim()
      : (req.socket?.remoteAddress ?? "unknown");
  return raw.replace(/^::ffff:/, "");
}

export function nextAttempt(row, { ok, now, limit, lockoutMs }) {
  const current = row && typeof row === "object" ? row : { failures: 0, until: 0 };
  const failures = Number(current.failures) || 0;
  const until = Number(current.until) || 0;
  const passed = current.passed === true;
  const locked = until > now;

  if (ok) {
    return { row: { failures: 0, until: 0, passed: true }, status: 200, retryAt: 0 };
  }
  if (locked) {
    return { row: { failures, until, passed }, status: 429, retryAt: until };
  }

  const nextFailures = failures + 1;
  if (nextFailures >= limit) {
    const retryAt = now + lockoutMs;
    return { row: { failures: 0, until: retryAt, passed: false }, status: 429, retryAt };
  }
  return { row: { failures: nextFailures, until: 0, passed }, status: 401, retryAt: 0 };
}

function readBody(req, limit = 2048) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error("too-large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(body));
}

export async function handleUnlock(req, res, options = {}) {
  if (req.method !== "POST") {
    res.writeHead(405, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      Allow: "POST",
    });
    res.end(JSON.stringify({ ok: false }));
    return;
  }

  let password = "";
  try {
    const raw = await readBody(req);
    const data = raw ? JSON.parse(raw) : {};
    password = typeof data.password === "string" ? data.password.trim() : "";
  } catch (error) {
    const status = error && error.status === 413 ? 413 : 400;
    send(res, status, { ok: false });
    return;
  }

  const { secret, limit, lockoutMs } = unlockSettings(options);
  if (!secret) {
    send(res, 503, { ok: false });
    return;
  }

  const now = Date.now();
  const store = readStore();
  for (const key of Object.keys(store)) {
    const until = Number(store[key]?.until) || 0;
    if (until > 0 && until <= now) {
      delete store[key];
    }
  }

  const key = clientKey(req);
  const decision = nextAttempt(store[key], {
    ok: passwordsMatch(password, secret),
    now,
    limit,
    lockoutMs,
  });

  if (decision.row) {
    store[key] = decision.row;
  } else {
    delete store[key];
  }
  writeStore(store);

  if (decision.status === 200) {
    send(res, 200, { ok: true });
    return;
  }
  if (decision.status === 429) {
    send(res, 429, { ok: false, retryAt: decision.retryAt });
    return;
  }
  send(res, 401, { ok: false });
}

function calendarDate(value) {
  const text = typeof value === "string" ? value.trim() : "";
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
}

export async function handleBirthday(req, res, options = {}) {
  if (req.method !== "POST") {
    res.writeHead(405, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      Allow: "POST",
    });
    res.end(JSON.stringify({ ok: false }));
    return;
  }

  let birthday = "";
  try {
    const raw = await readBody(req);
    const data = raw ? JSON.parse(raw) : {};
    birthday = calendarDate(data.birthday);
  } catch (error) {
    const status = error && error.status === 413 ? 413 : 400;
    send(res, status, { ok: false });
    return;
  }

  if (!birthday) {
    send(res, 400, { ok: false });
    return;
  }

  const expected = calendarDate(options.birthday);
  const { limit, lockoutMs } = unlockSettings(options);
  if (!expected) {
    send(res, 503, { ok: false });
    return;
  }

  const now = Date.now();
  const store = readStore();
  const key = clientKey(req);
  const row = store[key];
  const locked = (Number(row?.until) || 0) > now;
  if (!row?.passed) {
    send(res, locked ? 429 : 401, locked ? { ok: false, retryAt: Number(row.until) } : { ok: false });
    return;
  }

  const decision = nextAttempt(row, {
    ok: passwordsMatch(birthday, expected),
    now,
    limit,
    lockoutMs,
  });

  if (decision.status === 200) {
    delete store[key];
  } else if (decision.row) {
    store[key] = decision.row;
  }
  writeStore(store);

  if (decision.status === 200) {
    send(res, 200, { ok: true });
    return;
  }
  if (decision.status === 429) {
    send(res, 429, { ok: false, retryAt: decision.retryAt });
    return;
  }
  send(res, 401, { ok: false });
}

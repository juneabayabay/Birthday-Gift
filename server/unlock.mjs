import { timingSafeEqual } from "node:crypto";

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

export async function handleUnlock(req, res, secret) {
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
    res.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify({ ok: false }));
    return;
  }

  const configured = typeof secret === "string" ? secret.trim() : "";
  if (!configured) {
    res.writeHead(503, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify({ ok: false }));
    return;
  }

  const ok = passwordsMatch(password, configured);
  res.writeHead(ok ? 200 : 401, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify({ ok }));
}

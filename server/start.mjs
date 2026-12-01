import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleBirthday, handleUnlock } from "./unlock.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = resolve(root, "dist");
const port = Number(process.env.PORT) || 4173;

function loadEnvFile() {
  const path = join(root, ".env");
  if (!existsSync(path)) {
    return;
  }
  const text = createReadStream(path);
  return new Promise((resolveFile, reject) => {
    let raw = "";
    text.setEncoding("utf8");
    text.on("data", (chunk) => {
      raw += chunk;
    });
    text.on("end", () => {
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) {
          continue;
        }
        const eq = trimmed.indexOf("=");
        if (eq <= 0) {
          continue;
        }
        const key = trimmed.slice(0, eq).trim();
        let value = trimmed.slice(eq + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        if (process.env[key] === undefined) {
          process.env[key] = value;
        }
      }
      resolveFile();
    });
    text.on("error", reject);
  });
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function sendFile(res, file) {
  const type = types[extname(file).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
  createReadStream(file).pipe(res);
}

await loadEnvFile();

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
  if (url.pathname === "/api/unlock") {
    await handleUnlock(req, res, {
      secret: process.env.GIFT_PASSWORD ?? "",
      limit: process.env.GIFT_ATTEMPT_LIMIT,
      lockoutHours: process.env.GIFT_LOCKOUT_HOURS,
    });
    return;
  }
  if (url.pathname === "/api/birthday") {
    await handleBirthday(req, res, {
      birthday: process.env.GIFT_BIRTHDAY ?? "",
      limit: process.env.GIFT_ATTEMPT_LIMIT,
      lockoutHours: process.env.GIFT_LOCKOUT_HOURS,
    });
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }

  const relative = decodeURIComponent(url.pathname).replace(/^[/\\]+/, "");
  const filePath = resolve(dist, relative);
  const distRoot = dist.endsWith(sep) ? dist : dist + sep;
  if (filePath !== dist && !filePath.startsWith(distRoot)) {
    res.writeHead(403);
    res.end();
    return;
  }

  let target = filePath;
  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, "index.html");
  }
  if (!existsSync(target) || !statSync(target).isFile()) {
    target = join(dist, "index.html");
  }
  if (!existsSync(target)) {
    res.writeHead(404);
    res.end("Build the site first.");
    return;
  }
  if (req.method === "HEAD") {
    res.writeHead(200);
    res.end();
    return;
  }
  sendFile(res, target);
});

server.listen(port, () => {
  console.log(`Gift is ready at http://localhost:${port}`);
});

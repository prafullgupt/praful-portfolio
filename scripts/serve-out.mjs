import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const OUT_DIR = path.resolve(process.cwd(), "out");

function getLanIpv4Addresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const entries of Object.values(interfaces)) {
    if (!entries) continue;
    for (const entry of entries) {
      if (entry.family === "IPv4" && !entry.internal) {
        addresses.push(entry.address);
      }
    }
  }
  return addresses;
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

function resolveStaticFile(urlPath) {
  let cleanPath = "/";
  try {
    cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  } catch {
    return null;
  }

  const trimmedPath = cleanPath === "/" ? "/" : cleanPath.replace(/\/+$/, "");
  const safeRelative = path
    .normalize(trimmedPath)
    .replace(/^(\.\.(\/|\\|$))+/, "")
    .replace(/^\/+/, "");

  const candidates =
    trimmedPath === "/"
      ? [path.join(OUT_DIR, "index.html")]
      : [
          path.join(OUT_DIR, safeRelative),
          path.join(OUT_DIR, `${safeRelative}.html`),
          path.join(OUT_DIR, safeRelative, "index.html"),
        ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(OUT_DIR + path.sep)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return { filePath: candidate, status: 200 };
    }
  }

  const notFoundPath = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(notFoundPath)) {
    return { filePath: notFoundPath, status: 404 };
  }
  return null;
}

function getLatestMtimeMs(dirPath) {
  if (!fs.existsSync(dirPath)) return 0;
  let latest = 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      latest = Math.max(latest, getLatestMtimeMs(full));
    } else if (entry.isFile()) {
      latest = Math.max(latest, fs.statSync(full).mtimeMs);
    }
  }
  return latest;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error('Error: "out" directory not found. Run "npm run build" first.');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const resolved = resolveStaticFile(req.url || "/");
  if (!resolved) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(resolved.filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  res.writeHead(resolved.status, {
    "Content-Type": contentType,
    "Cache-Control": "no-store, must-revalidate",
  });
  fs.createReadStream(resolved.filePath).pipe(res);
});

server.on("error", (err) => {
  if (err && typeof err === "object" && err.code === "EADDRINUSE") {
    console.error(`Error: Port ${PORT} is already in use. Try "PORT=3001 npm start".`);
  } else {
    console.error("Server error:", err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  const lanIps = HOST === "0.0.0.0" || HOST === "::" ? getLanIpv4Addresses() : [];
  console.log("\n  ▲ Static Portfolio Server");
  console.log(`  - Local:        http://localhost:${PORT}`);
  if (lanIps.length > 0) {
    for (const ip of lanIps) {
      console.log(`  - Network:      http://${ip}:${PORT}`);
    }
  } else if (HOST !== "0.0.0.0" && HOST !== "::") {
    console.log(`  - Network:      http://${HOST}:${PORT}`);
  }
  const indexHtml = path.join(OUT_DIR, "index.html");
  const buildMtime = fs.existsSync(indexHtml) ? fs.statSync(indexHtml).mtimeMs : 0;
  const sourceMtime = Math.max(
    getLatestMtimeMs(path.resolve(process.cwd(), "app")),
    getLatestMtimeMs(path.resolve(process.cwd(), "lib"))
  );
  if (buildMtime > 0 && sourceMtime > buildMtime) {
    console.log("  ! Note: Source files changed after last build.");
    console.log('    Run "npm run dev" for instant live edits, or "npm run build" before "npm start".');
  }
  console.log("");
});

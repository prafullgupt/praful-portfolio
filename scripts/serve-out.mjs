import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const OUT_DIR = path.resolve(process.cwd(), "out");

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
  res.writeHead(resolved.status, { "Content-Type": contentType });
  fs.createReadStream(resolved.filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Static portfolio server running at http://localhost:${PORT}`);
});

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "./build.mjs";

const directory = fileURLToPath(new URL("../dist/", import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    const decoded = decodeURIComponent(url.pathname);
    const filename = path.resolve(
      directory,
      "." + decoded,
      decoded.endsWith("/") ? "index.html" : "",
    );
    if (!filename.startsWith(directory)) {
      response.writeHead(403);
      response.end();
      return;
    }
    const details = await stat(filename).catch(() => null);
    if (!details?.isFile()) {
      response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      response.end(await readFile(path.join(directory, "404.html")));
      return;
    }
    response.writeHead(200, {
      "Content-Type":
        types[path.extname(filename)] || "application/octet-stream",
    });
    response.end(await readFile(filename));
  } catch {
    response.writeHead(400);
    response.end("Bad request");
  }
}).listen(port, "127.0.0.1", () =>
  console.log(`Directory: http://127.0.0.1:${port}`),
);

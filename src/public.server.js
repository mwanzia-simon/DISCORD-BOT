import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const publicDirectory = resolve(
  fileURLToPath(new URL("../public/", import.meta.url)),
);
const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff2", "font/woff2"],
]);

export function createPublicServer() {
  return createServer(async (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, {
        Allow: "GET, HEAD",
        "Content-Type": "text/plain; charset=utf-8",
      });
      res.end("Method not allowed");
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(
        new URL(req.url || "/", "http://localhost").pathname,
      );
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Invalid URL path");
      return;
    }

    if (pathname.includes("\0")) {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Invalid URL path");
      return;
    }

    const requestedFile = pathname === "/" ? "index.html" : pathname.slice(1);
    const filePath = resolve(publicDirectory, requestedFile);
    const pathFromPublic = relative(publicDirectory, filePath);

    if (
      pathFromPublic === ".." ||
      pathFromPublic.startsWith(`..${sep}`) ||
      isAbsolute(pathFromPublic)
    ) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    try {
      const content = await readFile(filePath);
      const contentType =
        contentTypes.get(extname(filePath).toLowerCase()) ||
        "application/octet-stream";

      res.writeHead(200, { "Content-Type": contentType });
      res.end(req.method === "HEAD" ? undefined : content);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        (error.code === "ENOENT" || error.code === "EISDIR")
      ) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }

      console.error("Failed to serve static file:", error);
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Unable to load static asset");
    }
  });
}

import { openMedia } from "@/lib/store";

// Serves images and videos uploaded in the admin (stored in MongoDB).
// Addresses look like /media/v1733140000000/hero. The "v…" part changes each
// time a file is replaced, so browsers can cache every version for a long time.
export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const parts = /^v\d+$/.test(path[0] ?? "") ? path.slice(1) : path;
  const name = parts.join("/");
  if (!/^[a-z0-9]+(?:[/-][a-z0-9]+)*$/.test(name)) return new Response("Not found", { status: 404 });

  // Videos are requested in pieces ("Range" requests) so they can start playing early.
  const rangeHeader = request.headers.get("range");
  const probe = await openMedia(name);
  if (!probe) return new Response("Not found", { status: 404 });

  const headers: Record<string, string> = {
    "Content-Type": probe.contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    // Uploaded files are never allowed to run scripts, even an SVG opened directly.
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    "X-Content-Type-Options": "nosniff",
  };

  const match = rangeHeader && /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
  if (match && (match[1] || match[2])) {
    await probe.body.cancel();
    const size = probe.size;
    let start = match[1] ? Number(match[1]) : size - Number(match[2]);
    let end = match[1] && match[2] ? Number(match[2]) : size - 1;
    start = Math.max(0, start);
    end = Math.min(size - 1, end);
    if (start > end) {
      return new Response("Range not satisfiable", { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    const part = await openMedia(name, { start, end });
    if (!part) return new Response("Not found", { status: 404 });
    return new Response(part.body, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }

  return new Response(probe.body, { headers: { ...headers, "Content-Length": String(probe.size) } });
}

import { NextResponse } from "next/server";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { db, hasDatabaseConfigured } from "@/lib/prisma";

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  const safe = path.basename(file);
  if (safe !== file || !/^[a-zA-Z0-9._-]+$/.test(safe)) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const ext = safe.split(".").pop()?.toLowerCase() ?? "";
  const fallbackMime = MIME_BY_EXT[ext];
  if (!fallbackMime) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  if (hasDatabaseConfigured()) {
    try {
      const asset = await db.mediaAsset.findUnique({ where: { filename: safe } });
      if (asset) {
        return new Response(new Uint8Array(asset.data), {
          headers: {
            "Content-Type": asset.mimeType || fallbackMime,
            "Content-Length": String(asset.sizeBytes),
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "public, max-age=604800, stale-while-revalidate=2592000",
          },
        });
      }
    } catch {
      // Fall through to optional local disk lookup
    }
  }

  const fullPath = path.join(process.cwd(), "uploads", safe);
  try {
    const info = await stat(fullPath);
    if (!info.isFile()) {
      return NextResponse.json({ error: "not found" }, { status: 404 });
    }
    const buf = await readFile(fullPath);
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": fallbackMime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}

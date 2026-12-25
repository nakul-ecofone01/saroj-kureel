import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { db, hasDatabaseConfigured } from "@/lib/prisma";
import { authFromRequest } from "@/lib/adminAuth";

const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const MAX_BYTES = Math.floor(2.5 * 1024 * 1024); // 2.5 MB (safe inside Vercel serverless body limit)

function matchesMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  if (mime === "image/jpeg") return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (mime === "image/png") {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mime === "image/gif") {
    const hdr = buf.subarray(0, 6).toString("ascii");
    return hdr === "GIF87a" || hdr === "GIF89a";
  }
  if (mime === "image/webp") {
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

export async function POST(request: Request) {
  const session = authFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ error: "database not configured" }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }

    const ext = ALLOWED_MIME[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, WebP or GIF images are accepted." },
        { status: 415 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 2.5 MB or smaller." },
        { status: 413 }
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    if (!matchesMagicBytes(buf, file.type)) {
      return NextResponse.json(
        { error: "Uploaded file contents do not match image format." },
        { status: 415 }
      );
    }

    const filename = `${Date.now()}-${crypto.randomBytes(5).toString("hex")}.${ext}`;
    await db.mediaAsset.create({
      data: {
        filename,
        mimeType: file.type,
        sizeBytes: buf.length,
        data: buf,
      },
    });

    return NextResponse.json({ url: `/api/media/${filename}` }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}

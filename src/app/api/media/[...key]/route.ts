import { NextResponse } from "next/server";
import { getObject } from "@/lib/media/object-storage";

export async function GET(_request: Request, { params }: { params: Promise<{ key: string[] }> }) {
  try {
    const { key } = await params;
    if (!key.length || key.some((segment) => segment === "..")) return NextResponse.json({ error: "Invalid media key." }, { status: 400 });
    const object = await getObject(key.join("/"));
    if (!object.Body) return NextResponse.json({ error: "Media not found." }, { status: 404 });
    const bytes = await object.Body.transformToByteArray();
    return new NextResponse(Buffer.from(bytes), { headers: { "Content-Type": object.ContentType ?? "application/octet-stream", "Cache-Control": object.CacheControl ?? "public, max-age=3600", "ETag": object.ETag ?? "" } });
  } catch { return NextResponse.json({ error: "Media not found." }, { status: 404 }); }
}

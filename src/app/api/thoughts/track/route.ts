import { NextResponse } from "next/server";
import { recordAdEvent, recordSpotlightEvent } from "@/lib/thoughts/store";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }

  const type = typeof body.type === "string" ? (body.type.trim() as "impression" | "click") : undefined;
  const kind = typeof body.kind === "string" ? body.kind.trim() : undefined;
  const id = typeof body.id === "string" ? body.id.trim() : undefined;
  const placement = typeof body.placement === "string" ? body.placement.trim() : undefined;
  const userId = typeof body.userId === "string" ? body.userId.trim() : undefined;

  if (!type || (type !== "impression" && type !== "click")) {
    return NextResponse.json({ error: "type must be impression or click." }, { status: 422 });
  }
  if (!kind || (kind !== "ad" && kind !== "spotlight")) {
    return NextResponse.json({ error: "kind must be ad or spotlight." }, { status: 422 });
  }
  if (!id || !placement) {
    return NextResponse.json({ error: "id and placement are required." }, { status: 422 });
  }

  if (kind === "ad") recordAdEvent(type, id, placement, userId);
  else recordSpotlightEvent(type, id, placement, userId);

  return NextResponse.json({ recorded: true });
}

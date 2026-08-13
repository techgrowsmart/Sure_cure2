import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const form = await request.formData();
  const field = form.get("field");
  const file = form.get("file");
  if (typeof field !== "string" || !(file instanceof File) || !allowed.has(file.type) || file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "A JPEG, PNG, or WEBP image under 5MB is required." }, { status: 422 });
  }
  if (!["logo", "cover", "gallery"].includes(field)) {
    return NextResponse.json({ error: "Invalid media field." }, { status: 422 });
  }
  // Mock implementation - object storage disabled
  return NextResponse.json({ error: "Mock mode - media upload disabled" }, { status: 501 });
}

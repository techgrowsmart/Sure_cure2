import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

export async function POST(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  if (user.role !== "MEDICAL_REPRESENTATIVE") return NextResponse.json({ error: "Unauthorized" }, { status: 403 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const field = formData.get("field") as string | null;
  const file = formData.get("file") as File | null;

  if (!field || !file) {
    return NextResponse.json({ error: "Missing field or file." }, { status: 400 });
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Only JPEG, PNG, and WEBP images are allowed." }, { status: 400 });
  }

  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return NextResponse.json({ error: `Image must be under ${MAX_SIZE_MB}MB.` }, { status: 400 });
  }

  // Mock implementation - object storage disabled
  return NextResponse.json({ error: "Mock mode - media upload disabled" }, { status: 501 });
}

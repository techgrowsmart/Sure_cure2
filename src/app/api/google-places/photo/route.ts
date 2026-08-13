import { NextRequest, NextResponse } from "next/server";
import { getGooglePlacesApiKey } from "@/lib/google-places/config";

export const dynamic = "force-dynamic";

const PHOTO_NAME = /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/;

export async function GET(request: NextRequest) {
  const apiKey = getGooglePlacesApiKey();
  const name = request.nextUrl.searchParams.get("name") ?? "";

  if (!apiKey) return new NextResponse("Google Places is not configured.", { status: 503 });
  if (!PHOTO_NAME.test(name)) return new NextResponse("Invalid photo resource.", { status: 400 });

  const response = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=900&skipHttpRedirect=false`, {
    headers: { "X-Goog-Api-Key": apiKey },
    cache: "no-store",
    redirect: "follow",
  });

  if (!response.ok || !response.body) return new NextResponse("Photo unavailable.", { status: response.status || 502 });

  return new NextResponse(response.body, {
    headers: {
      "Content-Type": response.headers.get("content-type") ?? "image/jpeg",
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex",
    },
  });
}

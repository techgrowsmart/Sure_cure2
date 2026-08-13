import { NextResponse } from "next/server";
import { getOrganizationDirectory, getVeterinaryDirectory } from "@/modules/discovery/prisma-directory";

const organizationKinds = new Set(["blood-banks", "pharmacy", "pet-care", "ambulance"]);
export async function GET(_request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (kind === "veterinary") return NextResponse.json({ items: await getVeterinaryDirectory() }, { headers: { "Cache-Control": "no-store" } });
  if (!organizationKinds.has(kind)) return NextResponse.json({ error: "Directory not found." }, { status: 404 });
  return NextResponse.json({ items: await getOrganizationDirectory(kind as "blood-banks" | "pharmacy" | "pet-care" | "ambulance") }, { headers: { "Cache-Control": "no-store" } });
}

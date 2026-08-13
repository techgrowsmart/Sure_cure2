import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
export async function PATCH(request: Request, { params }: { params: Promise<{ notificationId: string }> }) { assertSameOrigin(request); const { user } = await requireSessionUser(); const { notificationId } = await params; const result = await prisma.notification.updateMany({ where: { id: notificationId, userId: user.id }, data: { readAt: new Date() } }); return result.count ? NextResponse.json({ updated: true }) : NextResponse.json({ error: "Notification not found." }, { status: 404 }); }

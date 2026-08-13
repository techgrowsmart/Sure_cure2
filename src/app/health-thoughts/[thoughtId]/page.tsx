import { notFound } from "next/navigation";
import ThoughtDetailClient from "@/components/thoughts/ThoughtDetailClient";
import { getThoughtDetailFromDatabase } from "@/modules/thoughts/prisma-repository";

export default async function ThoughtDetailPage({ params }: { params: Promise<{ thoughtId: string }> }) {
  const { thoughtId } = await params;
  if (!await getThoughtDetailFromDatabase(thoughtId)) notFound();
  return <ThoughtDetailClient thoughtId={thoughtId} />;
}

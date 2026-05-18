import type { Metadata } from "next";
import MatchDetailClient from "./_components/MatchDetailClient";

// params is a Promise in Next.js 16+ App Router
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Match #${id}`,
    description: `Live score and stats for match ${id}.`,
  };
}

export default async function MatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MatchDetailClient id={id} />;
}

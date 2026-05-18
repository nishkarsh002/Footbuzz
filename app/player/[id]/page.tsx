import type { Metadata } from "next";
import PlayerClient from "./_components/PlayerClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Player #${id}`,
    description: `Profile and stats for player ${id}.`,
  };
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PlayerClient id={id} />;
}

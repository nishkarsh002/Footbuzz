import type { Metadata } from "next";
import TeamClient from "./_components/TeamClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Team #${id}`,
    description: `Squad, fixtures, and stats for team ${id}.`,
  };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TeamClient id={id} />;
}

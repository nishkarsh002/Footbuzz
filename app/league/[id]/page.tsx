import type { Metadata } from "next";
import LeagueClient from "./_components/LeagueClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `League #${id}`,
    description: `Fixtures and standings for league ${id}.`,
  };
}

export default async function LeaguePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LeagueClient id={id} />;
}

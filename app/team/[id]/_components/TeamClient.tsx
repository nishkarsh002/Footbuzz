"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getTeamById, getTeamFixtures } from "../../../lib/api";
import MatchList from "../../../components/match/MatchList";
import Spinner from "../../../components/ui/Spinner";
import ErrorMessage from "../../../components/ui/ErrorMessage";
import type { Match } from "../../../types";

interface TeamData {
  id: number;
  name: string;
  logo: string;
  country: string;
  founded?: number;
  venue?: { name: string; city: string; capacity: number };
}

interface TeamClientProps {
  id: string;
}

export default function TeamClient({ id }: TeamClientProps) {
  const [team, setTeam] = useState<TeamData | null>(null);
  const [fixtures, setFixtures] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getTeamById(id), getTeamFixtures(id)])
      .then(([teamData, fixturesData]) => {
        setTeam(teamData);
        setFixtures(fixturesData ?? []);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} className="my-8" />;
  }

  return (
    <div className="space-y-8">
      {/* Team header */}
      {team && (
        <div className="flex items-center gap-4">
          {team.logo && (
            <Image src={team.logo} alt={team.name} width={72} height={72} />
          )}
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              {team.name}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
              {team.country}
              {team.founded ? ` · Est. ${team.founded}` : ""}
            </p>
            {team.venue && (
              <p className="text-sm text-zinc-400">
                📍 {team.venue.name}, {team.venue.city} (
                {team.venue.capacity.toLocaleString()} seats)
              </p>
            )}
          </div>
        </div>
      )}

      {/* Fixtures */}
      <section aria-label="Fixtures">
        <h2 className="mb-4 text-xl font-semibold">Fixtures</h2>
        <MatchList
          matches={fixtures}
          emptyMessage="No upcoming fixtures found."
        />
      </section>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getLeagueById, getStandings } from "../../../lib/api";
import StandingsTable from "../../../components/standings/StandingsTable";
import Spinner from "../../../components/ui/Spinner";
import ErrorMessage from "../../../components/ui/ErrorMessage";
import type { League, Standing } from "../../../types";

interface LeagueClientProps {
  id: string;
}

export default function LeagueClient({ id }: LeagueClientProps) {
  const [league, setLeague] = useState<League | null>(null);
  const [standings, setStandings] = useState<Standing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const currentYear = new Date().getFullYear();

    Promise.all([getLeagueById(id), getStandings(id, currentYear)])
      .then(([leagueData, standingsData]) => {
        setLeague(leagueData);
        setStandings(standingsData ?? []);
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
      {/* League header */}
      {league && (
        <div className="flex items-center gap-4">
          {league.logo && (
            <Image src={league.logo} alt={league.name} width={56} height={56} />
          )}
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              {league.name}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">{league.country}</p>
          </div>
        </div>
      )}

      {/* Standings */}
      <section aria-label="Standings">
        <h2 className="mb-4 text-xl font-semibold">Standings</h2>
        <StandingsTable standings={standings} />
      </section>
    </div>
  );
}

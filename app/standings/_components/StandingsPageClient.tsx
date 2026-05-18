"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStandings } from "../../lib/api";
import { POPULAR_LEAGUES } from "../../lib/constants";
import StandingsTable from "../../components/standings/StandingsTable";
import Spinner from "../../components/ui/Spinner";
import ErrorMessage from "../../components/ui/ErrorMessage";
import type { Standing } from "../../types";

export default function StandingsPageClient() {
  const [selectedLeagueId, setSelectedLeagueId] = useState(
    POPULAR_LEAGUES[0].id
  );
  const [standings, setStandings] = useState<Standing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const season = new Date().getFullYear();

    getStandings(selectedLeagueId, season)
      .then((data: Standing[]) => setStandings(data ?? []))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedLeagueId]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Standings</h1>

      {/* League selector */}
      <div className="flex flex-wrap gap-2">
        {POPULAR_LEAGUES.map((league) => (
          <button
            key={league.id}
            onClick={() => setSelectedLeagueId(league.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              selectedLeagueId === league.id
                ? "bg-green-600 text-white"
                : "border border-zinc-300 text-zinc-700 hover:border-green-400 dark:border-zinc-600 dark:text-zinc-300"
            }`}
          >
            {league.name}
          </button>
        ))}
      </div>

      {/* Full standings link */}
      <div className="text-right">
        <Link
          href={`/league/${selectedLeagueId}`}
          className="text-sm text-green-600 hover:underline dark:text-green-400"
        >
          View full league page →
        </Link>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <StandingsTable standings={standings} />
      )}
    </div>
  );
}

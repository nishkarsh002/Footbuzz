"use client";

import Image from "next/image";
import { useMatchDetail } from "../../../hooks/useMatchDetail";
import Badge from "../../../components/ui/Badge";
import Spinner from "../../../components/ui/Spinner";
import ErrorMessage from "../../../components/ui/ErrorMessage";
import { formatMatchDate, formatMatchTime, getStatusLabel, isLive } from "../../../lib/utils";

interface MatchDetailClientProps {
  id: string;
}

export default function MatchDetailClient({ id }: MatchDetailClientProps) {
  const { match, loading, error } = useMatchDetail(id);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !match) {
    return (
      <ErrorMessage
        message={error ?? "Match not found."}
        className="my-8"
      />
    );
  }

  const live = isLive(match.status);

  return (
    <div className="space-y-8">
      {/* Match header */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        {/* League */}
        <div className="mb-4 flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          {match.league.logo && (
            <Image
              src={match.league.logo}
              alt={match.league.name}
              width={20}
              height={20}
              className="rounded-full"
            />
          )}
          <span>{match.league.name}</span>
          {match.league.round && <span>· {match.league.round}</span>}
        </div>

        {/* Teams + score */}
        <div className="flex items-center justify-between gap-4">
          {/* Home team */}
          <div className="flex flex-1 flex-col items-center gap-2">
            {match.homeTeam.logo && (
              <Image
                src={match.homeTeam.logo}
                alt={match.homeTeam.name}
                width={64}
                height={64}
              />
            )}
            <span className="text-center text-lg font-semibold text-zinc-900 dark:text-white">
              {match.homeTeam.name}
            </span>
          </div>

          {/* Score block */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-5xl font-bold tabular-nums text-zinc-900 dark:text-white">
              {match.score.home ?? "-"} – {match.score.away ?? "-"}
            </div>
            {live ? (
              <Badge variant="live">
                {match.minute ? `${match.minute}'` : getStatusLabel(match.status)}
              </Badge>
            ) : (
              <div className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                <div>{getStatusLabel(match.status)}</div>
                <div>{formatMatchDate(match.date)} · {formatMatchTime(match.date)}</div>
              </div>
            )}
          </div>

          {/* Away team */}
          <div className="flex flex-1 flex-col items-center gap-2">
            {match.awayTeam.logo && (
              <Image
                src={match.awayTeam.logo}
                alt={match.awayTeam.name}
                width={64}
                height={64}
              />
            )}
            <span className="text-center text-lg font-semibold text-zinc-900 dark:text-white">
              {match.awayTeam.name}
            </span>
          </div>
        </div>

        {/* Venue */}
        {match.venue && (
          <p className="mt-4 text-center text-xs text-zinc-400">
            📍 {match.venue}
          </p>
        )}
      </div>
    </div>
  );
}

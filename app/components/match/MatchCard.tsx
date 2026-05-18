import Link from "next/link";
import Image from "next/image";
import Badge from "../ui/Badge";
import { formatMatchTime, getStatusLabel, isLive } from "../../lib/utils";
import type { Match } from "../../types";

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const live = isLive(match.status);
  const scoreHome = match.score.home ?? "-";
  const scoreAway = match.score.away ?? "-";

  return (
    <Link
      href={`/match/${match.id}`}
      className="block rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
    >
      {/* League + status row */}
      <div className="mb-3 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-1.5">
          {match.league.logo && (
            <Image
              src={match.league.logo}
              alt={match.league.name}
              width={16}
              height={16}
              className="rounded-full"
            />
          )}
          {match.league.name}
        </span>

        {live ? (
          <Badge variant="live">
            {match.minute ? `${match.minute}&apos;` : getStatusLabel(match.status)}
          </Badge>
        ) : (
          <span>{getStatusLabel(match.status)}</span>
        )}
      </div>

      {/* Teams + score */}
      <div className="flex items-center justify-between gap-2">
        {/* Home */}
        <div className="flex flex-1 flex-col items-center gap-1">
          {match.homeTeam.logo && (
            <Image
              src={match.homeTeam.logo}
              alt={match.homeTeam.name}
              width={40}
              height={40}
            />
          )}
          <span className="text-center text-sm font-medium text-zinc-800 dark:text-zinc-100">
            {match.homeTeam.shortName ?? match.homeTeam.name}
          </span>
        </div>

        {/* Score */}
        <div className="flex min-w-[64px] flex-col items-center">
          <span className="text-2xl font-bold tabular-nums text-zinc-900 dark:text-white">
            {scoreHome} – {scoreAway}
          </span>
          {match.status === "NS" && (
            <span className="mt-0.5 text-xs text-zinc-400">
              {formatMatchTime(match.date)}
            </span>
          )}
        </div>

        {/* Away */}
        <div className="flex flex-1 flex-col items-center gap-1">
          {match.awayTeam.logo && (
            <Image
              src={match.awayTeam.logo}
              alt={match.awayTeam.name}
              width={40}
              height={40}
            />
          )}
          <span className="text-center text-sm font-medium text-zinc-800 dark:text-zinc-100">
            {match.awayTeam.shortName ?? match.awayTeam.name}
          </span>
        </div>
      </div>
    </Link>
  );
}

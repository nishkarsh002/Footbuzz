"use client";

import MatchCard from "./MatchCard";
import Spinner from "../ui/Spinner";
import ErrorMessage from "../ui/ErrorMessage";
import type { Match } from "../../types";

interface MatchListProps {
  matches: Match[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
}

export default function MatchList({
  matches,
  loading = false,
  error = null,
  emptyMessage = "No matches found.",
}: MatchListProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} className="my-4" />;
  }

  if (matches.length === 0) {
    return (
      <p className="py-12 text-center text-zinc-500 dark:text-zinc-400">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}

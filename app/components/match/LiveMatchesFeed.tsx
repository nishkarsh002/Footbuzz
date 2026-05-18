"use client";

import { useLiveMatches } from "../../hooks/useLiveMatches";
import MatchList from "./MatchList";

export default function LiveMatchesFeed() {
  const matches = useLiveMatches();

  return (
    <section aria-label="Live matches">
      <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">
        🔴 Live Now
      </h2>
      <MatchList
        matches={matches}
        emptyMessage="No live matches at the moment."
      />
    </section>
  );
}

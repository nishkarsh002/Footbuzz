import Link from "next/link";
import LiveMatchesFeed from "./components/match/LiveMatchesFeed";
import { POPULAR_LEAGUES } from "./lib/constants";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-green-600 to-green-800 px-8 py-12 text-white">
        <h1 className="text-4xl font-bold tracking-tight">
          Football, Live.
        </h1>
        <p className="mt-3 max-w-lg text-green-100">
          Real-time scores, standings, and match stats for every major league —
          all in one place.
        </p>
        <Link
          href="/live"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-green-700 shadow transition hover:bg-green-50"
        >
          🔴 See all live matches
        </Link>
      </section>

      {/* Live matches */}
      <LiveMatchesFeed />

      {/* Popular leagues */}
      <section aria-label="Popular leagues">
        <h2 className="mb-4 text-xl font-semibold">Popular Leagues</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {POPULAR_LEAGUES.map((league) => (
            <Link
              key={league.id}
              href={`/league/${league.id}`}
              className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 bg-white p-4 text-center text-sm font-medium transition hover:border-green-400 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
            >
              <span className="text-2xl">⚽</span>
              <span className="text-zinc-800 dark:text-zinc-100">{league.name}</span>
              <span className="text-xs text-zinc-400">{league.country}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

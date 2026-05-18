import Link from "next/link";
import { FaFutbol } from "react-icons/fa";
import { POPULAR_LEAGUES } from "../../lib/constants";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-green-600 dark:text-green-400"
        >
          <FaFutbol aria-hidden="true" />
          FootBuzz
        </Link>

        {/* Nav links */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 text-sm font-medium">
            <li>
              <Link
                href="/live"
                className="rounded-lg px-3 py-2 text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
              >
                🔴 Live
              </Link>
            </li>
            <li>
              <Link
                href="/standings"
                className="rounded-lg px-3 py-2 text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Standings
              </Link>
            </li>
            {POPULAR_LEAGUES.slice(0, 3).map((league) => (
              <li key={league.id} className="hidden md:block">
                <Link
                  href={`/league/${league.id}`}
                  className="rounded-lg px-3 py-2 text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {league.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

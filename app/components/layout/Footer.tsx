import Link from "next/link";
import { FaFutbol } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-white py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold text-green-600 dark:text-green-400"
          >
            <FaFutbol aria-hidden="true" />
            FootBuzz
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/live" className="hover:text-green-600 dark:hover:text-green-400">
                  Live Scores
                </Link>
              </li>
              <li>
                <Link href="/standings" className="hover:text-green-600 dark:hover:text-green-400">
                  Standings
                </Link>
              </li>
            </ul>
          </nav>

          <p className="text-xs text-zinc-400 dark:text-zinc-600">
            © {new Date().getFullYear()} FootBuzz. Data by API-Football.
          </p>
        </div>
      </div>
    </footer>
  );
}

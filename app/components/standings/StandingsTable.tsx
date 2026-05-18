import Image from "next/image";
import Link from "next/link";
import type { Standing } from "../../types";

interface StandingsTableProps {
  standings: Standing[];
}

export default function StandingsTable({ standings }: StandingsTableProps) {
  if (standings.length === 0) {
    return (
      <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">
        No standings data available.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          <tr>
            <th className="px-3 py-3 text-left">#</th>
            <th className="px-3 py-3 text-left">Team</th>
            <th className="px-3 py-3 text-center">P</th>
            <th className="px-3 py-3 text-center">W</th>
            <th className="px-3 py-3 text-center">D</th>
            <th className="px-3 py-3 text-center">L</th>
            <th className="px-3 py-3 text-center">GD</th>
            <th className="px-3 py-3 text-center font-bold">Pts</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {standings.map((row) => (
            <tr
              key={row.team.id}
              className="bg-white transition hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            >
              <td className="px-3 py-3 text-zinc-500">{row.rank}</td>
              <td className="px-3 py-3">
                <Link
                  href={`/team/${row.team.id}`}
                  className="flex items-center gap-2 font-medium text-zinc-900 hover:text-green-600 dark:text-white dark:hover:text-green-400"
                >
                  {row.team.logo && (
                    <Image
                      src={row.team.logo}
                      alt={row.team.name}
                      width={20}
                      height={20}
                    />
                  )}
                  {row.team.name}
                </Link>
              </td>
              <td className="px-3 py-3 text-center">{row.all.played}</td>
              <td className="px-3 py-3 text-center">{row.all.win}</td>
              <td className="px-3 py-3 text-center">{row.all.draw}</td>
              <td className="px-3 py-3 text-center">{row.all.lose}</td>
              <td className="px-3 py-3 text-center">
                {row.goalsDiff > 0 ? `+${row.goalsDiff}` : row.goalsDiff}
              </td>
              <td className="px-3 py-3 text-center font-bold text-zinc-900 dark:text-white">
                {row.points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

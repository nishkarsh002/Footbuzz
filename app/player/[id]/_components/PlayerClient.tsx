"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getPlayerById } from "../../../lib/api";
import Spinner from "../../../components/ui/Spinner";
import ErrorMessage from "../../../components/ui/ErrorMessage";
import type { Player, PlayerStats } from "../../../types";

interface PlayerResponse {
  player: Player;
  statistics: PlayerStats[];
}

interface PlayerClientProps {
  id: string;
}

export default function PlayerClient({ id }: PlayerClientProps) {
  const [data, setData] = useState<PlayerResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPlayerById(id)
      .then((res: PlayerResponse) => setData(res))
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

  if (error || !data) {
    return <ErrorMessage message={error ?? "Player not found."} className="my-8" />;
  }

  const { player, statistics } = data;
  const stats = statistics[0];

  return (
    <div className="space-y-8">
      {/* Player header */}
      <div className="flex items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        {player.photo && (
          <Image
            src={player.photo}
            alt={player.name}
            width={96}
            height={96}
            className="rounded-full object-cover"
          />
        )}
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            {player.name}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            {player.nationality} · {player.position} · Age {player.age}
          </p>
          {player.injured && (
            <span className="mt-1 inline-block rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">
              Injured
            </span>
          )}
        </div>
      </div>

      {/* Season stats */}
      {stats && (
        <section aria-label="Season statistics">
          <h2 className="mb-4 text-xl font-semibold">Season Statistics</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Appearances", value: stats.games.appearences },
              { label: "Goals",       value: stats.goals.total ?? 0 },
              { label: "Assists",     value: stats.goals.assists ?? 0 },
              { label: "Yellow Cards",value: stats.cards.yellow },
              { label: "Red Cards",   value: stats.cards.red },
              { label: "Minutes",     value: stats.games.minutes },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-700 dark:bg-zinc-900"
              >
                <div className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {value}
                </div>
                <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

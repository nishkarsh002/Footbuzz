import type { Metadata } from "next";
import LiveMatchesFeed from "../components/match/LiveMatchesFeed";

export const metadata: Metadata = {
  title: "Live Scores",
  description: "Follow all live football matches in real time.",
};

export default function LivePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Live Scores</h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">
          Scores update automatically — no refresh needed.
        </p>
      </div>
      <LiveMatchesFeed />
    </div>
  );
}

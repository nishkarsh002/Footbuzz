import type { Metadata } from "next";
import StandingsPageClient from "./_components/StandingsPageClient";

export const metadata: Metadata = {
  title: "Standings",
  description: "League standings for all major football competitions.",
};

export default function StandingsPage() {
  return <StandingsPageClient />;
}

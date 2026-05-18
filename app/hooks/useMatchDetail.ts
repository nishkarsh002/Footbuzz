"use client";

import { useEffect, useState } from "react";
import { getMatchById } from "../lib/api";
import type { Match } from "../types";

export function useMatchDetail(id: string | number) {
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    getMatchById(id)
      .then((data: Match) => setMatch(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { match, loading, error };
}

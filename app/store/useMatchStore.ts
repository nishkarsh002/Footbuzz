"use client";

import { create } from "zustand";
import type { Match } from "../types";

interface MatchStore {
  liveMatches: Match[];
  selectedMatchId: number | null;
  setLiveMatches: (matches: Match[]) => void;
  updateMatch: (match: Match) => void;
  setSelectedMatchId: (id: number | null) => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  liveMatches: [],
  selectedMatchId: null,

  setLiveMatches: (matches) => set({ liveMatches: matches }),

  updateMatch: (updated) =>
    set((state) => ({
      liveMatches: state.liveMatches.map((m) =>
        m.id === updated.id ? updated : m
      ),
    })),

  setSelectedMatchId: (id) => set({ selectedMatchId: id }),
}));

// ─── Match ────────────────────────────────────────────────────────────────────

export interface Team {
  id: number;
  name: string;
  logo: string;
  shortName?: string;
}

export interface Score {
  home: number | null;
  away: number | null;
}

export interface Match {
  id: number;
  homeTeam: Team;
  awayTeam: Team;
  score: Score;
  status: MatchStatus;
  minute?: number;
  league: League;
  date: string;
  venue?: string;
}

export type MatchStatus =
  | "NS"   // Not Started
  | "1H"   // First Half
  | "HT"   // Half Time
  | "2H"   // Second Half
  | "ET"   // Extra Time
  | "P"    // Penalty
  | "FT"   // Full Time
  | "AET"  // After Extra Time
  | "PEN"  // After Penalties
  | "SUSP" // Suspended
  | "INT"  // Interrupted
  | "PST"  // Postponed
  | "CANC" // Cancelled
  | "ABD"  // Abandoned
  | "AWD"  // Technical Loss
  | "WO";  // Walk Over

// ─── League ───────────────────────────────────────────────────────────────────

export interface League {
  id: number;
  name: string;
  logo: string;
  country: string;
  flag?: string;
  season?: number;
  round?: string;
}

// ─── Standing ─────────────────────────────────────────────────────────────────

export interface Standing {
  rank: number;
  team: Team;
  points: number;
  goalsDiff: number;
  group?: string;
  form?: string;
  status?: string;
  description?: string;
  all: StandingStats;
  home: StandingStats;
  away: StandingStats;
}

export interface StandingStats {
  played: number;
  win: number;
  draw: number;
  lose: number;
  goals: {
    for: number;
    against: number;
  };
}

// ─── Player ───────────────────────────────────────────────────────────────────

export interface Player {
  id: number;
  name: string;
  firstname: string;
  lastname: string;
  age: number;
  nationality: string;
  photo: string;
  position: string;
  number?: number;
  injured?: boolean;
}

export interface PlayerStats {
  team: Team;
  league: League;
  games: {
    appearences: number;
    lineups: number;
    minutes: number;
    position: string;
    rating?: string;
    captain: boolean;
  };
  goals: {
    total: number | null;
    conceded: number | null;
    assists: number | null;
    saves: number | null;
  };
  cards: {
    yellow: number;
    yellowred: number;
    red: number;
  };
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:5000";

export const POPULAR_LEAGUES = [
  { id: 39,  name: "Premier League",  country: "England" },
  { id: 140, name: "La Liga",         country: "Spain" },
  { id: 135, name: "Serie A",         country: "Italy" },
  { id: 78,  name: "Bundesliga",      country: "Germany" },
  { id: 61,  name: "Ligue 1",         country: "France" },
  { id: 2,   name: "Champions League",country: "Europe" },
];

export const MATCH_STATUS_LABELS: Record<string, string> = {
  NS:   "Not Started",
  "1H": "1st Half",
  HT:   "Half Time",
  "2H": "2nd Half",
  ET:   "Extra Time",
  P:    "Penalties",
  FT:   "Full Time",
  AET:  "After ET",
  PEN:  "After Pen",
  SUSP: "Suspended",
  INT:  "Interrupted",
  PST:  "Postponed",
  CANC: "Cancelled",
  ABD:  "Abandoned",
  AWD:  "Tech. Loss",
  WO:   "Walk Over",
};

export const LIVE_STATUSES = ["1H", "HT", "2H", "ET", "P", "INT"];

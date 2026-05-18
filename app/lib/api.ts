import axios from "axios";
import { API_BASE_URL } from "./constants";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Matches ──────────────────────────────────────────────────────────────────

export async function getLiveMatches() {
  const { data } = await apiClient.get("/matches/live");
  return data;
}

export async function getMatchById(id: string | number) {
  const { data } = await apiClient.get(`/matches/${id}`);
  return data;
}

export async function getMatchesByDate(date: string) {
  const { data } = await apiClient.get("/matches", { params: { date } });
  return data;
}

// ─── Leagues ──────────────────────────────────────────────────────────────────

export async function getLeagueById(id: string | number) {
  const { data } = await apiClient.get(`/leagues/${id}`);
  return data;
}

export async function getStandings(leagueId: string | number, season: number) {
  const { data } = await apiClient.get(`/leagues/${leagueId}/standings`, {
    params: { season },
  });
  return data;
}

// ─── Teams ────────────────────────────────────────────────────────────────────

export async function getTeamById(id: string | number) {
  const { data } = await apiClient.get(`/teams/${id}`);
  return data;
}

export async function getTeamFixtures(id: string | number) {
  const { data } = await apiClient.get(`/teams/${id}/fixtures`);
  return data;
}

// ─── Players ──────────────────────────────────────────────────────────────────

export async function getPlayerById(id: string | number) {
  const { data } = await apiClient.get(`/players/${id}`);
  return data;
}

export default apiClient;

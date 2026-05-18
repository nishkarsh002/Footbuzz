import { LIVE_STATUSES, MATCH_STATUS_LABELS } from "./constants";
import type { MatchStatus } from "../types";

/**
 * Returns a human-readable label for a match status code.
 */
export function getStatusLabel(status: MatchStatus | string): string {
  return MATCH_STATUS_LABELS[status] ?? status;
}

/**
 * Returns true when the match is currently being played.
 */
export function isLive(status: MatchStatus | string): boolean {
  return LIVE_STATUSES.includes(status);
}

/**
 * Formats a UTC date string to a locale-aware time string (HH:MM).
 */
export function formatMatchTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Formats a UTC date string to a short date (e.g. "Mon, 12 May").
 */
export function formatMatchDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/**
 * Returns today's date as YYYY-MM-DD.
 */
export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Clamps a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

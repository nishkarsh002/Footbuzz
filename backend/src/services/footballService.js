"use strict";

const apiFootball        = require("../config/apiFootball");
const { getCache, setCache } = require("../db/redis");
const env                = require("../config/env");

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Fetch from API-Football with Redis caching.
 * @param {string} endpoint   e.g. "/fixtures"
 * @param {object} params     query params
 * @param {string} cacheKey   Redis key
 * @param {number} ttl        seconds
 */
async function fetchWithCache(endpoint, params, cacheKey, ttl) {
  const cached = await getCache(cacheKey);
  if (cached) return cached;

  const { data } = await apiFootball.get(endpoint, { params });
  const result   = data.response ?? data;

  await setCache(cacheKey, result, ttl);
  return result;
}

// ─── Matches / Fixtures ───────────────────────────────────────────────────────

/**
 * Get all currently live fixtures.
 */
async function getLiveFixtures() {
  return fetchWithCache(
    "/fixtures",
    { live: "all" },
    "live:all",
    env.cache.ttlLive
  );
}

/**
 * Get fixtures for a specific date (YYYY-MM-DD).
 * @param {string} date
 */
async function getFixturesByDate(date) {
  return fetchWithCache(
    "/fixtures",
    { date },
    `fixtures:date:${date}`,
    env.cache.ttlFixtures
  );
}

/**
 * Get a single fixture by ID.
 * @param {number|string} id
 */
async function getFixtureById(id) {
  return fetchWithCache(
    "/fixtures",
    { id },
    `fixture:${id}`,
    env.cache.ttlFixtures
  );
}

// ─── Leagues ──────────────────────────────────────────────────────────────────

/**
 * Get league info by ID.
 * @param {number|string} id
 */
async function getLeagueById(id) {
  return fetchWithCache(
    "/leagues",
    { id },
    `league:${id}`,
    env.cache.ttlStandings
  );
}

/**
 * Get standings for a league + season.
 * @param {number|string} leagueId
 * @param {number}        season
 */
async function getStandings(leagueId, season) {
  return fetchWithCache(
    "/standings",
    { league: leagueId, season },
    `standings:${leagueId}:${season}`,
    env.cache.ttlStandings
  );
}

// ─── Teams ────────────────────────────────────────────────────────────────────

/**
 * Get team info by ID.
 * @param {number|string} id
 */
async function getTeamById(id) {
  return fetchWithCache(
    "/teams",
    { id },
    `team:${id}`,
    env.cache.ttlStandings
  );
}

/**
 * Get next N fixtures for a team.
 * @param {number|string} teamId
 * @param {number}        next
 */
async function getTeamFixtures(teamId, next = 10) {
  return fetchWithCache(
    "/fixtures",
    { team: teamId, next },
    `team:${teamId}:fixtures:next${next}`,
    env.cache.ttlFixtures
  );
}

// ─── Players ──────────────────────────────────────────────────────────────────

/**
 * Get player profile + stats.
 * @param {number|string} id
 * @param {number}        season
 */
async function getPlayerById(id, season = new Date().getFullYear()) {
  return fetchWithCache(
    "/players",
    { id, season },
    `player:${id}:${season}`,
    env.cache.ttlStandings
  );
}

module.exports = {
  getLiveFixtures,
  getFixturesByDate,
  getFixtureById,
  getLeagueById,
  getStandings,
  getTeamById,
  getTeamFixtures,
  getPlayerById,
};

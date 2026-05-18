"use strict";

require("dotenv").config();

const env = {
  port: parseInt(process.env.PORT ?? "5000", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",

  apiFootball: {
    key: process.env.API_FOOTBALL_KEY ?? "",
    url: process.env.API_FOOTBALL_URL ?? "https://v3.football.api-sports.io",
  },

  db: {
    host:     process.env.DB_HOST     ?? "localhost",
    port:     parseInt(process.env.DB_PORT ?? "3306", 10),
    user:     process.env.DB_USER     ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    name:     process.env.DB_NAME     ?? "footbuzz",
  },

  redis: {
    host:     process.env.REDIS_HOST     ?? "localhost",
    port:     parseInt(process.env.REDIS_PORT ?? "6379", 10),
    password: process.env.REDIS_PASSWORD ?? undefined,
  },

  cache: {
    ttlLive:      parseInt(process.env.CACHE_TTL_LIVE      ?? "30",   10),
    ttlFixtures:  parseInt(process.env.CACHE_TTL_FIXTURES  ?? "300",  10),
    ttlStandings: parseInt(process.env.CACHE_TTL_STANDINGS ?? "3600", 10),
  },
};

module.exports = env;

"use strict";

const axios = require("axios");
const env   = require("./env");

const apiFootball = axios.create({
  baseURL: env.apiFootball.url,
  timeout: 10_000,
  headers: {
    "x-apisports-key": env.apiFootball.key,
  },
});

// Log outgoing requests in development
if (env.nodeEnv === "development") {
  apiFootball.interceptors.request.use((config) => {
    console.log(`[API-Football] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  });
}

module.exports = apiFootball;

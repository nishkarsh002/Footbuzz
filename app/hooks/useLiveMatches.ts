"use client";

import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useMatchStore } from "../store/useMatchStore";
import { getLiveMatches } from "../lib/api";
import { SOCKET_URL } from "../lib/constants";
import type { Match } from "../types";

/**
 * Fetches live matches on mount and subscribes to real-time updates via
 * Socket.IO. Cleans up the socket connection on unmount.
 */
export function useLiveMatches() {
  const { liveMatches, setLiveMatches, updateMatch } = useMatchStore();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Initial fetch
    getLiveMatches()
      .then((data: Match[]) => setLiveMatches(data))
      .catch(console.error);

    // Real-time updates
    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("liveMatches", (matches: Match[]) => setLiveMatches(matches));
    socket.on("matchUpdate", (match: Match) => updateMatch(match));

    return () => {
      socket.disconnect();
    };
  }, [setLiveMatches, updateMatch]);

  return liveMatches;
}

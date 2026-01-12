import { useState, useCallback, useMemo } from 'react';

const LIMIT = 15;
const WINDOW_MS = 60_000;

export function useRateLimiter(isUnlimited: boolean) {
  const [timestamps, setTimestamps] = useState<number[]>([]);

  const registerSearch = useCallback(() => {
    if (isUnlimited) return;

    setTimestamps((prev) => {
      const now = Date.now();
      const valid = prev.filter((t) => now - t < WINDOW_MS);
      return [...valid, now];
    });
  }, [isUnlimited]);

  const canSearch = useCallback(() => {
    if (isUnlimited) return true;
    return timestamps.length < LIMIT;
  }, [isUnlimited, timestamps]);

  const remaining = useMemo(() => {
    if (isUnlimited) return Infinity;
    return Math.max(0, LIMIT - timestamps.length);
  }, [isUnlimited, timestamps]);

  return {
    canSearch,
    registerSearch,
    remaining,
  };
}
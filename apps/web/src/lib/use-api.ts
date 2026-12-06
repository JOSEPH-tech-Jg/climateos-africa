"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "./api";

export interface UseApiState<T> {
  data: T | undefined;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

export function useApi<T>(
  path: string | null,
  options?: { fallback?: T; enabled?: boolean },
): UseApiState<T> {
  const [data, setData] = useState<T | undefined>(options?.fallback);
  const [loading, setLoading] = useState<boolean>(
    Boolean(path) && options?.enabled !== false,
  );
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!path || options?.enabled === false) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const value = await api.get<T>(path);
      setData(value);
    } catch (caught) {
      setError(errorMessage(caught));
      if (options?.fallback !== undefined) setData(options.fallback);
    } finally {
      setLoading(false);
    }
  }, [path, options?.enabled, options?.fallback]);

  useEffect(() => {
    void load();
  }, [load]);

  return { data, loading, error, reload: load };
}

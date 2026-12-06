"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, errorMessage } from "./api";

export type SessionUser = {
  id: string;
  email: string;
  fullName?: string;
  role: string;
  tenantId: string;
  language?: string;
};

type SessionValue = {
  user: SessionUser | null;
  loading: boolean;
  error: string | null;
  signIn: (identifier: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .get<{ user: SessionUser }>("/auth/me")
      .then((result) => {
        if (active) setUser(result.user);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (identifier: string, password: string) => {
    setError(null);
    try {
      const result = await api.post<{ user: SessionUser }>("/auth/login", { identifier, password });
      setUser(result.user);
      return true;
    } catch (caught) {
      setError(errorMessage(caught));
      return false;
    }
  }, []);

  const signOut = useCallback(async () => {
    await api.post("/auth/logout").catch(() => undefined);
    setUser(null);
  }, []);

  return (
    <SessionContext.Provider value={{ user, loading, error, signIn, signOut }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}

export const OPERATOR_ROLES = ["admin", "government", "analyst", "lender", "insurer"];

export function isOperator(user: SessionUser | null) {
  return Boolean(user && OPERATOR_ROLES.includes(user.role));
}

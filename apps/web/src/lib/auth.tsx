"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api, errorMessage } from "./api";

export interface AuthUser {
  id: string;
  email: string;
  phone?: string | null;
  fullName: string;
  role: string;
  country: string;
  status: string;
  language: string;
  mfaEnabled: boolean;
  mustChangePassword?: boolean;
  tenantId: string;
  organizationId?: string | null;
}

export interface FarmerProfile {
  id: string;
  userId: string;
  name: string;
  phone: string;
  county: string;
  country: string;
  hectares: number;
  primaryCrop: string;
  creditScore: number;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  county?: string;
  crop?: string;
  farmSizeHa?: number;
  country?: string;
  language?: "en" | "sw";
  consent: boolean;
  acceptedTerms: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  farmer: FarmerProfile | null;
  loading: boolean;
  login: (identifier: string, password: string, mfaCode?: string) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<{ devCode?: string; phone: string }>;
  verifyOtp: (identifier: string, code: string, purpose?: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  isOperator: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const CACHE_KEY = "climateos:session";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const persist = useCallback((nextUser: AuthUser | null, nextFarmer: FarmerProfile | null) => {
    setUser(nextUser);
    setFarmer(nextFarmer);
    try {
      if (nextUser) {
        window.localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ user: nextUser, farmer: nextFarmer }),
        );
      } else {
        window.localStorage.removeItem(CACHE_KEY);
      }
    } catch {
      /* storage can be blocked */
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      const data = await api.get<{ user: AuthUser; farmer: FarmerProfile | null }>(
        "/auth/me",
      );
      persist(data.user, data.farmer);
    } catch {
      // The access cookie expires after 15 minutes. The refresh cookie lasts
      // far longer, so try to rotate the session before signing the user out.
      try {
        await api.post("/auth/refresh");
        const data = await api.get<{
          user: AuthUser;
          farmer: FarmerProfile | null;
        }>("/auth/me");
        persist(data.user, data.farmer);
      } catch {
        persist(null, null);
      }
    } finally {
      setLoading(false);
    }
  }, [persist]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw);
        setUser(cached.user ?? null);
        setFarmer(cached.farmer ?? null);
      }
    } catch {
      /* ignore */
    }
    void refresh();
  }, [refresh]);

  const login = useCallback(
    async (identifier: string, password: string, mfaCode?: string) => {
      const tokens = await api.post<{ user: AuthUser }>("/auth/login", {
        identifier,
        password,
        ...(mfaCode ? { mfaCode } : {}),
      });
      persist(tokens.user, null);
      await refresh();
      return tokens.user;
    },
    [persist, refresh],
  );

  const register = useCallback(async (input: RegisterInput) => {
    return api.post<{ devCode?: string; phone: string }>("/auth/register", input);
  }, []);

  const verifyOtp = useCallback(
    async (identifier: string, code: string, purpose = "verify") => {
      const tokens = await api.post<{ user: AuthUser }>("/auth/verify-otp", {
        identifier,
        code,
        purpose,
      });
      persist(tokens.user, null);
      await refresh();
    },
    [persist, refresh],
  );

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      /* best effort */
    }
    persist(null, null);
  }, [persist]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      farmer,
      loading,
      login,
      register,
      verifyOtp,
      logout,
      refresh,
      isOperator: Boolean(
        user && ["admin", "government", "analyst", "lender", "insurer"].includes(user.role),
      ),
    }),
    [user, farmer, loading, login, register, verifyOtp, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

export { errorMessage };

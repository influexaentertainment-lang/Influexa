import { useCallback, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, UNAUTHORIZED_EVENT } from "./apiClient";

// Admin auth backed by the HttpOnly session cookie set by POST /api/auth/login.
// The cookie is unreadable from JS by design; the client only learns who is
// signed in by asking /api/auth/me.

export interface SessionUser {
  email: string | null;
  name: string | null;
}

export interface AuthUser {
  profile: { email: string; name: string };
}

const SESSION_KEY = ["auth", "me"] as const;

export const authApi = {
  me: () => api.get<SessionUser | null>("/auth/me"),
  login: (email: string, password: string) => api.post<SessionUser>("/auth/login", { email, password }),
  logout: () => api.post<{ ok: true }>("/auth/logout"),
};

function useSession() {
  const query = useQuery({ queryKey: SESSION_KEY, queryFn: authApi.me, staleTime: 60_000, retry: false });
  const { refetch } = query;
  useEffect(() => {
    const onUnauthorized = () => void refetch();
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [refetch]);
  return query;
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => authApi.login(email, password),
    onSuccess: async () => {
      await queryClient.invalidateQueries();
    },
  });
}

export function useAuth() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useSession();

  const signin = useCallback(async () => {
    window.location.assign("/admin");
  }, []);

  const signout = useCallback(async () => {
    await authApi.logout().catch(() => undefined);
    queryClient.setQueryData(SESSION_KEY, null);
    queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== "auth" });
  }, [queryClient]);

  const user: AuthUser | null = data
    ? { profile: { email: data.email ?? "", name: data.name ?? data.email ?? "Admin" } }
    : null;

  return {
    isAuthenticated: !!data,
    isLoading,
    user,
    error: (error as Error | null) ?? null,
    signin,
    signout,
  };
}

export function useUser() {
  const { user, isLoading } = useAuth();
  return { user, isLoading };
}

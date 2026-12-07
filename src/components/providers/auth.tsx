// Auth state lives in React Query (see src/lib/auth.ts), so there's nothing to
// provide here. Kept as a pass-through so DefaultProviders' composition
// doesn't need to change.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

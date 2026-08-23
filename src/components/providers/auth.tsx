// The mock auth hooks in src/lib/authMock.ts are plain functions with no
// context dependency, so there's nothing to provide here. Kept as a
// pass-through so DefaultProviders' composition doesn't need to change, and
// so a real provider can be dropped back in here later.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

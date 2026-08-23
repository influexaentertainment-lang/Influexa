// Local/offline dev replacement for @usehercules/auth.
//
// This app's real auth was Hercules OIDC. Without a Hercules platform
// account there's no identity provider to sign in against, so this module
// simulates an already-authenticated user so the app (including /admin) can
// be built, run, and tested fully offline. It intentionally always reports
// an authenticated, non-loading state — there is no real sign-in flow here.
//
// Swap this module out (and api/_lib/auth.ts's mock-header/LOCAL_DEV
// fallback) for a real OIDC provider when deploying somewhere real users
// will access.

export interface MockUserProfile {
  sub: string;
  name: string;
  email: string;
}

export interface MockUser {
  profile: MockUserProfile;
}

export interface MockAuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: MockUser | null;
  error: Error | null;
  signin: () => Promise<void>;
  signout: () => Promise<void>;
}

const MOCK_USER: MockUser = {
  profile: {
    sub: "local-dev-user",
    name: "Local Dev Admin",
    email: "dev@localhost",
  },
};

// Plain (non-hook) accessor so non-component code — e.g. the API client's
// fetch wrapper — can read the mock identity to attach as a request header.
export function getMockUser(): MockUser {
  return MOCK_USER;
}

export function useAuth(): MockAuthState {
  return {
    isAuthenticated: true,
    isLoading: false,
    user: MOCK_USER,
    error: null,
    signin: async () => {
      console.info("[authMock] signin() is a no-op — local dev mock auth is always signed in.");
    },
    signout: async () => {
      console.info("[authMock] signout() is a no-op in local dev mock auth mode.");
    },
  };
}

export function useUser(): { user: MockUser | null; isLoading: boolean } {
  return { user: MOCK_USER, isLoading: false };
}

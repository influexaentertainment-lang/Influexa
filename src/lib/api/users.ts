import { api } from "../apiClient.ts";

export interface CurrentUser {
  _id: string;
  _creationTime: number;
  tokenIdentifier: string;
  name?: string | null;
  email?: string | null;
  role?: "super_admin" | "user" | null;
  isAdmin?: boolean | null;
}

export const usersApi = {
  getCurrentUser: () => api.get<CurrentUser | null>("/users/me"),

  isSuperAdmin: () => api.get<boolean>("/users/is-super-admin"),

  makeCurrentUserSuperAdmin: () => api.post<{ id: string }>("/users/claim-super-admin"),
};

import { api } from "../apiClient.ts";

export interface TeamMember {
  _id: string;
  _creationTime: number;
  name: string;
  designation: string;
  photo?: string | null;
  bio?: string | null;
  linkedin?: string | null;
  displayOrder?: number | null;
  active?: boolean | null;
}

export type TeamMemberInput = Omit<TeamMember, "_id" | "_creationTime">;

// Public listing, shown on the marketing site.
export const teamApi = {
  list: () => api.get<TeamMember[]>("/team"),
};

// Admin CRUD — same underlying table as `team`.
export const teamMembersApi = {
  listAll: () => api.get<TeamMember[]>("/team-members/all"),

  create: (input: TeamMemberInput) => api.post<TeamMember>("/team-members", input),

  update: (id: string, input: Partial<TeamMemberInput>) => api.patch<TeamMember>(`/team-members/${id}`, input),

  remove: (id: string) => api.delete<void>(`/team-members/${id}`),
};

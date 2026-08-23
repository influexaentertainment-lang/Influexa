import { api } from "../apiClient.ts";

export interface ClientLogo {
  _id: string;
  _creationTime: number;
  brandName: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  displayOrder?: number | null;
  active?: boolean | null;
}

export type ClientLogoInput = Omit<ClientLogo, "_id" | "_creationTime">;

export const clientLogosApi = {
  list: () => api.get<ClientLogo[]>("/client-logos"),

  listAll: () => api.get<ClientLogo[]>("/client-logos/all"),

  create: (input: ClientLogoInput) => api.post<ClientLogo>("/client-logos", input),

  update: (id: string, input: Partial<ClientLogoInput>) => api.patch<ClientLogo>(`/client-logos/${id}`, input),

  remove: (id: string) => api.delete<void>(`/client-logos/${id}`),
};

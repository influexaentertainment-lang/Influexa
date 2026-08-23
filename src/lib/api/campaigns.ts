import { api, toQueryString, type PageResult } from "../apiClient.ts";

export interface Campaign {
  _id: string;
  _creationTime: number;
  title: string;
  brand: string;
  industry?: string | null;
  campaignType?: string | null;
  budget?: string | null;
  reach?: string | null;
  views?: string | null;
  engagementRate?: string | null;
  roi?: string | null;
  imageUrl?: string | null;
  videoUrl?: string | null;
  description?: string | null;
  status: "planning" | "active" | "completed" | "paused";
  featured?: boolean | null;
  category?: string | null;
  stats?: string | null;
}

export type CampaignInput = Omit<Campaign, "_id" | "_creationTime">;

export const campaignsApi = {
  list: (filters: { status?: string; featured?: boolean } = {}) =>
    api.get<Campaign[]>(`/campaigns${toQueryString(filters)}`),

  listPaginated: (opts: { cursor?: string; numItems: number }) =>
    api.get<PageResult<Campaign>>(`/campaigns${toQueryString(opts)}`),

  getStats: () =>
    api.get<{ total: number; active: number; completed: number; planning: number }>("/campaigns/stats"),

  create: (input: CampaignInput) => api.post<Campaign>("/campaigns", input),

  update: (id: string, input: Partial<CampaignInput>) => api.patch<Campaign>(`/campaigns/${id}`, input),

  remove: (id: string) => api.delete<void>(`/campaigns/${id}`),
};

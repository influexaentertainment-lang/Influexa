import { api, toQueryString } from "../apiClient.ts";

export interface Influencer {
  _id: string;
  _creationTime: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  category: string;
  language?: string | null;
  state?: string | null;
  city?: string | null;
  followers: string;
  followersCount?: number | null;
  engagementRate?: string | null;
  costPerReel?: string | null;
  costPerStory?: string | null;
  costPerPost?: string | null;
  profileImage?: string | null;
  bio?: string | null;
  status: "active" | "inactive" | "blacklisted";
  showInMarketplace?: boolean | null;
  platform?: string | null;
  gender?: string | null;
  creatorType?: string | null;
  availabilityStatus?: string | null;
  showInCreatorCorner?: boolean | null;
  niche?: string | null;
  rate?: string | null;
  engagement?: string | null;
  tags?: string[] | null;
  location?: string | null;
}

export type InfluencerInput = Omit<Influencer, "_id" | "_creationTime" | "status">;

export interface CreatorCornerEntry {
  _id: string;
  name: string;
  category: string;
  niche?: string | null;
  profileImage?: string | null;
  followers: string;
  engagementRate?: string | null;
  platform?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  city?: string | null;
  state?: string | null;
  bio?: string | null;
  creatorType?: string | null;
}

export interface MarketplaceInfluencer {
  _id: string;
  _creationTime: number;
  name: string;
  category: string;
  language?: string | null;
  state?: string | null;
  city?: string | null;
  followers: string;
  followersCount?: number | null;
  engagementRate?: string | null;
  engagement?: string | null;
  profileImage?: string | null;
  bio?: string | null;
  platform?: string | null;
  creatorType?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  showInMarketplace?: boolean | null;
}

export const influencersApi = {
  listAll: (
    filters: {
      status?: string; category?: string; language?: string; state?: string;
      platform?: string; gender?: string; creatorType?: string;
    } = {},
  ) => api.get<Influencer[]>(`/influencers/all${toQueryString(filters)}`),

  listCreatorCorner: (filters: { niche?: string } = {}) =>
    api.get<CreatorCornerEntry[]>(`/influencers/creator-corner${toQueryString(filters)}`),

  listMarketplace: (
    filters: { category?: string; state?: string; platform?: string; language?: string; creatorType?: string } = {},
  ) => api.get<MarketplaceInfluencer[]>(`/influencers/marketplace${toQueryString(filters)}`),

  getStats: () =>
    api.get<{ total: number; active: number; inactive: number; inNetwork: number }>("/influencers/stats"),

  create: (input: InfluencerInput) => api.post<Influencer>("/influencers", input),

  update: (id: string, input: Partial<InfluencerInput & { status: Influencer["status"] }>) =>
    api.patch<Influencer>(`/influencers/${id}`, input),

  remove: (id: string) => api.delete<void>(`/influencers/${id}`),
};

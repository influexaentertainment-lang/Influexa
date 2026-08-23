import { api } from "../apiClient.ts";

export interface InfluencerApplicationInput {
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
  youtube?: string;
  niche?: string;
  followers?: string;
  message?: string;
}

export const contactsApi = {
  submitInfluencerApplication: (input: InfluencerApplicationInput) =>
    api.post<{ ok: true }>("/contacts/influencer-application", input),
};

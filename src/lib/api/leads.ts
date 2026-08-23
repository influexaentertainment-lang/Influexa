import { api, toQueryString, type PageResult } from "../apiClient.ts";

export interface Lead {
  _id: string;
  _creationTime: number;
  companyName: string;
  contactPerson: string;
  email: string;
  phone?: string | null;
  budget?: string | null;
  requirement?: string | null;
  campaignObjective?: string | null;
  status: "new" | "contacted" | "proposal_sent" | "negotiation" | "won" | "lost";
  notes?: string | null;
  source?: string | null;
}

export type LeadSubmission = Omit<Lead, "_id" | "_creationTime" | "status" | "notes">;

export const leadsApi = {
  listLeads: (opts: { cursor?: string; numItems: number }) =>
    api.get<PageResult<Lead>>(`/leads${toQueryString(opts)}`),

  getLeadStats: () => api.get<{ total: number; byStatus: Record<string, number> }>("/leads/stats"),

  submitLead: (input: LeadSubmission) => api.post<{ id: string }>("/leads", input),

  updateLeadStatus: (id: string, status: Lead["status"], notes?: string) =>
    api.patch<Lead>(`/leads/${id}`, { status, notes }),

  deleteLead: (id: string) => api.delete<void>(`/leads/${id}`),
};

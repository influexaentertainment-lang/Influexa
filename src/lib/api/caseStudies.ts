import { api, toQueryString, type PageResult } from "../apiClient.ts";

export interface CaseStudy {
  _id: string;
  _creationTime: number;
  title: string;
  brand: string;
  industry?: string | null;
  objective?: string | null;
  execution?: string | null;
  results?: string | null;
  reach?: string | null;
  views?: string | null;
  engagementRate?: string | null;
  roi?: string | null;
  coverImage?: string | null;
  mediaGallery?: string[] | null;
  videoLink?: string | null;
  pdfLink?: string | null;
  featured?: boolean | null;
}

export type CaseStudyInput = Omit<CaseStudy, "_id" | "_creationTime">;

export const caseStudiesApi = {
  list: (filters: { featured?: boolean } = {}) => api.get<CaseStudy[]>(`/case-studies${toQueryString(filters)}`),

  listPaginated: (opts: { cursor?: string; numItems: number }) =>
    api.get<PageResult<CaseStudy>>(`/case-studies${toQueryString(opts)}`),

  create: (input: CaseStudyInput) => api.post<CaseStudy>("/case-studies", input),

  update: (id: string, input: Partial<CaseStudyInput>) => api.patch<CaseStudy>(`/case-studies/${id}`, input),

  remove: (id: string) => api.delete<void>(`/case-studies/${id}`),
};

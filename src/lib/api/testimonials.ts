import { api } from "../apiClient.ts";

export interface Testimonial {
  _id: string;
  _creationTime: number;
  clientName: string;
  company?: string | null;
  designation?: string | null;
  photo?: string | null;
  review: string;
  rating?: number | null;
  featured?: boolean | null;
  name?: string | null;
  role?: string | null;
  quote?: string | null;
  gradient?: string | null;
}

export type TestimonialInput = Omit<Testimonial, "_id" | "_creationTime">;

export const testimonialsApi = {
  list: () => api.get<Testimonial[]>("/testimonials"),

  create: (input: TestimonialInput) => api.post<Testimonial>("/testimonials", input),

  update: (id: string, input: Partial<TestimonialInput>) => api.patch<Testimonial>(`/testimonials/${id}`, input),

  remove: (id: string) => api.delete<void>(`/testimonials/${id}`),
};

import { api, toQueryString, type PageResult } from "../apiClient.ts";

export interface MediaItem {
  _id: string;
  _creationTime: number;
  title?: string | null;
  mediaType: "image" | "video" | "reel";
  url: string;
  thumbnailUrl?: string | null;
  campaign?: string | null;
  active?: boolean | null;
}

export type MediaItemInput = Omit<MediaItem, "_id" | "_creationTime">;

export const mediaGalleryApi = {
  list: () => api.get<MediaItem[]>("/media-gallery"),

  listAll: (opts: { cursor?: string; numItems: number }) =>
    api.get<PageResult<MediaItem>>(`/media-gallery/all${toQueryString(opts)}`),

  create: (input: MediaItemInput) => api.post<MediaItem>("/media-gallery", input),

  update: (id: string, input: Partial<MediaItemInput>) => api.patch<MediaItem>(`/media-gallery/${id}`, input),

  remove: (id: string) => api.delete<void>(`/media-gallery/${id}`),
};

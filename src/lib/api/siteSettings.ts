import { api } from "../apiClient.ts";

export const siteSettingsApi = {
  getAll: () => api.get<Record<string, string>>("/site-settings"),

  setBulk: (settings: { key: string; value: string }[]) =>
    api.put<{ ok: true }>("/site-settings", { settings }),
};

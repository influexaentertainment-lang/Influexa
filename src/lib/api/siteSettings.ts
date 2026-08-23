import { api } from "../apiClient";

export const siteSettingsApi = {
  getAll: () => api.get<Record<string, string>>("/site-settings"),

  setBulk: (settings: { key: string; value: string }[]) =>
    api.put<{ ok: true }>("/site-settings", { settings }),
};

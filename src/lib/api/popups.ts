import { api } from "../apiClient.ts";

export interface PopupSettings {
  enabled: boolean;
  title: string;
  text: string;
  cta1Label: string;
  cta2Label?: string | null;
  cta2Url?: string | null;
  delaySeconds: number;
  exitIntentEnabled: boolean;
  exitIntentTitle: string;
  exitIntentText: string;
  exitIntentCta: string;
}

export const popupsApi = {
  getSettings: () => api.get<PopupSettings>("/popups/settings"),

  upsertSettings: (settings: PopupSettings) => api.put<{ ok: true }>("/popups/settings", settings),

  trackEvent: (eventType: "view" | "submit" | "whatsapp" | "close", source?: string) =>
    api.post<{ ok: true }>("/popups/events", { eventType, source }),

  getAnalytics: () =>
    api.get<{ views: number; submits: number; whatsapps: number; closes: number; total: number }>(
      "/popups/analytics",
    ),
};

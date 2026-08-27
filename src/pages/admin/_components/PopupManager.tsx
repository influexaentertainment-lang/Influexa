import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { popupsApi, type PopupSettings } from "@/lib/api/popups";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { toast } from "sonner";
import { Eye, MousePointerClick, CheckCircle, X, BarChart2, ToggleLeft, ToggleRight } from "lucide-react";

export default function PopupManager() {
  const queryClient = useQueryClient();
  const { data: settings } = useQuery({ queryKey: ["popups", "settings"], queryFn: popupsApi.getSettings });
  const { data: analytics } = useQuery({ queryKey: ["popups", "analytics"], queryFn: popupsApi.getAnalytics });
  const upsert = useMutation({
    mutationFn: (s: PopupSettings) => popupsApi.upsertSettings(s),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["popups"] }),
  });

  const [form, setForm] = useState<null | typeof settings>(null);
  const [saving, setSaving] = useState(false);

  const current = form ?? settings;

  if (!current) return <div className="text-muted-foreground text-sm">Loading...</div>;

  const handleSave = async () => {
    if (!current) return;
    setSaving(true);
    try {
      await upsert.mutateAsync({
        enabled: current.enabled,
        title: current.title,
        text: current.text,
        cta1Label: current.cta1Label,
        cta2Label: current.cta2Label,
        cta2Url: current.cta2Url,
        delaySeconds: current.delaySeconds,
        exitIntentEnabled: current.exitIntentEnabled,
        exitIntentTitle: current.exitIntentTitle,
        exitIntentText: current.exitIntentText,
        exitIntentCta: current.exitIntentCta,
      });
      setForm(null);
      toast.success("Popup settings saved!");
    } catch {
      toast.error("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const update = (patch: Partial<typeof current>) => {
    setForm({ ...(current), ...patch });
  };

  const conversionRate =
    analytics && analytics.views > 0
      ? ((analytics.submits / analytics.views) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Popup Management</h2>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {/* Analytics cards */}
      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Total Views", value: analytics.views, icon: Eye, color: "text-blue-600" },
            { label: "Form Submits", value: analytics.submits, icon: CheckCircle, color: "text-green-600" },
            { label: "WhatsApp Clicks", value: analytics.whatsapps, icon: MousePointerClick, color: "text-emerald-600" },
            { label: "Conversion Rate", value: `${conversionRate}%`, icon: BarChart2, color: "text-primary" },
          ].map((card) => (
            <div key={card.label} className="bg-card border border-border rounded-xl p-4 shadow-sm">
              <card.icon className={`w-5 h-5 ${card.color} mb-2`} />
              <div className={`text-2xl font-black ${card.color}`}>{card.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{card.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Toggle */}
      <div className="bg-card border border-border rounded-xl p-5 flex items-center justify-between shadow-sm">
        <div>
          <div className="text-foreground font-semibold">Popup Enabled</div>
          <div className="text-xs text-muted-foreground mt-0.5">Show the popup to website visitors</div>
        </div>
        <button
          onClick={() => update({ enabled: !current.enabled })}
          className="cursor-pointer text-primary hover:text-primary/80 transition-colors"
        >
          {current.enabled
            ? <ToggleRight className="w-9 h-9 text-primary" />
            : <ToggleLeft className="w-9 h-9 text-muted-foreground/70" />}
        </button>
      </div>

      {/* Main Popup Settings */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
        <h3 className="text-foreground font-semibold">Main Popup</h3>

        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Popup Title</label>
          <Input
            value={current.title}
            onChange={(e) => update({ title: e.target.value })}
            className="bg-muted border-border text-foreground"
          />
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Popup Text</label>
          <textarea
            value={current.text}
            onChange={(e) => update({ text: e.target.value })}
            rows={3}
            className="w-full rounded-md bg-muted border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">CTA Button 1 Label</label>
            <Input
              value={current.cta1Label}
              onChange={(e) => update({ cta1Label: e.target.value })}
              className="bg-muted border-border text-foreground"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Delay (seconds)</label>
            <Input
              type="number"
              min={1}
              max={60}
              value={current.delaySeconds}
              onChange={(e) => update({ delaySeconds: Number(e.target.value) })}
              className="bg-muted border-border text-foreground"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">CTA Button 2 Label (WhatsApp)</label>
            <Input
              value={current.cta2Label ?? ""}
              onChange={(e) => update({ cta2Label: e.target.value })}
              className="bg-muted border-border text-foreground"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">WhatsApp URL</label>
            <Input
              value={current.cta2Url ?? ""}
              onChange={(e) => update({ cta2Url: e.target.value })}
              className="bg-muted border-border text-foreground"
            />
          </div>
        </div>
      </div>

      {/* Exit Intent Settings */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-foreground font-semibold">Exit Intent Popup</h3>
          <button
            onClick={() => update({ exitIntentEnabled: !current.exitIntentEnabled })}
            className="cursor-pointer"
          >
            {current.exitIntentEnabled
              ? <ToggleRight className="w-8 h-8 text-primary" />
              : <ToggleLeft className="w-8 h-8 text-muted-foreground/70" />}
          </button>
        </div>

        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Exit Intent Title</label>
          <Input
            value={current.exitIntentTitle}
            onChange={(e) => update({ exitIntentTitle: e.target.value })}
            className="bg-muted border-border text-foreground"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Exit Intent Text</label>
          <textarea
            value={current.exitIntentText}
            onChange={(e) => update({ exitIntentText: e.target.value })}
            rows={2}
            className="w-full rounded-md bg-muted border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary resize-none"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Exit Intent CTA Label</label>
          <Input
            value={current.exitIntentCta}
            onChange={(e) => update({ exitIntentCta: e.target.value })}
            className="bg-muted border-border text-foreground"
          />
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { siteSettingsApi } from "@/lib/api/siteSettings.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Save } from "lucide-react";

const FIELDS = [
  { key: "companyName", label: "Company Name", placeholder: "Influexa Entertainment" },
  { key: "email", label: "Contact Email", placeholder: "info@influexaentertainment.com" },
  { key: "phone", label: "Phone", placeholder: "+91 8052140001" },
  { key: "whatsapp", label: "WhatsApp", placeholder: "+91 9238141488" },
  { key: "address", label: "Address", placeholder: "Plot No 20, Block H-1/A, Sector-63, Noida..." },
  { key: "instagram", label: "Instagram URL", placeholder: "https://instagram.com/influexa" },
  { key: "youtube", label: "YouTube URL", placeholder: "https://youtube.com/influexa" },
  { key: "facebook", label: "Facebook URL", placeholder: "https://facebook.com/influexa" },
  { key: "twitter", label: "Twitter/X URL", placeholder: "https://twitter.com/influexa" },
  { key: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/company/influexa" },
  { key: "seoTitle", label: "SEO Meta Title", placeholder: "Influexa Entertainment | Influencer Marketing Agency India" },
  { key: "seoDescription", label: "SEO Meta Description", placeholder: "North India's leading influencer marketing agency..." },
];

export default function SiteSettingsManager() {
  const queryClient = useQueryClient();
  const { data: settings } = useQuery({ queryKey: ["siteSettings", "getAll"], queryFn: siteSettingsApi.getAll });
  const setBulk = useMutation({
    mutationFn: (entries: { key: string; value: string }[]) => siteSettingsApi.setBulk(entries),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["siteSettings"] }),
  });

  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (settings) setValues(settings);
  }, [settings]);

  async function handleSave() {
    try {
      const entries = Object.entries(values).map(([key, value]) => ({ key, value }));
      await setBulk.mutateAsync(entries);
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Website Settings</h2>
          <p className="text-gray-400 text-sm">Update company info, contact details, SEO settings</p>
        </div>
        <Button onClick={handleSave} className="bg-violet-600 hover:bg-violet-700">
          <Save className="w-4 h-4 mr-2" /> Save All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FIELDS.map((f) => (
          <div key={f.key} className={`space-y-2 ${f.key === "address" || f.key.includes("seo") ? "md:col-span-2" : ""}`}>
            <Label>{f.label}</Label>
            <Input
              value={values[f.key] ?? ""}
              onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              placeholder={f.placeholder}
              className="bg-gray-900 border-gray-700"
            />
          </div>
        ))}
      </div>

      <Button onClick={handleSave} className="bg-violet-600 hover:bg-violet-700 w-full">
        <Save className="w-4 h-4 mr-2" /> Save Settings
      </Button>
    </div>
  );
}

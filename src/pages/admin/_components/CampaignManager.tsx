import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePaginatedApi } from "@/hooks/use-paginated-api.ts";
import { campaignsApi, type Campaign, type CampaignInput } from "@/lib/api/campaigns.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star, ImageIcon } from "lucide-react";

type FormState = CampaignInput;

const EMPTY: FormState = {
  title: "",
  brand: "",
  industry: "",
  campaignType: "",
  budget: "",
  reach: "",
  views: "",
  engagementRate: "",
  roi: "",
  imageUrl: "",
  description: "",
  status: "planning",
  featured: false,
};

const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-500/20 text-green-400",
  planning: "bg-blue-500/20 text-blue-400",
  completed: "bg-violet-500/20 text-violet-400",
  paused: "bg-yellow-500/20 text-yellow-400",
};

export default function CampaignManager() {
  const queryClient = useQueryClient();
  const { results: campaigns, loadMore, status } = usePaginatedApi(
    ["campaigns", "listPaginated"],
    campaignsApi.listPaginated,
    20
  );

  const create = useMutation({
    mutationFn: campaignsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["campaigns"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CampaignInput> }) => campaignsApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["campaigns"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => campaignsApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["campaigns"] }),
  });

  const saving = create.isPending || update.isPending;

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Campaign | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  }

  function openEdit(c: Campaign) {
    setEditing(c);
    const { _id, _creationTime, ...clean } = c;
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...clean });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.title || !form.brand) {
      toast.error("Title and brand are required");
      return;
    }
    try {
      if (editing) {
        await update.mutateAsync({ id: editing._id, input: form });
        toast.success("Campaign updated");
      } else {
        await create.mutateAsync(form);
        toast.success("Campaign created");
      }
      setOpen(false);
    } catch (e) {
      console.error(e);
      toast.error("Failed to save campaign");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this campaign?")) return;
    try {
      await remove.mutateAsync(id);
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Campaign Management</h2>
          <p className="text-gray-400 text-sm">Add and manage all campaigns</p>
        </div>
        <Button onClick={openCreate} className="bg-violet-600 hover:bg-violet-700">
          <Plus className="w-4 h-4 mr-2" /> Add Campaign
        </Button>
      </div>

      <div className="space-y-3">
        {campaigns?.map((c) => (
          <div key={c._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center gap-4">
            {c.imageUrl ? (
              <img src={c.imageUrl} alt={c.title} className="w-16 h-12 object-cover rounded-md shrink-0" />
            ) : (
              <div className="w-16 h-12 rounded-md bg-gray-800 flex items-center justify-center shrink-0">
                <ImageIcon className="w-5 h-5 text-gray-600" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-white truncate">{c.title}</span>
                {c.featured && <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />}
                <Badge className={STATUS_COLORS[c.status] ?? ""}>{c.status}</Badge>
              </div>
              <div className="text-sm text-gray-400 mt-1">
                {c.brand}{c.industry ? ` · ${c.industry}` : ""}{c.budget ? ` · ₹${c.budget}` : ""}
              </div>
              <div className="text-xs text-gray-500 mt-1 flex gap-3">
                {c.reach && <span>Reach: {c.reach}</span>}
                {c.views && <span>Views: {c.views}</span>}
                {c.roi && <span>ROI: {c.roi}</span>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button variant="ghost" size="icon" onClick={() => openEdit(c)}>
                <Pencil className="w-4 h-4 text-gray-400" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(c._id)}>
                <Trash2 className="w-4 h-4 text-red-400" />
              </Button>
            </div>
          </div>
        ))}
        {campaigns?.length === 0 && (
          <div className="text-center py-12 text-gray-500">No campaigns yet. Add your first campaign.</div>
        )}
        {status === "CanLoadMore" && (
          <Button variant="ghost" className="w-full text-gray-400" onClick={() => loadMore(20)}>
            Load more
          </Button>
        )}
      </div>

      <Dialog open={open} onOpenChange={(v) => { if (!saving) { setOpen(v); } }}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Campaign" : "Add Campaign"}</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            {/* Campaign Name */}
            <div className="col-span-2 space-y-2">
              <Label>Campaign Name *</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. Brand Diwali Campaign 2024" />
            </div>

            {/* Brand & Industry */}
            <div className="space-y-2">
              <Label>Brand *</Label>
              <Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="Brand name" />
            </div>
            <div className="space-y-2">
              <Label>Industry</Label>
              <Input value={form.industry ?? ""} onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. FMCG, Fashion" />
            </div>

            {/* Campaign Type & Status */}
            <div className="space-y-2">
              <Label>Campaign Type</Label>
              <Input value={form.campaignType ?? ""} onChange={(e) => setForm({ ...form, campaignType: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="Movie, Music, PR..." />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as Campaign["status"] })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Metrics */}
            <div className="space-y-2">
              <Label>Budget</Label>
              <Input value={form.budget ?? ""} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 5,00,000" />
            </div>
            <div className="space-y-2">
              <Label>Reach</Label>
              <Input value={form.reach ?? ""} onChange={(e) => setForm({ ...form, reach: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 50M" />
            </div>
            <div className="space-y-2">
              <Label>Views</Label>
              <Input value={form.views ?? ""} onChange={(e) => setForm({ ...form, views: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 12M" />
            </div>
            <div className="space-y-2">
              <Label>Engagement Rate</Label>
              <Input value={form.engagementRate ?? ""} onChange={(e) => setForm({ ...form, engagementRate: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 8.5%" />
            </div>
            <div className="space-y-2">
              <Label>ROI</Label>
              <Input value={form.roi ?? ""} onChange={(e) => setForm({ ...form, roi: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 3.2x" />
            </div>

            {/* Cover Image URL */}
            <div className="col-span-2 space-y-2">
              <Label>Cover Image URL</Label>
              <Input
                value={form.imageUrl ?? ""}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className="bg-gray-800 border-gray-700"
                placeholder="https://..."
              />
            </div>

            {/* Description */}
            <div className="col-span-2 space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description ?? ""} onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={3} />
            </div>

            {/* Featured */}
            <div className="col-span-2 flex items-center gap-3">
              <input type="checkbox" id="featured" checked={form.featured ?? false}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="featured" className="cursor-pointer">Feature this campaign on homepage</Label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="ghost" onClick={() => setOpen(false)} className="flex-1" disabled={saving}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1 bg-violet-600 hover:bg-violet-700" disabled={saving}>
              {saving ? "Saving..." : editing ? "Save Changes" : "Create Campaign"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

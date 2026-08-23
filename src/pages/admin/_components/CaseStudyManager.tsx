import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePaginatedApi } from "@/hooks/use-paginated-api.ts";
import { caseStudiesApi, type CaseStudy, type CaseStudyInput } from "@/lib/api/caseStudies.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

const EMPTY: CaseStudyInput = {
  title: "",
  brand: "",
  industry: "",
  objective: "",
  execution: "",
  results: "",
  reach: "",
  views: "",
  engagementRate: "",
  roi: "",
  coverImage: "",
  videoLink: "",
  pdfLink: "",
  featured: false,
};

export default function CaseStudyManager() {
  const queryClient = useQueryClient();
  const { results, loadMore, status } = usePaginatedApi(
    ["caseStudies", "listPaginated"],
    caseStudiesApi.listPaginated,
    20
  );
  const create = useMutation({
    mutationFn: caseStudiesApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["caseStudies"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CaseStudyInput> }) => caseStudiesApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["caseStudies"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => caseStudiesApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["caseStudies"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CaseStudy | null>(null);
  const [form, setForm] = useState<CaseStudyInput>(EMPTY);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  }

  function openEdit(c: CaseStudy) {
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
        toast.success("Case study updated");
      } else {
        await create.mutateAsync(form);
        toast.success("Case study created");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this case study?")) return;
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
          <h2 className="text-2xl font-bold text-white">Case Studies</h2>
          <p className="text-gray-400 text-sm">Showcase your best campaign results</p>
        </div>
        <Button onClick={openCreate} className="bg-violet-600 hover:bg-violet-700">
          <Plus className="w-4 h-4 mr-2" /> Add Case Study
        </Button>
      </div>

      <div className="space-y-3">
        {results?.map((c) => (
          <div key={c._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center gap-4">
            {c.coverImage && (
              <img src={c.coverImage} alt={c.title} className="w-16 h-12 object-cover rounded-md" />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{c.title}</span>
                {c.featured && <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />}
              </div>
              <div className="text-sm text-gray-400">{c.brand} {c.industry ? `· ${c.industry}` : ""}</div>
              <div className="text-xs text-gray-500 mt-1 flex gap-3">
                {c.reach && <span>Reach: {c.reach}</span>}
                {c.views && <span>Views: {c.views}</span>}
                {c.roi && <span>ROI: {c.roi}</span>}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={() => openEdit(c)}>
                <Pencil className="w-4 h-4 text-gray-400" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(c._id)}>
                <Trash2 className="w-4 h-4 text-red-400" />
              </Button>
            </div>
          </div>
        ))}
        {results?.length === 0 && (
          <div className="text-center py-12 text-gray-500">No case studies yet.</div>
        )}
        {status === "CanLoadMore" && (
          <Button variant="ghost" className="w-full text-gray-400" onClick={() => loadMore(20)}>Load more</Button>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Case Study" : "Add Case Study"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label>Title *</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="bg-gray-800 border-gray-700" />
            </div>
            <div className="space-y-2">
              <Label>Brand *</Label>
              <Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="bg-gray-800 border-gray-700" />
            </div>
            <div className="space-y-2">
              <Label>Industry</Label>
              <Input value={form.industry ?? ""} onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="bg-gray-800 border-gray-700" />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Campaign Objective</Label>
              <Textarea value={form.objective ?? ""} onChange={(e) => setForm({ ...form, objective: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={2} />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Execution Strategy</Label>
              <Textarea value={form.execution ?? ""} onChange={(e) => setForm({ ...form, execution: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={2} />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Results</Label>
              <Textarea value={form.results ?? ""} onChange={(e) => setForm({ ...form, results: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={2} />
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
            <div className="col-span-2 space-y-2">
              <Label>Cover Image URL</Label>
              <Input value={form.coverImage ?? ""} onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Video Link</Label>
              <Input value={form.videoLink ?? ""} onChange={(e) => setForm({ ...form, videoLink: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="YouTube URL" />
            </div>
            <div className="space-y-2">
              <Label>PDF Link</Label>
              <Input value={form.pdfLink ?? ""} onChange={(e) => setForm({ ...form, pdfLink: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="PDF URL" />
            </div>
            <div className="col-span-2 flex items-center gap-3">
              <input type="checkbox" id="cs-featured" checked={form.featured ?? false}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="cs-featured" className="cursor-pointer">Feature on homepage</Label>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="ghost" onClick={() => setOpen(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleSave} className="flex-1 bg-violet-600 hover:bg-violet-700">Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { testimonialsApi, type Testimonial, type TestimonialInput } from "@/lib/api/testimonials.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

const EMPTY: TestimonialInput = {
  clientName: "",
  review: "",
  rating: 5,
  featured: true,
};

export default function TestimonialManager() {
  const queryClient = useQueryClient();
  const { data: testimonials } = useQuery({ queryKey: ["testimonials", "list"], queryFn: testimonialsApi.list });

  const create = useMutation({
    mutationFn: (input: TestimonialInput) => testimonialsApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["testimonials"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<TestimonialInput> }) => testimonialsApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["testimonials"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => testimonialsApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["testimonials"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<TestimonialInput>(EMPTY);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  }

  function openEdit(t: Testimonial) {
    setEditing(t);
    const { _id, _creationTime, ...clean } = t as Testimonial & { _creationTime?: number };
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...clean });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.clientName || !form.review) {
      toast.error("Client name and review are required");
      return;
    }
    try {
      if (editing) {
        await update.mutateAsync({ id: editing._id, input: form });
        toast.success("Testimonial updated");
      } else {
        await create.mutateAsync(form);
        toast.success("Testimonial added");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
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
          <h2 className="text-2xl font-bold text-white">Testimonials</h2>
          <p className="text-gray-400 text-sm">Manage client reviews and testimonials</p>
        </div>
        <Button onClick={openCreate} className="bg-violet-600 hover:bg-violet-700">
          <Plus className="w-4 h-4 mr-2" /> Add Testimonial
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials?.map((t) => (
          <div key={t._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                {t.photo ? (
                  <img src={t.photo} alt={t.clientName} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold">
                    {(t.clientName ?? t.name ?? "?")[0]}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-white text-sm">{t.clientName ?? t.name}</div>
                  <div className="text-xs text-gray-400">
                    {t.designation ?? t.role}{t.company ? ` · ${t.company}` : ""}
                  </div>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(t as Testimonial)}>
                  <Pencil className="w-3 h-3 text-gray-400" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDelete(t._id)}>
                  <Trash2 className="w-3 h-3 text-red-400" />
                </Button>
              </div>
            </div>
            {t.rating && (
              <div className="flex gap-0.5 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < (t.rating ?? 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`} />
                ))}
              </div>
            )}
            <p className="text-gray-300 text-sm mt-2 line-clamp-3">{t.review ?? t.quote}</p>
          </div>
        ))}
        {testimonials?.length === 0 && (
          <div className="col-span-2 text-center py-12 text-gray-500">No testimonials yet.</div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Testimonial" : "Add Testimonial"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Client Name *</Label>
                <Input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  className="bg-gray-800 border-gray-700" placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input value={form.company ?? ""} onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="bg-gray-800 border-gray-700" placeholder="Brand name" />
              </div>
              <div className="space-y-2">
                <Label>Designation</Label>
                <Input value={form.designation ?? ""} onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="bg-gray-800 border-gray-700" placeholder="Marketing Head" />
              </div>
              <div className="space-y-2">
                <Label>Rating (1-5)</Label>
                <Input type="number" min={1} max={5} value={form.rating ?? 5}
                  onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })}
                  className="bg-gray-800 border-gray-700" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Photo URL</Label>
              <Input value={form.photo ?? ""} onChange={(e) => setForm({ ...form, photo: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Review *</Label>
              <Textarea value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={3} />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="t-featured" checked={form.featured ?? true}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="t-featured" className="cursor-pointer">Show on homepage</Label>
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

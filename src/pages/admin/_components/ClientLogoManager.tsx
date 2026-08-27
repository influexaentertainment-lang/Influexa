import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { clientLogosApi, type ClientLogo, type ClientLogoInput } from "@/lib/api/clientLogos";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Globe } from "lucide-react";

type Logo = ClientLogo;

const EMPTY: ClientLogoInput = {
  brandName: "",
  active: true,
};

export default function ClientLogoManager() {
  const queryClient = useQueryClient();
  const { data: logos } = useQuery({ queryKey: ["clientLogos", "listAll"], queryFn: clientLogosApi.listAll });

  const create = useMutation({
    mutationFn: (input: ClientLogoInput) => clientLogosApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clientLogos"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<ClientLogoInput> }) => clientLogosApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clientLogos"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => clientLogosApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["clientLogos"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Logo | null>(null);
  const [form, setForm] = useState<ClientLogoInput>(EMPTY);

  function openCreate() { setEditing(null); setForm(EMPTY); setOpen(true); }
  function openEdit(l: Logo) {
    setEditing(l);
    const { _id, _creationTime, ...clean } = l as Logo & { _creationTime?: number };
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...clean });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.brandName) { toast.error("Brand name required"); return; }
    try {
      if (editing) { await update.mutateAsync({ id: editing._id, input: form }); toast.success("Updated"); }
      else { await create.mutateAsync(form); toast.success("Added"); }
      setOpen(false);
    } catch { toast.error("Failed to save"); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete?")) return;
    try { await remove.mutateAsync(id); toast.success("Deleted"); } catch { toast.error("Failed"); }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Client Logos</h2>
          <p className="text-muted-foreground text-sm">Manage brands shown in the "Trusted By" section</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Add Brand
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {logos?.map((l) => (
          <div key={l._id} className={`bg-card border border-border rounded-lg p-4 flex flex-col items-center gap-3 shadow-sm ${l.active === false ? "opacity-50" : ""}`}>
            {l.logoUrl ? (
              <img src={l.logoUrl} alt={l.brandName} className="h-10 object-contain" />
            ) : (
              <div className="h-10 w-full flex items-center justify-center text-muted-foreground font-bold text-sm">
                {l.brandName}
              </div>
            )}
            <div className="text-xs text-muted-foreground text-center">{l.brandName}</div>
            <div className="flex gap-2">
              {l.websiteUrl && (
                <a href={l.websiteUrl} target="_blank" rel="noopener noreferrer">
                  <Globe className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                </a>
              )}
              <button onClick={() => openEdit(l as Logo)}><Pencil className="w-3 h-3 text-muted-foreground hover:text-foreground" /></button>
              <button onClick={() => handleDelete(l._id)}><Trash2 className="w-3 h-3 text-destructive hover:text-destructive/80" /></button>
            </div>
          </div>
        ))}
        {logos?.length === 0 && (
          <div className="col-span-4 text-center py-12 text-muted-foreground">No brands added yet.</div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border text-foreground max-w-md">
          <DialogHeader><DialogTitle>{editing ? "Edit Brand" : "Add Brand"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Brand Name *</Label>
              <Input value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                className="bg-muted border-border" />
            </div>
            <div className="space-y-2">
              <Label>Logo URL</Label>
              <Input value={form.logoUrl ?? ""} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                className="bg-muted border-border" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Website URL</Label>
              <Input value={form.websiteUrl ?? ""} onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                className="bg-muted border-border" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Display Order</Label>
              <Input type="number" value={form.displayOrder ?? ""} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || undefined })}
                className="bg-muted border-border" />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="logo-active" checked={form.active ?? true}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="logo-active" className="cursor-pointer">Active (shown on website)</Label>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="ghost" onClick={() => setOpen(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleSave} className="flex-1">Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

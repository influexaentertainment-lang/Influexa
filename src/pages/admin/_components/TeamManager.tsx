import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { teamMembersApi, type TeamMember, type TeamMemberInput } from "@/lib/api/team";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";

const EMPTY: TeamMemberInput = { name: "", designation: "", active: true };

export default function TeamManager() {
  const queryClient = useQueryClient();
  const { data: members } = useQuery({ queryKey: ["teamMembers", "listAll"], queryFn: teamMembersApi.listAll });

  const create = useMutation({
    mutationFn: (input: TeamMemberInput) => teamMembersApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teamMembers"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<TeamMemberInput> }) => teamMembersApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teamMembers"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => teamMembersApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teamMembers"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [form, setForm] = useState<TeamMemberInput>(EMPTY);

  function openCreate() { setEditing(null); setForm(EMPTY); setOpen(true); }
  function openEdit(m: TeamMember) {
    setEditing(m);
    const { _id, _creationTime, ...clean } = m as TeamMember & { _creationTime?: number };
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...clean });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.name || !form.designation) { toast.error("Name and designation required"); return; }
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
          <h2 className="text-2xl font-bold text-foreground">Team Management</h2>
          <p className="text-muted-foreground text-sm">Manage your team members</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Add Member
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {members?.map((m) => (
          <div key={m._id} className={`bg-card border border-border rounded-lg p-4 shadow-sm ${m.active === false ? "opacity-50" : ""}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {m.name[0]}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-foreground text-sm">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.designation}</div>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(m as TeamMember)}><Pencil className="w-3 h-3 text-muted-foreground hover:text-foreground" /></button>
                <button onClick={() => handleDelete(m._id)}><Trash2 className="w-3 h-3 text-destructive hover:text-destructive/80" /></button>
              </div>
            </div>
            {m.linkedin && (
              <a href={m.linkedin} target="_blank" rel="noopener noreferrer"
                className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:underline">
                <ExternalLink className="w-3 h-3" /> LinkedIn
              </a>
            )}
          </div>
        ))}
        {members?.length === 0 && (
          <div className="col-span-3 text-center py-12 text-muted-foreground">No team members yet.</div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border text-foreground max-w-md">
          <DialogHeader><DialogTitle>{editing ? "Edit Member" : "Add Member"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-muted border-border" />
              </div>
              <div className="space-y-2">
                <Label>Designation *</Label>
                <Input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="bg-muted border-border" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Photo URL</Label>
              <Input value={form.photo ?? ""} onChange={(e) => setForm({ ...form, photo: e.target.value })}
                className="bg-muted border-border" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn URL</Label>
              <Input value={form.linkedin ?? ""} onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                className="bg-muted border-border" />
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea value={form.bio ?? ""} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="bg-muted border-border" rows={2} />
            </div>
            <div className="space-y-2">
              <Label>Display Order</Label>
              <Input type="number" value={form.displayOrder ?? ""} onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || undefined })}
                className="bg-muted border-border" />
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

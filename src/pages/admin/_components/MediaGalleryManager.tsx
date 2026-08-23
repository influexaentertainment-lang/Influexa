import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePaginatedApi } from "@/hooks/use-paginated-api.ts";
import { mediaGalleryApi, type MediaItem, type MediaItemInput } from "@/lib/api/mediaGallery.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Image, Video, Play, ExternalLink } from "lucide-react";

const EMPTY: MediaItemInput = { mediaType: "image", url: "", active: true };

const TYPE_ICONS = { image: Image, video: Video, reel: Play };
const TYPE_COLORS: Record<string, string> = {
  image: "bg-blue-500/20 text-blue-400",
  video: "bg-red-500/20 text-red-400",
  reel: "bg-pink-500/20 text-pink-400",
};

export default function MediaGalleryManager() {
  const queryClient = useQueryClient();
  const { results, loadMore, status } = usePaginatedApi(
    ["mediaGallery", "listAll"],
    mediaGalleryApi.listAll,
    30
  );
  const create = useMutation({
    mutationFn: mediaGalleryApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediaGallery"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<MediaItemInput> }) => mediaGalleryApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediaGallery"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => mediaGalleryApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediaGallery"] }),
  });

  const saving = create.isPending || update.isPending;

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<MediaItem | null>(null);
  const [form, setForm] = useState<MediaItemInput>(EMPTY);
  const [filterType, setFilterType] = useState("all");

  const filtered = (results ?? []).filter(
    (m) => filterType === "all" || m.mediaType === filterType
  );

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  }

  function openEdit(m: MediaItem) {
    setEditing(m);
    const { _id, _creationTime, ...clean } = m;
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...clean });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.url) {
      toast.error("Please enter a URL");
      return;
    }
    try {
      if (editing) {
        await update.mutateAsync({ id: editing._id, input: form });
        toast.success("Media updated");
      } else {
        await create.mutateAsync(form);
        toast.success("Media added");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save media");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this media item?")) return;
    try {
      await remove.mutateAsync(id);
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  }

  async function toggleActive(item: MediaItem) {
    try {
      await update.mutateAsync({ id: item._id, input: { active: !item.active } });
    } catch {
      toast.error("Failed to update");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-white">Media Gallery</h2>
          <p className="text-gray-400 text-sm">Manage images, videos, and reels</p>
        </div>
        <Button onClick={openCreate} className="bg-violet-600 hover:bg-violet-700">
          <Plus className="w-4 h-4 mr-2" /> Add Media
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {["all", "image", "video", "reel"].map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer capitalize ${
              filterType === t
                ? "bg-violet-600 text-white"
                : "bg-gray-900 text-gray-400 hover:text-white border border-gray-800"
            }`}
          >
            {t}
          </button>
        ))}
        <span className="ml-auto text-xs text-gray-500 self-center">{filtered.length} items</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {filtered.map((item) => {
          const Icon = TYPE_ICONS[item.mediaType];
          const thumb = item.thumbnailUrl ?? (item.mediaType === "image" ? item.url : undefined);
          return (
            <div
              key={item._id}
              className={`bg-gray-900 border rounded-xl overflow-hidden group ${
                item.active === false ? "border-gray-800 opacity-50" : "border-gray-700"
              }`}
            >
              <div className="relative aspect-video bg-gray-800 flex items-center justify-center">
                {thumb ? (
                  <img src={thumb} alt={item.title ?? ""} className="w-full h-full object-cover" />
                ) : (
                  <Icon className="w-8 h-8 text-gray-600" />
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </a>
                  )}
                  <button onClick={() => openEdit(item)} className="cursor-pointer">
                    <Pencil className="w-4 h-4 text-white" />
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="cursor-pointer">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
              <div className="p-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs text-white truncate">{item.title ?? item.campaign ?? "Untitled"}</span>
                  <Badge className={`text-[10px] px-1.5 py-0 shrink-0 ${TYPE_COLORS[item.mediaType]}`}>
                    {item.mediaType}
                  </Badge>
                </div>
                <button
                  onClick={() => toggleActive(item)}
                  className={`mt-1 text-[10px] cursor-pointer ${item.active !== false ? "text-green-400" : "text-gray-500"}`}
                >
                  {item.active !== false ? "● Active" : "● Hidden"}
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-4 text-center py-16 text-gray-500">
            No media yet. Add images, videos, or reels.
          </div>
        )}
      </div>

      {status === "CanLoadMore" && (
        <Button variant="ghost" className="w-full text-gray-400" onClick={() => loadMore(30)}>
          Load more
        </Button>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={open} onOpenChange={(v) => { if (!saving) { setOpen(v); } }}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Media" : "Add Media"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Media Type */}
            <div className="space-y-2">
              <Label>Media Type</Label>
              <Select
                value={form.mediaType}
                onValueChange={(v) => setForm({ ...form, mediaType: v as MediaItem["mediaType"] })}
              >
                <SelectTrigger className="bg-gray-800 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">Image</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="reel">Reel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Media URL */}
            <div className="space-y-2">
              <Label>Media URL</Label>
              <Input
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                className="bg-gray-800 border-gray-700"
                placeholder="https://..."
              />
            </div>

            {/* Thumbnail URL */}
            <div className="space-y-2">
              <Label>Thumbnail URL</Label>
              <Input
                value={form.thumbnailUrl ?? ""}
                onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                className="bg-gray-800 border-gray-700"
                placeholder="https:// (optional)"
              />
            </div>

            {/* Title & Campaign */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={form.title ?? ""}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="bg-gray-800 border-gray-700"
                  placeholder="e.g. Diwali 2024"
                />
              </div>
              <div className="space-y-2">
                <Label>Campaign / Brand</Label>
                <Input
                  value={form.campaign ?? ""}
                  onChange={(e) => setForm({ ...form, campaign: e.target.value })}
                  className="bg-gray-800 border-gray-700"
                  placeholder="e.g. Pepsi India"
                />
              </div>
            </div>

            {/* Active toggle */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="media-active"
                checked={form.active ?? true}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="w-4 h-4 accent-violet-500"
              />
              <Label htmlFor="media-active" className="cursor-pointer">
                Active (shown on website gallery)
              </Label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => setOpen(false)} className="flex-1" disabled={saving}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1 bg-violet-600 hover:bg-violet-700" disabled={saving}>
              {saving ? "Saving..." : editing ? "Save Changes" : "Add"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

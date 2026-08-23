import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { influencersApi, type Influencer } from "@/lib/api/influencers.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Plus, Pencil, Trash2, Search, Download, Filter, X,
  Users, CheckCircle, XCircle, Star, ExternalLink,
} from "lucide-react";

type InfluencerForm = Omit<Influencer, "_id" | "_creationTime">;

const EMPTY: InfluencerForm = {
  name: "",
  category: "Fashion & Lifestyle",
  followers: "",
  status: "active",
};

const STATUS_COLORS: Record<string, string> = {
  active: "bg-green-500/20 text-green-400 border-green-500/30",
  inactive: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  blacklisted: "bg-red-500/20 text-red-400 border-red-500/30",
};

const AVAILABILITY_COLORS: Record<string, string> = {
  available: "bg-green-500/20 text-green-400 border-green-500/30",
  busy: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  on_leave: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

const CATEGORIES = [
  "Fashion & Lifestyle", "Beauty & Skincare", "Travel", "Food & Dining",
  "Automobile", "Technology & Gadgets", "Finance & Investment", "Education",
  "Parenting", "Health & Fitness", "Comedy & Entertainment", "Gaming",
  "Movies & OTT", "Music Promotion", "Luxury Lifestyle", "Real Estate",
  "Business & Entrepreneurship", "Regional Language Creators",
  "Political & Public Awareness", "Government Awareness Campaigns",
];

const LANGUAGES = [
  "Hindi", "English", "Punjabi", "Haryanvi", "Bhojpuri", "Awadhi",
  "Marathi", "Gujarati", "Bengali", "Odia", "Tamil", "Telugu",
  "Kannada", "Malayalam", "Assamese", "Manipuri", "Konkani", "Urdu", "Other",
];

const STATES = [
  // North India
  "Delhi", "Uttar Pradesh", "Punjab", "Haryana", "Rajasthan", "Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir",
  // West India
  "Maharashtra", "Gujarat", "Goa",
  // South India
  "Karnataka", "Tamil Nadu", "Kerala", "Telangana", "Andhra Pradesh",
  // East India
  "West Bengal", "Odisha", "Jharkhand", "Bihar",
  // North East India
  "Assam", "Meghalaya", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura", "Sikkim",
  // Central India
  "Madhya Pradesh", "Chhattisgarh",
  "Other",
];

const PLATFORMS = ["Instagram", "YouTube", "Both", "Regional"];

const CREATOR_TIERS = ["Nano", "Micro", "Mid-Tier", "Macro", "Mega", "Celebrity"];

const TIER_RANGES: Record<string, string> = {
  Nano: "1K–10K",
  Micro: "10K–100K",
  "Mid-Tier": "100K–500K",
  Macro: "500K–1M",
  Mega: "1M–5M",
  Celebrity: "5M+",
};

const GENDERS = ["Male", "Female", "Other"];

const NICHES = [
  "Fashion & Style", "Beauty & Makeup", "Fitness & Health", "Food & Cooking",
  "Travel & Adventure", "Tech & Gadgets", "Gaming", "Comedy & Entertainment",
  "Education & Learning", "Finance & Business", "Music & Dance", "Art & Photography",
  "Automobile & Bikes", "Parenting & Family", "Motivation & Spirituality",
  "Vlogging & Daily Life", "Movies & Reviews", "Sports & Cricket",
  "DIY & Crafts", "Real Estate & Property",
];

function exportToCSV(influencers: Influencer[]) {
  const headers = [
    "Name", "Category", "Platform", "Creator Tier", "Gender", "Language", "State", "City",
    "Followers", "Engagement Rate", "Cost/Reel (₹)", "Cost/Story (₹)", "Cost/Post (₹)",
    "Instagram", "YouTube", "Email", "Phone", "Status", "Availability", "Show in Network", "Bio"
  ];
  const rows = influencers.map((inf) => [
    inf.name, inf.category, inf.platform ?? "", inf.creatorType ?? "", inf.gender ?? "",
    inf.language ?? "", inf.state ?? "", inf.city ?? "",
    inf.followers, inf.engagementRate ?? "", inf.costPerReel ?? "", inf.costPerStory ?? "", inf.costPerPost ?? "",
    inf.instagram ?? "", inf.youtube ?? "", inf.email ?? "", inf.phone ?? "",
    inf.status, inf.availabilityStatus ?? "", inf.showInMarketplace ? "Yes" : "No",
    (inf.bio ?? "").replace(/,/g, " "),
  ]);

  const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `influexa-creators-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function InfluencerCRM() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterLanguage, setFilterLanguage] = useState("all");
  const [filterState, setFilterState] = useState("all");
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [filterGender, setFilterGender] = useState("all");
  const [filterTier, setFilterTier] = useState("all");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const queryClient = useQueryClient();

  const influencerFilters = {
    status: filterStatus !== "all" ? filterStatus : undefined,
    category: filterCategory !== "all" ? filterCategory : undefined,
    language: filterLanguage !== "all" ? filterLanguage : undefined,
    state: filterState !== "all" ? filterState : undefined,
    platform: filterPlatform !== "all" ? filterPlatform : undefined,
    gender: filterGender !== "all" ? filterGender : undefined,
    creatorType: filterTier !== "all" ? filterTier : undefined,
  };

  const { data: all } = useQuery({
    queryKey: ["influencers", "listAll", influencerFilters],
    queryFn: () => influencersApi.listAll(influencerFilters),
  });

  const { data: stats } = useQuery({ queryKey: ["influencers", "stats"], queryFn: influencersApi.getStats });

  const create = useMutation({
    mutationFn: (input: InfluencerForm) => influencersApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["influencers"] }),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<InfluencerForm> }) => influencersApi.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["influencers"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => influencersApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["influencers"] }),
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Influencer | null>(null);
  const [form, setForm] = useState<InfluencerForm>(EMPTY);

  const filtered = (all ?? []).filter((inf) => {
    const q = search.toLowerCase();
    return (
      !q ||
      inf.name.toLowerCase().includes(q) ||
      (inf.category ?? "").toLowerCase().includes(q) ||
      (inf.state ?? "").toLowerCase().includes(q) ||
      (inf.city ?? "").toLowerCase().includes(q) ||
      (inf.instagram ?? "").toLowerCase().includes(q) ||
      (inf.language ?? "").toLowerCase().includes(q) ||
      (inf.creatorType ?? "").toLowerCase().includes(q)
    );
  });

  const activeFilterCount = [filterStatus, filterCategory, filterLanguage, filterState, filterPlatform, filterGender, filterTier].filter((f) => f !== "all").length;

  function clearFilters() {
    setFilterStatus("all");
    setFilterCategory("all");
    setFilterLanguage("all");
    setFilterState("all");
    setFilterPlatform("all");
    setFilterGender("all");
    setFilterTier("all");
  }

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setOpen(true);
  }

  function openEdit(inf: Influencer) {
    setEditing(inf);
    const { _id, _creationTime, ...rest } = inf;
    void _id; void _creationTime;
    setForm({ ...EMPTY, ...rest });
    setOpen(true);
  }

  async function handleSave() {
    if (!form.name || !form.category || !form.followers) {
      toast.error("Name, category, and followers are required");
      return;
    }
    try {
      if (editing) {
        await update.mutateAsync({ id: editing._id, input: form });
        toast.success("Influencer updated");
      } else {
        await create.mutateAsync(form);
        toast.success("Influencer added");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this influencer?")) return;
    try {
      await remove.mutateAsync(id);
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-white">Influencer CRM</h2>
          <p className="text-gray-400 text-sm">Manage India's largest verified creator network</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            className="border border-gray-700 text-gray-300 hover:text-white"
            onClick={() => filtered.length > 0 && exportToCSV(filtered)}
            disabled={!filtered.length}
          >
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
          <Button onClick={openCreate} className="bg-violet-600 hover:bg-violet-700">
            <Plus className="w-4 h-4 mr-2" /> Add Creator
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total", value: stats?.total ?? 0, icon: Users, color: "text-violet-400" },
          { label: "Active", value: stats?.active ?? 0, icon: CheckCircle, color: "text-green-400" },
          { label: "Inactive", value: stats?.inactive ?? 0, icon: XCircle, color: "text-gray-400" },
          { label: "In Network", value: stats?.inNetwork ?? 0, icon: Star, color: "text-blue-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-lg p-3 flex items-center gap-3">
            <Icon className={`w-5 h-5 ${color}`} />
            <div>
              <div className="text-xl font-bold text-white">{value}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Search + filter row */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, category, state, language, Instagram..."
            className="pl-10 bg-gray-900 border-gray-700"
          />
        </div>
        <Button
          variant="ghost"
          className={`border cursor-pointer ${activeFilterCount > 0 ? "border-violet-500 text-violet-400" : "border-gray-700 text-gray-400"} hover:text-white`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-1 bg-violet-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="icon" onClick={clearFilters} className="text-gray-400 hover:text-white border border-gray-700 cursor-pointer">
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Expandable filter panel */}
      {showFilters && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Status</Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="blacklisted">Blacklisted</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Platform</Label>
            <Select value={filterPlatform} onValueChange={setFilterPlatform}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                {PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Creator Tier</Label>
            <Select value={filterTier} onValueChange={setFilterTier}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                {CREATOR_TIERS.map((t) => (
                  <SelectItem key={t} value={t}>{t} ({TIER_RANGES[t]})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Gender</Label>
            <Select value={filterGender} onValueChange={setFilterGender}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genders</SelectItem>
                {GENDERS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Category</Label>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-gray-400">Language</Label>
            <Select value={filterLanguage} onValueChange={setFilterLanguage}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                {LANGUAGES.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1 col-span-2">
            <Label className="text-xs text-gray-400">State</Label>
            <Select value={filterState} onValueChange={setFilterState}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                {STATES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* Results count */}
      <div className="text-xs text-gray-500">
        Showing {filtered.length} of {all?.length ?? 0} creators
      </div>

      {/* Influencer list */}
      <div className="space-y-2">
        {filtered.map((inf) => (
          <div key={inf._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-start gap-4 hover:border-gray-700 transition-colors">
            {inf.profileImage ? (
              <img src={inf.profileImage} alt={inf.name} loading="lazy" className="w-12 h-12 rounded-full object-cover shrink-0" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold text-lg shrink-0">
                {inf.name[0]}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-white">{inf.name}</span>
                <Badge className={`text-xs border ${STATUS_COLORS[inf.status] ?? ""}`}>{inf.status}</Badge>
                {inf.availabilityStatus && (
                  <Badge className={`text-xs border ${AVAILABILITY_COLORS[inf.availabilityStatus] ?? ""}`}>
                    {inf.availabilityStatus.replace("_", " ")}
                  </Badge>
                )}
                {inf.showInMarketplace && (
                  <Badge className="text-xs bg-blue-500/20 text-blue-400 border-blue-500/30">Verified Network</Badge>
                )}
                {inf.showInCreatorCorner && (
                  <Badge className="text-xs bg-amber-500/20 text-amber-400 border-amber-500/30">Creator Corner</Badge>
                )}
                {inf.creatorType && (
                  <Badge className="text-xs bg-purple-500/20 text-purple-400 border-purple-500/30">
                    {inf.creatorType}
                  </Badge>
                )}
              </div>
              <div className="text-sm text-gray-400 mt-0.5">
                {inf.category}
                {inf.niche ? ` · ${inf.niche}` : ""}
                {inf.platform ? ` · ${inf.platform}` : ""}
                {inf.followers ? ` · ${inf.followers} followers` : ""}
                {inf.engagementRate ? ` · ${inf.engagementRate} ER` : ""}
                {inf.state ? ` · ${inf.state}` : ""}
                {inf.city ? `, ${inf.city}` : ""}
                {inf.language ? ` · ${inf.language}` : ""}
                {inf.gender ? ` · ${inf.gender}` : ""}
              </div>
              {(inf.costPerReel || inf.costPerPost) && (
                <div className="text-xs text-gray-500 mt-1">
                  {inf.costPerReel && <span className="mr-3">Reel: ₹{inf.costPerReel}</span>}
                  {inf.costPerStory && <span className="mr-3">Story: ₹{inf.costPerStory}</span>}
                  {inf.costPerPost && <span>Post: ₹{inf.costPerPost}</span>}
                </div>
              )}
              <div className="flex gap-3 mt-1">
                {inf.instagram && (
                  <a href={inf.instagram.startsWith("http") ? inf.instagram : `https://instagram.com/${inf.instagram}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-pink-400 text-xs hover:underline">
                    <ExternalLink className="w-3 h-3" /> Instagram
                  </a>
                )}
                {inf.youtube && (
                  <a href={inf.youtube.startsWith("http") ? inf.youtube : `https://youtube.com/${inf.youtube}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-red-400 text-xs hover:underline">
                    <ExternalLink className="w-3 h-3" /> YouTube
                  </a>
                )}
                {inf.email && <span className="text-gray-500 text-xs">{inf.email}</span>}
                {inf.phone && <span className="text-gray-500 text-xs">{inf.phone}</span>}
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <Button variant="ghost" size="icon" onClick={() => openEdit(inf)} className="cursor-pointer">
                <Pencil className="w-4 h-4 text-gray-400" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(inf._id)} className="cursor-pointer">
                <Trash2 className="w-4 h-4 text-red-400" />
              </Button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            {all?.length === 0 ? "No creators yet. Add your first creator!" : "No creators match your filters."}
          </div>
        )}
      </div>

      {/* Add / Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Creator" : "Add Creator"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label>Full Name *</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="Creator full name" />
            </div>
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={form.platform ?? "none"} onValueChange={(v) => setForm({ ...form, platform: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select platform" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select platform</SelectItem>
                  {PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Creator Tier</Label>
              <Select value={form.creatorType ?? "none"} onValueChange={(v) => setForm({ ...form, creatorType: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select tier" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select tier</SelectItem>
                  {CREATOR_TIERS.map((t) => <SelectItem key={t} value={t}>{t} ({TIER_RANGES[t]})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select value={form.gender ?? "none"} onValueChange={(v) => setForm({ ...form, gender: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select gender" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select gender</SelectItem>
                  {GENDERS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Language</Label>
              <Select value={form.language ?? "none"} onValueChange={(v) => setForm({ ...form, language: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select language" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select language</SelectItem>
                  {LANGUAGES.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>State</Label>
              <Select value={form.state ?? "none"} onValueChange={(v) => setForm({ ...form, state: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select state" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select state</SelectItem>
                  {STATES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>City</Label>
              <Input value={form.city ?? ""} onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. Noida" />
            </div>
            <div className="space-y-2">
              <Label>Followers *</Label>
              <Input value={form.followers} onChange={(e) => setForm({ ...form, followers: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 250K" />
            </div>
            <div className="space-y-2">
              <Label>Engagement Rate</Label>
              <Input value={form.engagementRate ?? ""} onChange={(e) => setForm({ ...form, engagementRate: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 5.2%" />
            </div>
            <div className="space-y-2">
              <Label>Cost Per Reel (₹)</Label>
              <Input value={form.costPerReel ?? ""} onChange={(e) => setForm({ ...form, costPerReel: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 15,000" />
            </div>
            <div className="space-y-2">
              <Label>Cost Per Story (₹)</Label>
              <Input value={form.costPerStory ?? ""} onChange={(e) => setForm({ ...form, costPerStory: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 5,000" />
            </div>
            <div className="space-y-2">
              <Label>Cost Per Post (₹)</Label>
              <Input value={form.costPerPost ?? ""} onChange={(e) => setForm({ ...form, costPerPost: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="e.g. 10,000" />
            </div>
            <div className="space-y-2">
              <Label>Instagram URL</Label>
              <Input value={form.instagram ?? ""} onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="https://instagram.com/..." />
            </div>
            <div className="space-y-2">
              <Label>YouTube URL</Label>
              <Input value={form.youtube ?? ""} onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="https://youtube.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={form.email ?? ""} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="creator@email.com" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="+91 XXXXX XXXXX" />
            </div>
            <div className="space-y-2">
              <Label>Availability</Label>
              <Select value={form.availabilityStatus ?? "none"} onValueChange={(v) => setForm({ ...form, availabilityStatus: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select availability" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select availability</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                  <SelectItem value="on_leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as Influencer["status"] })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="blacklisted">Blacklisted</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Profile Image URL</Label>
              <Input value={form.profileImage ?? ""} onChange={(e) => setForm({ ...form, profileImage: e.target.value })}
                className="bg-gray-800 border-gray-700" placeholder="https://..." />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Bio</Label>
              <Textarea value={form.bio ?? ""} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="bg-gray-800 border-gray-700" rows={2} placeholder="Short bio about this creator..." />
            </div>
            <div className="col-span-2 space-y-2">
              <Label>Niche (Creator Corner Category)</Label>
              <Select value={form.niche ?? "none"} onValueChange={(v) => setForm({ ...form, niche: v === "none" ? undefined : v })}>
                <SelectTrigger className="bg-gray-800 border-gray-700"><SelectValue placeholder="Select niche" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Select niche</SelectItem>
                  {NICHES.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 flex items-center gap-3 pt-2">
              <input type="checkbox" id="inf-marketplace" checked={form.showInMarketplace ?? false}
                onChange={(e) => setForm({ ...form, showInMarketplace: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="inf-marketplace" className="cursor-pointer">Show in Verified Creator Network (public website)</Label>
            </div>
            <div className="col-span-2 flex items-center gap-3">
              <input type="checkbox" id="inf-creator-corner" checked={form.showInCreatorCorner ?? false}
                onChange={(e) => setForm({ ...form, showInCreatorCorner: e.target.checked })}
                className="w-4 h-4 accent-violet-500" />
              <Label htmlFor="inf-creator-corner" className="cursor-pointer">Show in Creator Corner (sliding showcase on website)</Label>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="ghost" onClick={() => setOpen(false)} className="flex-1 cursor-pointer">Cancel</Button>
            <Button onClick={handleSave} className="flex-1 bg-violet-600 hover:bg-violet-700 cursor-pointer">Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

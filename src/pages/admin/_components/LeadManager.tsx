import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePaginatedApi } from "@/hooks/use-paginated-api";
import { leadsApi, type Lead } from "@/lib/api/leads";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Eye, Trash2, TrendingUp, Clock, CheckCircle2, XCircle, Mail, Phone, Building2, Download } from "lucide-react";
import { format } from "date-fns";

type LeadStatus = Lead["status"];

const STATUS_META: Record<LeadStatus, { label: string; color: string; icon: React.ElementType }> = {
  new:           { label: "New",           color: "bg-blue-500/10 text-blue-700 border-blue-500/30",     icon: Clock },
  contacted:     { label: "Contacted",     color: "bg-yellow-500/10 text-yellow-700 border-yellow-500/30", icon: Mail },
  proposal_sent: { label: "Proposal Sent", color: "bg-orange-500/10 text-orange-700 border-orange-500/30", icon: TrendingUp },
  negotiation:   { label: "Negotiation",   color: "bg-purple-500/10 text-purple-700 border-purple-500/30", icon: TrendingUp },
  won:           { label: "Won",           color: "bg-green-500/10 text-green-700 border-green-500/30",   icon: CheckCircle2 },
  lost:          { label: "Lost",          color: "bg-red-500/10 text-red-700 border-red-500/30",         icon: XCircle },
};

const ALL_STATUSES = Object.keys(STATUS_META) as LeadStatus[];

function exportLeadsCSV(leads: Lead[]) {
  const headers = ["Company", "Contact", "Email", "Phone", "Budget", "Objective", "Requirement", "Status", "Source", "Notes", "Date"];
  const rows = leads.map((l) => [
    l.companyName, l.contactPerson, l.email, l.phone ?? "", l.budget ?? "",
    l.campaignObjective ?? "", (l.requirement ?? "").replace(/,/g, " "),
    l.status, l.source ?? "", (l.notes ?? "").replace(/,/g, " "),
    format(new Date(l._creationTime), "dd MMM yyyy"),
  ]);
  const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `influexa-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function LeadManager() {
  const [filterStatus, setFilterStatus] = useState<"all" | LeadStatus>("all");
  const [selected, setSelected] = useState<Lead | null>(null);
  const [notes, setNotes] = useState("");
  const [newStatus, setNewStatus] = useState<LeadStatus>("new");

  const queryClient = useQueryClient();
  const { results, loadMore, status } = usePaginatedApi(["leads", "listLeads"], leadsApi.listLeads, 50);
  const { data: statsData } = useQuery({ queryKey: ["leads", "stats"], queryFn: leadsApi.getLeadStats });

  const updateLead = useMutation({
    mutationFn: ({ id, status: s, notes: n }: { id: string; status: LeadStatus; notes?: string }) =>
      leadsApi.updateLeadStatus(id, s, n),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leads"] }),
  });
  const deleteLead = useMutation({
    mutationFn: (id: string) => leadsApi.deleteLead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leads"] }),
  });

  const filtered = filterStatus === "all"
    ? (results ?? [])
    : (results ?? []).filter((l) => l.status === filterStatus);

  async function handleStatusChange(id: string, s: LeadStatus) {
    try {
      await updateLead.mutateAsync({ id, status: s });
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this lead?")) return;
    try {
      await deleteLead.mutateAsync(id);
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  }

  function openDetail(lead: Lead) {
    setSelected(lead);
    setNotes(lead.notes ?? "");
    setNewStatus(lead.status);
  }

  async function saveDetail() {
    if (!selected) return;
    try {
      await updateLead.mutateAsync({ id: selected._id, status: newStatus, notes });
      toast.success("Lead updated");
      setSelected(null);
    } catch {
      toast.error("Failed to save");
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Lead Management CRM</h2>
          <p className="text-muted-foreground text-sm">All website enquiries and sales pipeline</p>
        </div>
        <Button
          variant="ghost"
          className="border border-border text-muted-foreground hover:text-foreground cursor-pointer"
          onClick={() => filtered.length > 0 && exportLeadsCSV(filtered)}
          disabled={!filtered.length}
        >
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      {/* Pipeline stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {ALL_STATUSES.map((s) => {
          const meta = STATUS_META[s];
          const count = statsData?.byStatus?.[s] ?? 0;
          return (
            <button
              key={s}
              onClick={() => setFilterStatus(filterStatus === s ? "all" : s)}
              className={`flex flex-col gap-1 p-3 rounded-lg border text-left transition-all cursor-pointer ${
                filterStatus === s
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/30 shadow-sm"
              }`}
            >
              <span className="text-xl font-bold text-foreground">{count}</span>
              <Badge className={`text-[10px] border ${meta.color} w-fit`}>{meta.label}</Badge>
            </button>
          );
        })}
      </div>

      {/* Leads list */}
      <div className="space-y-2">
        {filtered.map((lead) => {
          const meta = STATUS_META[lead.status];
          return (
            <div key={lead._id} className="bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-colors shadow-sm">
              <div className="flex items-start gap-3 flex-wrap">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-foreground">{lead.companyName}</span>
                    <Badge className={`text-xs border ${meta.color}`}>{meta.label}</Badge>
                    {lead.source && lead.source !== "website" && (
                      <Badge className="text-xs bg-muted text-muted-foreground border-border">{lead.source}</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-sm text-muted-foreground">{lead.contactPerson}</span>
                    <a href={`mailto:${lead.email}`} className="flex items-center gap-1 text-xs text-primary hover:underline">
                      <Mail className="w-3 h-3" />{lead.email}
                    </a>
                    {lead.phone && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="w-3 h-3" />{lead.phone}
                      </span>
                    )}
                  </div>
                  {(lead.budget || lead.campaignObjective) && (
                    <div className="flex gap-3 mt-1">
                      {lead.budget && <span className="text-xs text-muted-foreground">Budget: {lead.budget}</span>}
                      {lead.campaignObjective && <span className="text-xs text-muted-foreground">Objective: {lead.campaignObjective}</span>}
                    </div>
                  )}
                  {lead.requirement && (
                    <p className="text-xs text-muted-foreground mt-1 truncate">{lead.requirement}</p>
                  )}
                  {lead.notes && (
                    <p className="text-xs text-primary mt-1 italic">Note: {lead.notes}</p>
                  )}
                  <div className="text-xs text-muted-foreground/70 mt-1">
                    {format(new Date(lead._creationTime), "dd MMM yyyy, hh:mm a")}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Select value={lead.status} onValueChange={(v) => handleStatusChange(lead._id, v as LeadStatus)}>
                    <SelectTrigger className="bg-muted border-border h-8 text-xs w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ALL_STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => openDetail(lead)}>
                    <Eye className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => handleDelete(lead._id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            {results?.length === 0
              ? "No leads yet. They appear when brands submit the contact form."
              : "No leads match the selected filter."}
          </div>
        )}

        {status === "CanLoadMore" && (
          <Button variant="ghost" className="w-full text-muted-foreground cursor-pointer" onClick={() => loadMore(50)}>
            Load more
          </Button>
        )}
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="bg-card border-border text-foreground max-w-lg">
          <DialogHeader>
            <DialogTitle>Lead — {selected?.companyName}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-muted-foreground">Contact:</span> <span className="text-foreground ml-1">{selected.contactPerson}</span></div>
                <div><span className="text-muted-foreground">Email:</span> <a href={`mailto:${selected.email}`} className="text-primary ml-1 hover:underline">{selected.email}</a></div>
                {selected.phone && <div><span className="text-muted-foreground">Phone:</span> <span className="text-foreground ml-1">{selected.phone}</span></div>}
                {selected.budget && <div><span className="text-muted-foreground">Budget:</span> <span className="text-foreground ml-1">{selected.budget}</span></div>}
                {selected.campaignObjective && (
                  <div className="col-span-2"><span className="text-muted-foreground">Objective:</span> <span className="text-foreground ml-1">{selected.campaignObjective}</span></div>
                )}
              </div>
              {selected.requirement && (
                <div>
                  <span className="text-muted-foreground block mb-1">Campaign Requirement:</span>
                  <p className="text-foreground bg-muted rounded-lg p-3">{selected.requirement}</p>
                </div>
              )}
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={newStatus} onValueChange={(v) => setNewStatus(v as LeadStatus)}>
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Internal Notes</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-muted border-border"
                  rows={3}
                  placeholder="Add private notes about this lead..."
                />
              </div>
              <Button onClick={saveDetail} className="w-full cursor-pointer">
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

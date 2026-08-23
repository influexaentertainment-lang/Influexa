import { useQuery } from "@tanstack/react-query";
import { campaignsApi } from "@/lib/api/campaigns.ts";
import { influencersApi } from "@/lib/api/influencers.ts";
import { leadsApi } from "@/lib/api/leads.ts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Megaphone,
  TrendingUp,
  Star,
  Inbox,
  Building2,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export default function DashboardOverview() {
  const { data: campaignStats } = useQuery({ queryKey: ["campaigns", "stats"], queryFn: campaignsApi.getStats });
  const { data: influencerStats } = useQuery({ queryKey: ["influencers", "stats"], queryFn: influencersApi.getStats });
  const { data: leadStats } = useQuery({ queryKey: ["leads", "stats"], queryFn: leadsApi.getLeadStats });

  const stats = [
    {
      label: "Total Campaigns",
      value: campaignStats?.total ?? "—",
      icon: Megaphone,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      label: "Active Campaigns",
      value: campaignStats?.active ?? "—",
      icon: TrendingUp,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Completed Campaigns",
      value: campaignStats?.completed ?? "—",
      icon: CheckCircle2,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Total Influencers",
      value: influencerStats?.total ?? "—",
      icon: Users,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
    },
    {
      label: "Active Influencers",
      value: influencerStats?.active ?? "—",
      icon: Star,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Total Leads",
      value: leadStats?.total ?? "—",
      icon: Inbox,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
    },
    {
      label: "Won Leads",
      value: leadStats?.byStatus?.won ?? 0,
      icon: Building2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "New Enquiries",
      value: leadStats?.byStatus?.new ?? 0,
      icon: BarChart3,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Dashboard Overview</h2>
        <p className="text-gray-400 text-sm">Real-time metrics for your influencer marketing platform</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="bg-gray-900 border-gray-800">
            <CardContent className="p-4">
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">Lead Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            {leadStats ? (
              <div className="space-y-2">
                {(["new", "contacted", "proposal_sent", "negotiation", "won", "lost"] as const).map((status) => {
                  const count = leadStats.byStatus[status] ?? 0;
                  const total = leadStats.total || 1;
                  const pct = Math.round((count / total) * 100);
                  const colors: Record<string, string> = {
                    new: "bg-blue-500",
                    contacted: "bg-yellow-500",
                    proposal_sent: "bg-orange-500",
                    negotiation: "bg-purple-500",
                    won: "bg-green-500",
                    lost: "bg-red-500",
                  };
                  return (
                    <div key={status} className="flex items-center gap-3">
                      <div className="w-28 text-xs text-gray-400 capitalize">{status.replace("_", " ")}</div>
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${colors[status]} rounded-full transition-all`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="w-6 text-xs text-gray-300 text-right">{count}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-gray-500 text-sm">Loading...</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-base">Campaign Status</CardTitle>
          </CardHeader>
          <CardContent>
            {campaignStats ? (
              <div className="space-y-2">
                {(["active", "planning", "completed"] as const).map((status) => {
                  const count = campaignStats[status];
                  const total = campaignStats.total || 1;
                  const pct = Math.round((count / total) * 100);
                  const colors: Record<string, string> = {
                    active: "bg-green-500",
                    planning: "bg-blue-500",
                    completed: "bg-violet-500",
                  };
                  return (
                    <div key={status} className="flex items-center gap-3">
                      <div className="w-28 text-xs text-gray-400 capitalize">{status}</div>
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${colors[status]} rounded-full transition-all`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="w-6 text-xs text-gray-300 text-right">{count}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-gray-500 text-sm">Loading...</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

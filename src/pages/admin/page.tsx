import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "@/lib/api/users.ts";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta.ts";
import DashboardOverview from "./_components/DashboardOverview.tsx";
import CampaignManager from "./_components/CampaignManager.tsx";
import CaseStudyManager from "./_components/CaseStudyManager.tsx";
import InfluencerCRM from "./_components/InfluencerCRM.tsx";
import LeadManager from "./_components/LeadManager.tsx";
import TestimonialManager from "./_components/TestimonialManager.tsx";
import ClientLogoManager from "./_components/ClientLogoManager.tsx";
import TeamManager from "./_components/TeamManager.tsx";
import SiteSettingsManager from "./_components/SiteSettingsManager.tsx";
import MediaGalleryManager from "./_components/MediaGalleryManager.tsx";
import PopupManager from "./_components/PopupManager.tsx";
import {
  LayoutDashboard, Megaphone, BookOpen, Users, Inbox,
  Star, Building2, UserCircle, Settings, LogOut, Menu, X,
  ShieldCheck, Images, Layers,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth.ts";

type Tab =
  | "overview"
  | "campaigns"
  | "case-studies"
  | "influencers"
  | "leads"
  | "testimonials"
  | "logos"
  | "media"
  | "team"
  | "settings"
  | "popups";

const NAV: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "case-studies", label: "Case Studies", icon: BookOpen },
  { id: "influencers", label: "Influencer CRM", icon: Users },
  { id: "leads", label: "Leads / Enquiries", icon: Inbox },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "logos", label: "Client Logos", icon: Building2 },
  { id: "media", label: "Media Gallery", icon: Images },
  { id: "team", label: "Team", icon: UserCircle },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "popups", label: "Popup Manager", icon: Layers },
];

function AdminShell() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { signout, user } = useAuth();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useQuery({ queryKey: ["users", "isSuperAdmin"], queryFn: usersApi.isSuperAdmin });
  const makeAdmin = useMutation({
    mutationFn: usersApi.makeCurrentUserSuperAdmin,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  if (isAdmin === undefined) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Skeleton className="h-12 w-48" />
      </div>
    );
  }

  // First-time setup: if no super admin exists, allow claiming it
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-violet-400 mx-auto" />
          <h1 className="text-2xl font-bold text-white">Admin Access Required</h1>
          <p className="text-gray-400 text-sm">
            You don't have admin access. If you are setting up this platform for the first time,
            click below to claim the Super Admin role.
          </p>
          <Button
            className="w-full bg-violet-600 hover:bg-violet-700"
            onClick={async () => {
              try { await makeAdmin.mutateAsync(); }
              catch (e) {
                const err = e as Error;
                alert(err.message ?? "Failed. A super admin may already exist.");
              }
            }}
          >
            Claim Super Admin
          </Button>
          <p className="text-xs text-gray-600">
            This button only works if no super admin has been assigned yet.
          </p>
        </div>
      </div>
    );
  }

  const activeItem = NAV.find((n) => n.id === activeTab);

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-30 w-64 bg-gray-950 border-r border-gray-800
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-white">Influexa</div>
            <div className="text-xs text-violet-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Super Admin
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer
                ${activeTab === item.id
                  ? "bg-violet-600 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-800"
                }
              `}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="text-xs text-gray-400 mb-3 truncate">{user?.profile.email ?? user?.profile.name}</div>
          <button
            onClick={() => signout()}
            className="w-full flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-14 border-b border-gray-800 flex items-center px-4 gap-4">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-400 hover:text-white cursor-pointer">
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm text-gray-300 font-medium">{activeItem?.label}</span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {activeTab === "overview" && <DashboardOverview />}
          {activeTab === "campaigns" && <CampaignManager />}
          {activeTab === "case-studies" && <CaseStudyManager />}
          {activeTab === "influencers" && <InfluencerCRM />}
          {activeTab === "leads" && <LeadManager />}
          {activeTab === "testimonials" && <TestimonialManager />}
          {activeTab === "logos" && <ClientLogoManager />}
          {activeTab === "media" && <MediaGalleryManager />}
          {activeTab === "team" && <TeamManager />}
          {activeTab === "settings" && <SiteSettingsManager />}
          {activeTab === "popups" && <PopupManager />}
        </main>
      </div>
    </div>
  );
}

export default function AdminPage() {
  usePageMeta({
    title: "Admin Dashboard | Influexa Entertainment",
    description: "Manage campaigns, influencers, leads, and site settings for Influexa Entertainment from the admin dashboard.",
    canonicalPath: "/admin",
  });

  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="space-y-4 w-64">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-4 w-3/4 mx-auto" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-sm w-full text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-violet-400 mx-auto" />
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
          <p className="text-gray-400 text-sm">Sign in with your admin account to access the dashboard.</p>
          <SignInButton className="w-full" />
        </div>
      </div>
    );
  }

  return <AdminShell />;
}

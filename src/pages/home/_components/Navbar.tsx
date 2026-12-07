import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShieldCheck, LogOut } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons.tsx";
import { useQuery } from "@tanstack/react-query";
import { usersApi } from "@/lib/api/users";
import { useAuth } from "@/hooks/use-auth";
import { SignInButton } from "@/components/ui/signin.tsx";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Creators", href: "#marketplace" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: InstagramIcon, href: "https://www.instagram.com/influexaa?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/company/influexa-entertainment/", label: "LinkedIn" },
];

// Admin button shown only when authenticated
function AdminNavButton() {
  const { signout } = useAuth();
  const { data: currentUser } = useQuery({ queryKey: ["users", "me"], queryFn: usersApi.getCurrentUser });

  return (
    <div className="flex items-center gap-2">
      {(currentUser?.isAdmin || currentUser?.role === "super_admin") && (
        <a
          href="/admin"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Admin
        </a>
      )}
      <button
        onClick={() => signout()}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
      >
        <LogOut className="w-3.5 h-3.5" />
        Sign Out
      </button>
    </div>
  );
}

// Mobile admin section
function MobileAdminSection({ onClose }: { onClose: () => void }) {
  const { signout } = useAuth();
  const { data: currentUser } = useQuery({ queryKey: ["users", "me"], queryFn: usersApi.getCurrentUser });

  return (
    <div className="flex flex-col gap-2 pt-1 border-t border-border/40 mt-1">
      {(currentUser?.isAdmin || currentUser?.role === "super_admin") && (
        <a
          href="/admin"
          onClick={onClose}
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 text-sm font-bold cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4" />
          Admin Panel
        </a>
      )}
      <button
        onClick={() => { signout(); onClose(); }}
        className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border/50 text-muted-foreground text-sm font-medium cursor-pointer text-left"
      >
        <LogOut className="w-4 h-4" />
        Sign Out
      </button>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://hercules-cdn.com/file_2DeMr9YhCj0UvdcNzvdJCnrV"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
            alt="Influexa Entertainment"
            width={120}
            height={36}
            className="h-9 w-auto object-contain"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-black text-sm tracking-tight text-foreground leading-none">
              INFLUEXA
            </span>
            <span className="text-[9px] tracking-[0.2em] text-primary/80 uppercase font-semibold">
              Entertainment
            </span>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer font-medium"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop right: social + auth + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <s.icon className="w-4 h-4" />
            </a>
          ))}

          {/* Auth area */}
          {isAuthenticated ? (
            <AdminNavButton />
          ) : (
            <SignInButton className="px-3 py-1.5 text-xs font-bold rounded-lg border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer" />
          )}

          <button
            onClick={() => scrollTo("#contact")}
            className="ml-1 px-4 py-2 text-sm font-bold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer"
          >
            Start a Campaign
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 cursor-pointer text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border/50 bg-background/95 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-4 pt-1">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              <button
                onClick={() => scrollTo("#contact")}
                className="mt-1 px-4 py-2 text-sm font-bold rounded-lg bg-primary text-primary-foreground cursor-pointer"
              >
                Start a Campaign
              </button>

              {/* Mobile auth */}
              {isAuthenticated ? (
                <MobileAdminSection onClose={() => setOpen(false)} />
              ) : (
                <div className="border-t border-border/40 pt-3">
                  <SignInButton className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-border/50 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer" />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

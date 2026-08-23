import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShieldCheck, LogOut } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons.tsx";
import { useQuery } from "@tanstack/react-query";
import { usersApi } from "@/lib/api/users.ts";
import { useAuth } from "@/hooks/use-auth.ts";
import { SignInButton } from "@/components/ui/signin.tsx";

// WhatsApp SVG icon
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Creators", href: "#marketplace" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: InstagramIcon, href: "https://www.instagram.com/influexaa?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/influexa-entertainment-609034419", label: "LinkedIn" },
  { icon: WhatsAppIcon, href: "https://wa.me/919238141488?text=Hi%20Influexa%2C%20I%27d%20like%20to%20discuss%20a%20campaign.", label: "WhatsApp" },
];

// Admin button shown only when authenticated
function AdminNavButton() {
  const { signout } = useAuth();
  const { data: currentUser } = useQuery({ queryKey: ["users", "me"], queryFn: usersApi.getCurrentUser });

  return (
    <div className="flex items-center gap-2">
      {currentUser?.isAdmin && (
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
      {currentUser?.isAdmin && (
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

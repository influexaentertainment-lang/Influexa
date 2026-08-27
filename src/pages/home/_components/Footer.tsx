import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/social-icons.tsx";

// WhatsApp SVG icon
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const socialLinks = [
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/influexaa?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    label: "Instagram",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/influexa-entertainment-609034419",
    label: "LinkedIn",
  },
  {
    icon: WhatsAppIcon,
    href: "https://wa.me/919238141488?text=Hi%20Influexa%2C%20I%27d%20like%20to%20discuss%20a%20campaign.",
    label: "WhatsApp",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://hercules-cdn.com/file_2DeMr9YhCj0UvdcNzvdJCnrV"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
                alt="Influexa Entertainment"
                width={133}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-black text-sm tracking-tight text-foreground">INFLUEXA</span>
                <span className="text-[9px] tracking-[0.2em] text-primary/80 uppercase font-semibold">Entertainment</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mb-5">
              India's premier influencer marketing agency. Bridging visionary brands with India's most resonant creators.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl border border-border/50 bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all cursor-pointer"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Navigate</div>
            <div className="flex flex-col gap-2">
              {["Services", "Work", "Creators", "Pricing", "Contact"].map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    const id = l === "Creators" ? "marketplace" : l.toLowerCase();
                    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left cursor-pointer w-fit"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Contact</div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Plot No 20, Block H-1/A, Sector-63, Noida, UP 201301</span>
              </div>
              <a
                href="mailto:info@influexaentertainment.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>info@influexaentertainment.com</span>
              </a>
              <a
                href="tel:+918052140001"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 80521 40001</span>
              </a>
              <a
                href="https://wa.me/919238141488?text=Hi%20Influexa%2C%20I%27d%20like%20to%20discuss%20a%20campaign."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-primary shrink-0" />
                <span>+91 92381 41488 (WhatsApp)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border/30 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-muted-foreground">
            © {year} Influexa Entertainment. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              Terms &amp; Conditions
            </Link>
            <p className="text-xs text-muted-foreground">
              Pan-India Influencer Marketing Agency
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

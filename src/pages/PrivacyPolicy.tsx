import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta.ts";

export default function PrivacyPolicy() {
  usePageMeta({
    title: "Privacy Policy | Influexa Entertainment",
    description: "Learn how Influexa Entertainment collects, uses, and protects your personal information when you visit our website or use our services.",
    canonicalPath: "/privacy-policy",
  });

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <img
            src="https://hercules-cdn.com/file_2DeMr9YhCj0UvdcNzvdJCnrV"
            alt="Influexa Entertainment"
            width={107}
            height={32}
            className="h-8 w-auto object-contain"
          />
          <span className="font-black text-sm tracking-tight text-foreground">INFLUEXA</span>
        </div>

        <h1 className="text-3xl font-black tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: January 1, 2025</p>

        <div className="prose prose-sm prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">1. Introduction</h2>
            <p>
              Influexa Entertainment ("we", "our", or "us") operates the website
              influexaentertainment.com. This Privacy Policy explains how we collect, use, disclose,
              and safeguard your information when you visit our website or engage with our services.
              Please read this policy carefully. If you disagree with its terms, please discontinue
              use of the site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">2. Information We Collect</h2>
            <p className="mb-3">We may collect information about you in the following ways:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Personal Data:</strong> Name, email address, phone number, and company name that you voluntarily provide when filling out our contact or inquiry forms.
              </li>
              <li>
                <strong className="text-foreground">Usage Data:</strong> Information automatically collected when you visit the site, including IP address, browser type, pages visited, and time spent.
              </li>
              <li>
                <strong className="text-foreground">Cookies:</strong> Small data files placed on your device to improve your experience and help us understand how visitors use our site.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To respond to your inquiries and provide requested services.</li>
              <li>To send you marketing and promotional communications (with your consent).</li>
              <li>To improve our website and understand how users interact with it.</li>
              <li>To comply with legal obligations.</li>
              <li>To prevent fraudulent activity and ensure platform security.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">4. Sharing Your Information</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personally identifiable information
              to outside parties without your consent, except in the following limited circumstances:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Trusted third-party service providers who assist us in operating our website and serving you, subject to confidentiality agreements.</li>
              <li>When required by law, court order, or governmental authority.</li>
              <li>To protect the rights, property, or safety of Influexa Entertainment, our clients, or others.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">5. Data Retention</h2>
            <p>
              We retain your personal data only for as long as necessary to fulfil the purposes for
              which it was collected, including satisfying legal, accounting, or reporting
              requirements. Typically, inquiry data is retained for up to 3 years.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">6. Your Rights</h2>
            <p>Under applicable Indian data protection law, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>Request deletion of your personal data.</li>
              <li>Withdraw consent for marketing communications at any time.</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, please contact us at{" "}
              <a href="mailto:info@influexaentertainment.com" className="text-primary hover:underline">
                info@influexaentertainment.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">7. Security</h2>
            <p>
              We implement administrative, technical, and physical security measures to protect your
              personal information. However, no method of transmission over the internet or
              electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">8. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We have no control over the
              content or privacy practices of those sites and accept no responsibility for them. We
              encourage you to review the privacy policies of any external sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes
              by posting the new policy on this page with an updated date. Your continued use of the
              site after any changes constitutes your acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">10. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us:</p>
            <div className="mt-3 space-y-1">
              <p><strong className="text-foreground">Influexa Entertainment</strong></p>
              <p>Plot No 20, Block H-1/A, Sector-63, Noida, UP 201301</p>
              <p>
                Email:{" "}
                <a href="mailto:info@influexaentertainment.com" className="text-primary hover:underline">
                  info@influexaentertainment.com
                </a>
              </p>
              <p>Phone: +91 80521 40001</p>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-border/30 text-xs text-muted-foreground">
          © {year} Influexa Entertainment. All rights reserved.
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta.ts";

export default function Terms() {
  usePageMeta({
    title: "Terms & Conditions | Influexa Entertainment",
    description: "Read the terms and conditions governing the use of Influexa Entertainment's website and influencer marketing services.",
    canonicalPath: "/terms",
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

        <h1 className="text-3xl font-black tracking-tight mb-2">Terms &amp; Conditions</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: January 1, 2025</p>

        <div className="prose prose-sm prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the website of Influexa Entertainment ("Company", "we", "us",
              or "our") at influexaentertainment.com, you agree to be bound by these Terms and
              Conditions. If you do not agree to these terms, please do not use our website or
              services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">2. Services</h2>
            <p>
              Influexa Entertainment provides influencer marketing services including, but not
              limited to, campaign strategy, creator identification and vetting, campaign management,
              performance reporting, and brand-creator matchmaking. The scope of services for each
              client engagement is defined in a separate Service Agreement or Statement of Work.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">3. Use of Website</h2>
            <p>You agree to use this website only for lawful purposes and in a manner that does not:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>Infringe on the rights of any third party.</li>
              <li>Transmit any unsolicited commercial communications.</li>
              <li>Attempt to gain unauthorized access to any part of the website or its related systems.</li>
              <li>Introduce viruses, trojans, worms, or other malicious software.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">4. Intellectual Property</h2>
            <p>
              All content on this website — including text, graphics, logos, images, and software —
              is the property of Influexa Entertainment and is protected by applicable Indian and
              international intellectual property laws. You may not reproduce, distribute, or create
              derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">5. Confidentiality</h2>
            <p>
              Any information shared between Influexa Entertainment and a client in connection with
              campaign planning, pricing, strategy, or creator data shall be treated as confidential
              by both parties and shall not be disclosed to third parties without prior written
              consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">6. Payment Terms</h2>
            <p>
              Payment terms for contracted services are outlined in individual Service Agreements.
              Generally, a non-refundable advance is required before campaign commencement, with the
              balance due as specified. Late payments may attract interest at 1.5% per month.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Influexa Entertainment shall not be liable
              for any indirect, incidental, special, or consequential damages arising out of or in
              connection with the use of our services or website, even if advised of the possibility
              of such damages. Our total liability shall not exceed the fees paid by you for the
              specific service giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">8. Disclaimer of Warranties</h2>
            <p>
              Our website and services are provided on an "as is" and "as available" basis. We make
              no warranties, express or implied, regarding the accuracy, completeness, or fitness
              for a particular purpose of any content or service provided.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">9. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India.
              Any disputes arising from these Terms shall be subject to the exclusive jurisdiction
              of the courts in Noida, Uttar Pradesh, India.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">10. Modifications</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be posted on
              this page with an updated date. Your continued use of the website after any such
              changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground mb-3">11. Contact</h2>
            <p>For questions about these Terms, please contact:</p>
            <div className="mt-3 space-y-1">
              <p><strong className="text-foreground">Influexa Entertainment</strong></p>
              <p>Plot No 20, Block H-1/A, Sector-63, Noida, UP 201301</p>
              <p>
                Email:{" "}
                <a href="mailto:info@influexaentertainment.com" className="text-primary hover:underline">
                  info@influexaentertainment.com
                </a>
              </p>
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

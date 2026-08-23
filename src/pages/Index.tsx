import { usePageMeta } from "@/hooks/use-page-meta.ts";
import Navbar from "./home/_components/Navbar.tsx";
import Hero from "./home/_components/Hero.tsx";
import Stats from "./home/_components/Stats.tsx";
import Gallery from "./home/_components/Gallery.tsx";
import Rankings from "./home/_components/Rankings.tsx";
import About from "./home/_components/About.tsx";
import Industries from "./home/_components/Industries.tsx";
import Services from "./home/_components/Services.tsx";
import NorthIndia from "./home/_components/NorthIndia.tsx";
import Partners from "./home/_components/Partners.tsx";
import VerifiedCreatorNetwork from "./home/_components/VerifiedCreatorNetwork.tsx";
import CreatorCorner from "./home/_components/CreatorCorner.tsx";
import Portfolio from "./home/_components/Portfolio.tsx";
import CaseStudies from "./home/_components/CaseStudies.tsx";
import Testimonials from "./home/_components/Testimonials.tsx";
import Team from "./home/_components/Team.tsx";
import Pricing from "./home/_components/Pricing.tsx";
import Contact from "./home/_components/Contact.tsx";
import Footer from "./home/_components/Footer.tsx";
import WhatsAppCTA from "./home/_components/WhatsAppCTA.tsx";
import PopupSystem from "./home/_components/PopupSystem.tsx";
import WhatsAppButton from "./home/_components/WhatsAppButton.tsx";
import LiveActivityToasts from "./home/_components/LiveActivityToasts.tsx";

export default function Index() {
  usePageMeta({
    title: "Influexa Entertainment — India's Influencer Marketing Agency",
    description: "India's top influencer marketing agency. Connect with 5,000+ vetted creators across Instagram & YouTube for campaign strategy, matchmaking & analytics.",
    canonicalPath: "/",
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Stats />
      <Gallery />
      <Rankings />
      <About />
      <Industries />
      <Services />
      <NorthIndia />
      <Partners />
      <VerifiedCreatorNetwork />
      <CreatorCorner />
      <Portfolio />
      <CaseStudies />
      <Testimonials />
      <Team />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsAppCTA />
      {/* Engagement system */}
      <PopupSystem />
      <WhatsAppButton />
      <LiveActivityToasts />
    </div>
  );
}

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PlanSafariSteps } from "@/components/sections/PlanSafariSteps";
import { WhyJourney } from "@/components/sections/WhyJourney";
import { Experiences } from "@/components/sections/Experiences";
import { Safaris } from "@/components/sections/Safaris";
import { FounderQuote } from "@/components/sections/FounderQuote";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { LeadForm } from "@/components/sections/LeadForm";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PlanSafariSteps />
        <WhyJourney />
        <Experiences />
        <Safaris />
        <FounderQuote />
        <InstagramFeed />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

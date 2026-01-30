import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SafariCard } from "@/components/common/SafariCard";
import { mockSafaris } from "@/data/mock-safaris";
import { LeadForm } from "@/components/sections/LeadForm";

export const metadata: Metadata = {
  title: "Safari Experiences | African Bush Camps",
  description:
    "Explore our collection of expertly crafted safari experiences across Botswana, Zimbabwe, and Zambia.",
};

export default function SafarisPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Our Safaris
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Extraordinary Safari Experiences
              </h1>
              <p className="text-cream/70 text-lg">
                From adventurous expeditions to ultimate luxury, discover the
                safari that speaks to your soul.
              </p>
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 bg-cream border-b border-soft-grey">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-2 rounded-full bg-primary text-cream text-sm font-medium">
                All Safaris
              </button>
              <button className="px-6 py-2 rounded-full border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-cream transition-colors">
                Expedition
              </button>
              <button className="px-6 py-2 rounded-full border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-cream transition-colors">
                Signature
              </button>
              <button className="px-6 py-2 rounded-full border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-cream transition-colors">
                Icon
              </button>
            </div>
          </div>
        </section>

        {/* Safari Grid */}
        <section className="section-padding bg-soft-grey">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockSafaris.map((safari) => (
                <SafariCard key={safari.id} safari={safari} />
              ))}
            </div>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

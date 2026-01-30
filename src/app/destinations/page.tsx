import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DestinationCard } from "@/components/common/DestinationCard";
import { mockDestinations, getAllCountries } from "@/data/mock-destinations";
import { LeadForm } from "@/components/sections/LeadForm";

export const metadata: Metadata = {
  title: "Safari Destinations | African Bush Camps",
  description:
    "Explore our safari destinations across Botswana, Zimbabwe, and Zambia. Discover pristine wilderness areas and incredible wildlife.",
};

export default function DestinationsPage() {
  const countries = getAllCountries();

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Where We Operate
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Our Destinations
              </h1>
              <p className="text-cream/70 text-lg">
                Explore the pristine wilderness areas of Southern Africa, from
                the waterways of the Okavango Delta to the thundering Victoria
                Falls.
              </p>
            </div>
          </div>
        </section>

        {/* Destinations by Country */}
        {countries.map((country) => (
          <section key={country.slug} className="section-padding bg-cream">
            <div className="container-custom">
              <h2 className="font-serif text-primary text-3xl md:text-4xl mb-8">
                {country.name}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {country.destinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                  />
                ))}
              </div>
            </div>
          </section>
        ))}

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

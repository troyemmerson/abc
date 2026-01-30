import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { getDestinationBySlug, mockDestinations } from "@/data/mock-destinations";
import { LeadForm } from "@/components/sections/LeadForm";
import { ArrowLeft, MapPin, Calendar, Check } from "lucide-react";

interface PageProps {
  params: Promise<{ country: string; location: string }>;
}

export async function generateStaticParams() {
  return mockDestinations.map((dest) => ({
    country: dest.countrySlug,
    location: dest.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { location } = await params;
  const destination = getDestinationBySlug(location);

  if (!destination) {
    return {
      title: "Destination Not Found | African Bush Camps",
    };
  }

  return {
    title: `${destination.name}, ${destination.country} | African Bush Camps`,
    description: destination.shortDescription,
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { country, location } = await params;
  const destination = getDestinationBySlug(location);

  if (!destination || destination.countrySlug !== country) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary opacity-50" />
          <div className="container-custom relative z-10">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-cream/70 hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Destinations</span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span className="text-cream">{destination.country}</span>
                </div>
                <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                  {destination.name}
                </h1>
                <p className="text-cream/70 text-lg mb-8">
                  {destination.shortDescription}
                </p>

                <div className="flex items-center gap-2 text-cream mb-8">
                  <Calendar className="w-5 h-5 text-accent" />
                  <span>Best time to visit: {destination.bestTimeToVisit}</span>
                </div>

                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
                >
                  Plan a Safari Here
                </Button>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-primary-light" />
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="font-serif text-primary text-3xl mb-6">
                  About {destination.name}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-12">
                  {destination.description}
                </p>

                <h2 className="font-serif text-primary text-3xl mb-6">
                  Highlights
                </h2>
                <div className="grid md:grid-cols-2 gap-4 mb-12">
                  {destination.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-soft-grey rounded-lg"
                    >
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-primary">{highlight}</span>
                    </div>
                  ))}
                </div>

                <h2 className="font-serif text-primary text-3xl mb-6">
                  Wildlife
                </h2>
                <div className="flex flex-wrap gap-3">
                  {destination.wildlife.map((animal) => (
                    <span
                      key={animal}
                      className="px-4 py-2 bg-primary text-cream rounded-full text-sm"
                    >
                      {animal}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-32 bg-white rounded-xl shadow-lg p-6">
                  <h3 className="font-serif text-primary text-xl mb-6">
                    Quick Facts
                  </h3>
                  <div className="space-y-4 mb-6">
                    <div className="p-3 bg-soft-grey rounded-lg">
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-primary font-medium">
                        {destination.country}
                      </p>
                    </div>
                    <div className="p-3 bg-soft-grey rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Best Time to Visit
                      </p>
                      <p className="text-primary font-medium">
                        {destination.bestTimeToVisit}
                      </p>
                    </div>
                    <div className="p-3 bg-soft-grey rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Key Wildlife
                      </p>
                      <p className="text-primary font-medium">
                        {destination.wildlife.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full">
                    Enquire About Safaris
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

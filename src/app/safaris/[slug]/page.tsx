import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { getSafariBySlug, mockSafaris } from "@/data/mock-safaris";
import { LeadForm } from "@/components/sections/LeadForm";
import {
  MapPin,
  Moon,
  Check,
  X,
  ArrowLeft,
  Calendar,
  Users,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return mockSafaris.map((safari) => ({
    slug: safari.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);

  if (!safari) {
    return {
      title: "Safari Not Found | African Bush Camps",
    };
  }

  return {
    title: `${safari.title} | African Bush Camps`,
    description: safari.shortDescription,
  };
}

export default async function SafariDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);

  if (!safari) {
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
            {/* Back Link */}
            <Link
              href="/safaris"
              className="inline-flex items-center gap-2 text-cream/70 hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Safaris</span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1 bg-accent rounded-full text-primary text-sm font-medium mb-4 capitalize">
                  {safari.category}
                </span>
                <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                  {safari.title}
                </h1>
                <p className="text-cream/70 text-lg mb-8">
                  {safari.shortDescription}
                </p>

                {/* Quick Info */}
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-cream">
                    <Moon className="w-5 h-5 text-accent" />
                    <span>{safari.nights} Nights</span>
                  </div>
                  <div className="flex items-center gap-2 text-cream">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>{safari.destinations.join(", ")}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="text-cream/60 text-sm">From</span>
                    <p className="text-cream text-3xl font-serif font-bold">
                      ${safari.priceFrom.toLocaleString()}
                      <span className="text-lg font-normal text-cream/60">
                        {" "}
                        per person
                      </span>
                    </p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>

              {/* Image Placeholder */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-primary-light" />
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Description */}
                <div>
                  <h2 className="font-serif text-primary text-3xl mb-6">
                    About This Safari
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {safari.description}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <h2 className="font-serif text-primary text-3xl mb-6">
                    Highlights
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {safari.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-soft-grey rounded-lg"
                      >
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-primary">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Included / Excluded */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-serif text-primary text-xl mb-4">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3">
                      {safari.included.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-serif text-primary text-xl mb-4">
                      Not Included
                    </h3>
                    <ul className="space-y-3">
                      {safari.excluded.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-32 bg-white rounded-xl shadow-lg p-6">
                  <h3 className="font-serif text-primary text-xl mb-6">
                    Quick Enquiry
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3 p-3 bg-soft-grey rounded-lg">
                      <Calendar className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="text-primary font-medium">
                          {safari.nights} Nights
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-soft-grey rounded-lg">
                      <Users className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">Group Size</p>
                        <p className="text-primary font-medium">2-12 Guests</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-soft-grey rounded-lg">
                      <MapPin className="w-5 h-5 text-accent" />
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Destinations
                        </p>
                        <p className="text-primary font-medium">
                          {safari.destinations.length} Locations
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-soft-grey pt-6 mb-6">
                    <p className="text-muted-foreground text-sm mb-2">
                      Starting from
                    </p>
                    <p className="text-primary text-3xl font-serif font-bold mb-1">
                      ${safari.priceFrom.toLocaleString()}
                    </p>
                    <p className="text-muted-foreground text-sm">per person</p>
                  </div>

                  <Button className="w-full bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full">
                    Request Quote
                  </Button>

                  <p className="text-center text-muted-foreground text-xs mt-4">
                    No obligation · Personalized itinerary
                  </p>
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

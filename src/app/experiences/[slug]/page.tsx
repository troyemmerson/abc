import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { getExperienceBySlug, mockExperiences } from "@/data/mock-experiences";
import { LeadForm } from "@/components/sections/LeadForm";
import { ArrowLeft, Clock, MapPin, Check } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return mockExperiences.map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    return {
      title: "Experience Not Found | African Bush Camps",
    };
  }

  return {
    title: `${experience.title} | African Bush Camps`,
    description: experience.shortDescription,
  };
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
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
              href="/experiences"
              className="inline-flex items-center gap-2 text-cream/70 hover:text-accent transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Experiences</span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1 bg-accent rounded-full text-primary text-sm font-medium mb-4">
                  {experience.category}
                </span>
                <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                  {experience.title}
                </h1>
                <p className="text-cream/70 text-lg mb-8">
                  {experience.shortDescription}
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-cream">
                    <Clock className="w-5 h-5 text-accent" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cream">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>{experience.destinations.join(", ")}</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
                >
                  Include in My Safari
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
            <div className="max-w-3xl">
              <h2 className="font-serif text-primary text-3xl mb-6">
                About This Experience
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-12">
                {experience.description}
              </p>

              <h2 className="font-serif text-primary text-3xl mb-6">
                Highlights
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {experience.highlights.map((highlight, index) => (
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
                Available At
              </h2>
              <div className="flex flex-wrap gap-3">
                {experience.destinations.map((dest) => (
                  <span
                    key={dest}
                    className="px-4 py-2 bg-primary text-cream rounded-full text-sm"
                  >
                    {dest}
                  </span>
                ))}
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

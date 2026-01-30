import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ExperienceCard } from "@/components/common/ExperienceCard";
import { mockExperiences } from "@/data/mock-experiences";
import { LeadForm } from "@/components/sections/LeadForm";

export const metadata: Metadata = {
  title: "Safari Experiences & Activities | African Bush Camps",
  description:
    "Discover unique safari activities from game drives to walking safaris, cultural experiences, and more.",
};

const categories = [
  "All",
  "Wildlife",
  "Adventure",
  "Water",
  "Cultural",
  "Photography",
  "Dining",
];

export default function ExperiencesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Safari Activities
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Unforgettable Experiences
              </h1>
              <p className="text-cream/70 text-lg">
                From classic game drives to unique cultural encounters, discover
                the activities that make an African safari truly special.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="py-8 bg-cream border-b border-soft-grey">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-primary text-cream"
                      : "border border-primary text-primary hover:bg-primary hover:text-cream"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Experiences Grid */}
        <section className="section-padding bg-soft-grey">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockExperiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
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

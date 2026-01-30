import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/sections/LeadForm";
import { Award, Users, MapPin, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | African Bush Camps",
  description:
    "Learn about African Bush Camps - our story, our team, and our commitment to extraordinary safari experiences.",
};

const milestones = [
  { year: "2006", event: "African Bush Camps founded by Beks Ndlovu" },
  { year: "2010", event: "Expanded operations to Zimbabwe" },
  { year: "2015", event: "Launched Zambian operations" },
  { year: "2018", event: "Established African Bush Camps Foundation" },
  { year: "2020", event: "Reached 10 camps across 3 countries" },
  { year: "2024", event: "Celebrating sustainable safari excellence" },
];

const stats = [
  { icon: Calendar, value: "20+", label: "Years of Experience" },
  { icon: MapPin, value: "12", label: "Safari Camps" },
  { icon: Users, value: "700+", label: "Team Members" },
  { icon: Award, value: "50+", label: "Industry Awards" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Our Story
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                About African Bush Camps
              </h1>
              <p className="text-cream/70 text-lg">
                From humble beginnings to becoming one of Africa's most
                respected safari operators, our journey has always been guided
                by a passion for wilderness and wildlife.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-accent">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="font-serif text-primary text-4xl font-bold mb-1">
                    {stat.value}
                  </p>
                  <p className="text-primary/70 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-primary text-3xl md:text-4xl mb-6">
                  Our Journey
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    African Bush Camps was founded in 2006 by Beks Ndlovu with a
                    simple vision: to create authentic safari experiences that
                    connect guests with Africa's wilderness while supporting
                    conservation and local communities.
                  </p>
                  <p>
                    What began with a single camp in the Okavango Delta has grown
                    into a collection of twelve camps across Botswana, Zimbabwe,
                    and Zambia. Yet our core values remain unchanged.
                  </p>
                  <p>
                    Today, we employ over 700 people from local communities, protect
                    over one million acres of wilderness, and continue to set the
                    standard for sustainable safari tourism in Southern Africa.
                  </p>
                </div>
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light" />
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="section-padding bg-soft-grey">
          <div className="container-custom">
            <h2 className="font-serif text-primary text-3xl md:text-4xl mb-12 text-center">
              Our Milestones
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent/30" />

                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex gap-8 pb-8 last:pb-0">
                    <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-primary font-bold flex-shrink-0 relative z-10">
                      {milestone.year}
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg flex-1 mt-2">
                      <p className="text-primary">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team CTA */}
        <section className="section-padding bg-primary">
          <div className="container-custom text-center">
            <h2 className="font-serif text-cream text-3xl md:text-4xl mb-4">
              Meet Our Team
            </h2>
            <p className="text-cream/70 max-w-2xl mx-auto mb-8">
              Our success is built on the passion and expertise of our incredible
              team across three countries.
            </p>
            <Button
              asChild
              className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
            >
              <Link href="/about/team">Meet the Team</Link>
            </Button>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

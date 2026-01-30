import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/sections/LeadForm";
import { ArrowRight, Heart, Leaf, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "The Collective | African Bush Camps",
  description:
    "Discover the African Bush Camps collection - our camps, our values, and our commitment to conservation and community.",
};

const values = [
  {
    icon: Heart,
    title: "Authentic Experiences",
    description:
      "Our camps are situated in prime wildlife areas, offering genuine encounters with nature in exclusive settings.",
  },
  {
    icon: Leaf,
    title: "Conservation First",
    description:
      "We protect over 1 million acres of wilderness through our conservation partnerships and sustainable practices.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description:
      "We employ over 700 people from local communities and support education, healthcare, and enterprise initiatives.",
  },
];

const camps = [
  { name: "Khwai Bush Camp", location: "Botswana", style: "Classic" },
  { name: "Linyanti Bush Camp", location: "Botswana", style: "Classic" },
  { name: "Thorntree River Lodge", location: "Zambia", style: "Luxury" },
  { name: "Somalisa Camp", location: "Zimbabwe", style: "Classic" },
  { name: "Bumi Hills Safari Lodge", location: "Zimbabwe", style: "Luxury" },
  { name: "Nyamatusi Camp", location: "Zimbabwe", style: "Premium" },
];

export default function TheCollectivePage() {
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
                The African Bush Camps Collective
              </h1>
              <p className="text-cream/70 text-lg">
                A collection of authentic safari camps united by a passion for
                wilderness, wildlife, and the communities we serve.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="font-serif text-primary text-3xl md:text-4xl mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything we do is guided by our commitment to authentic
                experiences, conservation, and community.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-8 shadow-lg text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-primary text-xl mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Camps Section */}
        <section className="section-padding bg-soft-grey">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="font-serif text-primary text-3xl md:text-4xl mb-4">
                Our Camps
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Each camp in our collection offers a unique window into Africa's
                wilderness.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {camps.map((camp) => (
                <div
                  key={camp.name}
                  className="bg-white rounded-xl overflow-hidden shadow-lg group"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary to-primary-light relative">
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-primary">
                        {camp.style}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-primary text-xl mb-2 group-hover:text-accent transition-colors">
                      {camp.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {camp.location}
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-2 text-accent font-medium text-sm"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability CTA */}
        <section className="section-padding bg-primary">
          <div className="container-custom text-center">
            <h2 className="font-serif text-cream text-3xl md:text-4xl mb-4">
              Our Commitment to Conservation
            </h2>
            <p className="text-cream/70 max-w-2xl mx-auto mb-8">
              Learn how we're working to protect Africa's wilderness and support
              local communities for generations to come.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
              >
                <Link href="/the-collective/sustainability">
                  Sustainability Initiatives
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-cream text-cream hover:bg-cream hover:text-primary rounded-full"
              >
                <Link href="/the-collective/community">Community Impact</Link>
              </Button>
            </div>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

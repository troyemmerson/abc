import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/sections/LeadForm";
import { Calendar, Tag, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Special Offers & Deals | African Bush Camps",
  description:
    "Discover our current special offers, last-minute deals, and seasonal promotions for safari experiences.",
};

const specials = [
  {
    id: "1",
    title: "Emerald Season Special",
    description:
      "Experience Africa's green season at exceptional value. Lush landscapes, newborn animals, and dramatic skies await.",
    discount: "Save 25%",
    validUntil: "March 31, 2025",
    destinations: ["Botswana", "Zimbabwe"],
    featured: true,
  },
  {
    id: "2",
    title: "Stay 4, Pay 3",
    description:
      "Book four nights at any of our camps and receive the fourth night complimentary.",
    discount: "1 Free Night",
    validUntil: "December 31, 2025",
    destinations: ["All Destinations"],
    featured: false,
  },
  {
    id: "3",
    title: "Honeymoon Special",
    description:
      "Celebrate your love with romantic extras including private dinners, spa credits, and champagne.",
    discount: "Complimentary Extras",
    validUntil: "Year-round",
    destinations: ["Botswana", "Zambia"],
    featured: false,
  },
  {
    id: "4",
    title: "Family Safari Deal",
    description:
      "Children under 12 stay free when sharing with parents. Includes junior ranger activities.",
    discount: "Kids Stay Free",
    validUntil: "December 31, 2025",
    destinations: ["Zimbabwe", "Botswana"],
    featured: false,
  },
  {
    id: "5",
    title: "Last Minute Availability",
    description:
      "Take advantage of last-minute availability with significant savings on selected camps.",
    discount: "Up to 40% Off",
    validUntil: "Subject to Availability",
    destinations: ["All Destinations"],
    featured: true,
  },
];

export default function SpecialsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container-custom">
            <div className="max-w-3xl">
              <p className="text-accent uppercase tracking-widest text-sm mb-4">
                Special Offers
              </p>
              <h1 className="font-serif text-cream text-4xl md:text-5xl lg:text-6xl mb-6">
                Safari Specials & Deals
              </h1>
              <p className="text-cream/70 text-lg">
                Take advantage of our current promotions and special offers for
                unforgettable safari experiences at exceptional value.
              </p>
            </div>
          </div>
        </section>

        {/* Specials Grid */}
        <section className="section-padding bg-soft-grey">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8">
              {specials.map((special) => (
                <div
                  key={special.id}
                  className={`bg-white rounded-xl overflow-hidden shadow-lg ${
                    special.featured ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`grid ${
                      special.featured ? "md:grid-cols-2" : ""
                    }`}
                  >
                    {/* Image Placeholder */}
                    <div
                      className={`${
                        special.featured ? "aspect-auto min-h-[300px]" : "aspect-video"
                      } bg-gradient-to-br from-primary to-primary-light relative`}
                    >
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-2 bg-accent text-primary font-bold rounded-full">
                          {special.discount}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <h3 className="font-serif text-primary text-2xl mb-4">
                        {special.title}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {special.description}
                      </p>

                      <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Valid until {special.validUntil}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Tag className="w-4 h-4" />
                          <span>{special.destinations.join(", ")}</span>
                        </div>
                      </div>

                      <Button className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full">
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Terms Notice */}
        <section className="py-8 bg-cream">
          <div className="container-custom">
            <p className="text-sm text-muted-foreground text-center">
              All offers are subject to availability and terms and conditions.
              Contact us for full details and to book.
            </p>
          </div>
        </section>

        <LeadForm />
      </main>
      <Footer />
    </>
  );
}

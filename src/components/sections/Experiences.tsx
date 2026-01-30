"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const experienceCategories = [
  {
    id: "expedition",
    title: "Expedition",
    subtitle: "Adventure Awaits",
    description:
      "For the intrepid explorer seeking raw, authentic wilderness experiences. Mobile camps, walking safaris, and off-the-beaten-path adventures.",
    bgColor: "bg-gradient-to-br from-primary to-primary-light",
    href: "/safaris?category=expedition",
  },
  {
    id: "signature",
    title: "Signature",
    subtitle: "Classic Safari Excellence",
    description:
      "Our most beloved safari experiences, combining comfort with authentic wildlife encounters. Perfect for first-time and returning guests alike.",
    bgColor: "bg-gradient-to-br from-brown to-primary",
    href: "/safaris?category=signature",
  },
  {
    id: "icon",
    title: "Icon",
    subtitle: "Ultimate Luxury",
    description:
      "The pinnacle of safari luxury. Exclusive camps, private guides, helicopter transfers, and unparalleled service in Africa's most pristine locations.",
    bgColor: "bg-gradient-to-br from-accent-orange to-accent",
    href: "/safaris?category=icon",
  },
];

export function Experiences() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-primary mb-4">
            Choose Your Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From adventurous expeditions to ultimate luxury, find the safari
            style that speaks to you.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {experienceCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Link href={category.href} className="group block h-full">
                <div className="relative h-full min-h-[500px] rounded-xl overflow-hidden shadow-lg">
                  {/* Background */}
                  <div
                    className={`absolute inset-0 ${category.bgColor} transition-all duration-500 group-hover:scale-105`}
                  >
                    {/* Pattern overlay */}
                    <div className="absolute inset-0 opacity-20">
                      <svg
                        className="w-full h-full"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <pattern
                            id={`pattern-${category.id}`}
                            x="0"
                            y="0"
                            width="20"
                            height="20"
                            patternUnits="userSpaceOnUse"
                          >
                            <circle cx="2" cy="2" r="1" fill="currentColor" />
                          </pattern>
                        </defs>
                        <rect
                          fill={`url(#pattern-${category.id})`}
                          width="100"
                          height="100"
                        />
                      </svg>
                    </div>
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <span className="text-accent text-sm uppercase tracking-widest mb-2">
                      {category.subtitle}
                    </span>
                    <h3 className="font-serif text-cream text-3xl md:text-4xl mb-4">
                      {category.title}
                    </h3>
                    <p className="text-cream/80 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="flex items-center gap-2 text-accent font-medium group-hover:gap-4 transition-all">
                      <span>Discover More</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Hover overlay effect */}
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-primary text-primary hover:bg-primary hover:text-cream"
          >
            <Link href="/experiences">View All Experiences</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

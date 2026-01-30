"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const reasons = [
  {
    id: 1,
    title: "Authentic Experiences",
    description:
      "Our camps are located in prime wildlife areas, offering genuine encounters with nature away from the crowds.",
    bgColor: "bg-primary",
    href: "/the-collective",
  },
  {
    id: 2,
    title: "Conservation at Heart",
    description:
      "Every journey supports vital conservation efforts and local communities throughout Southern Africa.",
    bgColor: "bg-primary-light",
    href: "/the-collective/sustainability",
  },
  {
    id: 3,
    title: "Expert Guides",
    description:
      "Our award-winning guides bring the African bush to life with their knowledge and passion for wildlife.",
    bgColor: "bg-brown",
    href: "/about/team",
  },
];

export function WhyJourney() {
  return (
    <section className="section-padding bg-soft-grey">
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
            Why Journey With Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            African Bush Camps offers more than just a safari – we offer
            transformative experiences that connect you with the heart of
            Africa.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Link href={reason.href} className="group block h-full">
                <div className="relative h-full min-h-[400px] rounded-lg overflow-hidden">
                  {/* Background Placeholder */}
                  <div
                    className={`absolute inset-0 ${reason.bgColor} transition-transform duration-500 group-hover:scale-105`}
                  >
                    {/* Decorative gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                    <h3 className="font-serif text-cream text-2xl mb-3 group-hover:text-accent transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-cream/80 mb-4 leading-relaxed">
                      {reason.description}
                    </p>
                    <div className="flex items-center gap-2 text-accent font-medium">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

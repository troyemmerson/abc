"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Calendar, Plane, HelpCircle } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Tell Us Your Dreams",
    description:
      "Share your safari wishlist with our expert travel designers. We'll craft a personalized itinerary based on your interests, budget, and travel dates.",
    icon: MessageCircle,
  },
  {
    number: 2,
    title: "Review Your Safari",
    description:
      "Receive a detailed proposal with accommodation options, activities, and pricing. Refine until it's perfect for you.",
    icon: Calendar,
  },
  {
    number: 3,
    title: "Experience Africa",
    description:
      "We handle all the logistics while you focus on creating unforgettable memories in the African wilderness.",
    icon: Plane,
  },
];

export function PlanSafariSteps() {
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
            Plan Your Safari in 3 Simple Steps
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our expert travel designers will create your perfect African
            adventure from start to finish.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-accent/30" />
              )}

              {/* Step Number Circle */}
              <div className="relative inline-flex mb-6">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-accent" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-lg">
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-serif text-primary text-xl mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* FAQ Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium"
          >
            <HelpCircle className="w-5 h-5" />
            <span>Have questions? View our FAQ</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function FounderQuote() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-gradient-to-br from-primary to-primary-light">
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-accent/30 rounded-lg" />
              {/* Content placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-accent/20 mx-auto mb-4 flex items-center justify-center">
                    <span className="font-serif text-cream text-4xl">BM</span>
                  </div>
                  <span className="text-cream/60 text-sm">Founder Portrait</span>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-lg -z-10" />
          </motion.div>

          {/* Quote Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Quote Icon */}
            <Quote className="w-16 h-16 text-accent mb-6" />

            {/* Quote Text */}
            <blockquote className="text-primary text-2xl md:text-3xl lg:text-4xl font-serif leading-relaxed mb-8">
              "We believe that meaningful connections with nature and local
              communities transform lives. Every safari with African Bush Camps
              is a journey of discovery, conservation, and lasting impact."
            </blockquote>

            {/* Attribution */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-0.5 bg-accent" />
              <div>
                <p className="font-serif text-primary font-semibold text-lg">
                  Beks Ndlovu
                </p>
                <p className="text-muted-foreground">
                  Founder & CEO, African Bush Camps
                </p>
              </div>
            </div>

            {/* Company Values */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-soft-grey">
              <div>
                <p className="font-serif text-primary text-3xl font-bold">20+</p>
                <p className="text-muted-foreground text-sm">
                  Years of Experience
                </p>
              </div>
              <div>
                <p className="font-serif text-primary text-3xl font-bold">12</p>
                <p className="text-muted-foreground text-sm">Safari Camps</p>
              </div>
              <div>
                <p className="font-serif text-primary text-3xl font-bold">3</p>
                <p className="text-muted-foreground text-sm">Countries</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

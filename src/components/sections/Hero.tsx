"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AwardBadge } from "@/components/common/AwardBadge";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary">
        {/* Decorative overlay pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-accent uppercase tracking-[0.3em] text-sm md:text-base mb-6"
          >
            Extraordinary Safari Experiences
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="font-serif text-cream text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Delight in the Vibrancy of{" "}
            <span className="text-accent">Emerald Season</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Experience Africa&apos;s secret season when the landscape transforms
            into a lush paradise. Witness incredible bird migrations and newborn
            wildlife.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full px-10 py-6 text-lg tracking-wide transition-all duration-300 hover:scale-105"
            >
              PLAN YOUR SAFARI
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-cream/60 text-xs uppercase tracking-widest">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center pt-2"
            >
              <div className="w-1.5 h-3 bg-accent rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Award Badges - Bottom Right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-10 right-10 hidden lg:flex flex-col gap-3"
      >
        <AwardBadge
          name="World Travel Awards"
          year={2024}
          category="Africa's Leading Safari Company"
        />
        <AwardBadge
          name="Condé Nast Traveller"
          year={2024}
          category="Gold List"
        />
      </motion.div>
    </section>
  );
}

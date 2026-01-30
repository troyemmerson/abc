"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SafariCard } from "@/components/common/SafariCard";
import { getFeaturedSafaris } from "@/data/mock-safaris";

export function Safaris() {
  const featuredSafaris = getFeaturedSafaris();

  return (
    <section className="section-padding bg-primary">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <h2 className="font-serif text-cream mb-4">Featured Safaris</h2>
            <p className="text-cream/70 max-w-xl">
              Explore our handpicked selection of safari experiences designed to
              showcase the very best of African wilderness.
            </p>
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="hidden md:flex items-center gap-4 mt-6 md:mt-0">
            <button
              className="w-12 h-12 rounded-full border-2 border-cream/30 flex items-center justify-center text-cream hover:border-accent hover:text-accent transition-colors carousel-prev"
              aria-label="Previous safari"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              className="w-12 h-12 rounded-full border-2 border-cream/30 flex items-center justify-center text-cream hover:border-accent hover:text-accent transition-colors carousel-next"
              aria-label="Next safari"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Safari Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {featuredSafaris.map((safari) => (
                <CarouselItem
                  key={safari.id}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <SafariCard safari={safari} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden" />
            <CarouselNext className="hidden" />
          </Carousel>
        </motion.div>

        {/* Mobile Navigation */}
        <div className="flex justify-center gap-4 mt-8 md:hidden">
          <button
            className="w-12 h-12 rounded-full border-2 border-cream/30 flex items-center justify-center text-cream hover:border-accent hover:text-accent transition-colors"
            aria-label="Previous safari"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            className="w-12 h-12 rounded-full border-2 border-cream/30 flex items-center justify-center text-cream hover:border-accent hover:text-accent transition-colors"
            aria-label="Next safari"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full"
          >
            <Link href="/safaris">EXPLORE ALL SAFARIS</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Moon, ArrowRight } from "lucide-react";
import { Safari } from "@/types";
import { cn } from "@/lib/utils";

interface SafariCardProps {
  safari: Safari;
  className?: string;
}

export function SafariCard({ safari, className }: SafariCardProps) {
  const categoryColors = {
    expedition: "bg-primary-light",
    signature: "bg-accent",
    icon: "bg-accent-orange",
  };

  return (
    <Link href={`/safaris/${safari.slug}`} className={cn("group block", className)}>
      <div className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 h-full flex flex-col">
        {/* Image Placeholder */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div
            className={cn(
              "absolute inset-0 transition-transform duration-500 group-hover:scale-110",
              categoryColors[safari.category]
            )}
          >
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-20">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.5'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
            </div>
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary capitalize">
              {safari.category}
            </span>
          </div>

          {/* Featured Badge */}
          {safari.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-accent rounded-full text-xs font-medium text-primary">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Destinations */}
          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
            <MapPin className="w-4 h-4" />
            <span>{safari.destinations.slice(0, 2).join(" · ")}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-primary text-xl mb-2 group-hover:text-accent transition-colors">
            {safari.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
            {safari.shortDescription}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-soft-grey">
            {/* Nights & Price */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-sm">
                <Moon className="w-4 h-4 text-muted-foreground" />
                <span className="text-primary font-medium">
                  {safari.nights} nights
                </span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">from </span>
                <span className="text-primary font-semibold">
                  ${safari.priceFrom.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Arrow */}
            <ArrowRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

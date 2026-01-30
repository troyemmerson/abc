"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Experience } from "@/types";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  className?: string;
}

const categoryColors: Record<string, string> = {
  Wildlife: "bg-primary",
  Adventure: "bg-accent-orange",
  Water: "bg-primary-light",
  Cultural: "bg-brown",
  Photography: "bg-accent",
  Dining: "bg-primary",
};

export function ExperienceCard({ experience, className }: ExperienceCardProps) {
  return (
    <Link
      href={`/experiences/${experience.slug}`}
      className={cn("group block", className)}
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 h-full flex flex-col">
        {/* Image Placeholder */}
        <div className="relative aspect-[3/2] overflow-hidden">
          <div
            className={cn(
              "absolute inset-0 transition-transform duration-500 group-hover:scale-110",
              categoryColors[experience.category] || "bg-primary"
            )}
          >
            {/* Pattern */}
            <div className="absolute inset-0 opacity-20">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <pattern
                    id={`exp-pattern-${experience.id}`}
                    x="0"
                    y="0"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" fill="white" fillOpacity="0.5" />
                  </pattern>
                </defs>
                <rect
                  fill={`url(#exp-pattern-${experience.id})`}
                  width="100"
                  height="100"
                />
              </svg>
            </div>
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary">
              {experience.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="font-serif text-primary text-xl mb-2 group-hover:text-accent transition-colors">
            {experience.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
            {experience.shortDescription}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-soft-grey">
            {/* Duration */}
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{experience.duration}</span>
            </div>

            {/* Arrow */}
            <div className="flex items-center gap-2 text-accent font-medium text-sm">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

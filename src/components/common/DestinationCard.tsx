"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Destination } from "@/types";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  destination: Destination;
  className?: string;
  variant?: "default" | "featured";
}

const countryColors: Record<string, string> = {
  Botswana: "bg-gradient-to-br from-primary to-primary-light",
  Zimbabwe: "bg-gradient-to-br from-brown to-primary",
  Zambia: "bg-gradient-to-br from-accent-orange to-accent",
};

export function DestinationCard({
  destination,
  className,
  variant = "default",
}: DestinationCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/destinations/${destination.countrySlug}/${destination.slug}`}
      className={cn("group block", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          "rounded-xl shadow-lg group-hover:shadow-xl group-hover:-translate-y-1",
          isFeatured ? "aspect-[16/9]" : "aspect-[4/3]"
        )}
      >
        {/* Background */}
        <div
          className={cn(
            "absolute inset-0 transition-transform duration-500 group-hover:scale-110",
            countryColors[destination.country] || "bg-primary"
          )}
        >
          {/* Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.5'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0 5.5 4.5 10 10 10s10-4.5 10-10-4.5-10-10-10-10 4.5-10 10z'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* Country Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-primary flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {destination.country}
          </span>
        </div>

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3
            className={cn(
              "font-serif text-cream mb-2 group-hover:text-accent transition-colors",
              isFeatured ? "text-3xl" : "text-xl"
            )}
          >
            {destination.name}
          </h3>

          <p
            className={cn(
              "text-cream/80 mb-4 line-clamp-2",
              isFeatured ? "text-base" : "text-sm"
            )}
          >
            {destination.shortDescription}
          </p>

          {/* Wildlife tags */}
          {isFeatured && (
            <div className="flex flex-wrap gap-2 mb-4">
              {destination.wildlife.slice(0, 4).map((animal) => (
                <span
                  key={animal}
                  className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-cream"
                >
                  {animal}
                </span>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="flex items-center gap-2 text-accent font-medium">
            <span>Explore</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </div>
        </div>
      </div>
    </Link>
  );
}

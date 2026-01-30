"use client";

import { Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface AwardBadgeProps {
  name: string;
  year: number;
  category?: string;
  className?: string;
}

export function AwardBadge({ name, year, category, className }: AwardBadgeProps) {
  return (
    <div
      className={cn(
        "bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center gap-3",
        "border border-white/20 hover:bg-white/20 transition-colors",
        className
      )}
    >
      {/* Award Icon */}
      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
        <Award className="w-5 h-5 text-accent" />
      </div>

      {/* Text Content */}
      <div className="min-w-0">
        <p className="text-cream text-sm font-medium truncate">{name}</p>
        <div className="flex items-center gap-2 text-xs text-cream/70">
          <span>{year}</span>
          {category && (
            <>
              <span>·</span>
              <span className="truncate">{category}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

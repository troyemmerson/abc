"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { navigationItems } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";

export function Navigation() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <nav className="flex items-center gap-1">
      {navigationItems.map((item) => (
        <div
          key={item.id}
          className="relative"
          onMouseEnter={() => setActiveMenu(item.id)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <Link
            href={item.href}
            className={cn(
              "flex items-center gap-1 px-4 py-2 text-cream hover:text-accent transition-colors font-medium text-sm tracking-wide",
              activeMenu === item.id && "text-accent"
            )}
          >
            {item.label}
            {item.children && item.children.length > 0 && (
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  activeMenu === item.id && "rotate-180"
                )}
              />
            )}
          </Link>

          {/* Mega Menu Dropdown */}
          {item.children && item.children.length > 0 && (
            <MegaMenu
              isOpen={activeMenu === item.id}
              item={item}
              onClose={() => setActiveMenu(null)}
            />
          )}
        </div>
      ))}
    </nav>
  );
}

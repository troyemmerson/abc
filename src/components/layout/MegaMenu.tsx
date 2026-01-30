"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationItem } from "@/types";

interface MegaMenuProps {
  isOpen: boolean;
  item: NavigationItem;
  onClose: () => void;
}

export function MegaMenu({ isOpen, item, onClose }: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
        >
          <div className="bg-white rounded-lg shadow-xl border border-soft-grey min-w-[320px] overflow-hidden">
            {/* Menu Header */}
            <div className="bg-cream px-6 py-4 border-b border-soft-grey">
              <h3 className="font-serif text-primary text-lg font-semibold">
                {item.label}
              </h3>
              {item.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {item.description}
                </p>
              )}
            </div>

            {/* Menu Links */}
            <div className="p-4">
              <ul className="space-y-1">
                {item.children?.map((child) => (
                  <li key={child.id}>
                    <Link
                      href={child.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg",
                        "hover:bg-cream transition-colors group"
                      )}
                    >
                      <div className="flex-1">
                        <span className="block text-primary font-medium group-hover:text-accent transition-colors">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="block text-sm text-muted-foreground mt-0.5">
                            {child.description}
                          </span>
                        )}
                      </div>
                      <ArrowRight className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Featured Section */}
            {item.featured && item.featured.length > 0 && (
              <div className="bg-primary p-4 border-t border-soft-grey">
                {item.featured.map((featured) => (
                  <Link
                    key={featured.id}
                    href={featured.href}
                    onClick={onClose}
                    className="flex items-center gap-4 group"
                  >
                    {/* Placeholder Image */}
                    <div className="w-16 h-16 rounded-lg bg-primary-light flex-shrink-0 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-primary-light to-accent/30" />
                    </div>
                    <div className="flex-1">
                      <span className="block text-cream font-medium group-hover:text-accent transition-colors">
                        {featured.title}
                      </span>
                      <span className="block text-sm text-cream/70 mt-0.5">
                        {featured.description}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-accent" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

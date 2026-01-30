"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram } from "lucide-react";

// Placeholder Instagram posts with varied colors
const instagramPosts = [
  { id: 1, color: "bg-primary", likes: 1234 },
  { id: 2, color: "bg-accent", likes: 2156 },
  { id: 3, color: "bg-primary-light", likes: 892 },
  { id: 4, color: "bg-brown", likes: 1567 },
  { id: 5, color: "bg-accent-orange", likes: 2341 },
  { id: 6, color: "bg-primary", likes: 1089 },
];

export function InstagramFeed() {
  return (
    <section className="section-padding bg-soft-grey">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-primary" />
            <h2 className="font-serif text-primary">@africanbushcamps</h2>
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Follow our journey and get inspired by the magic of the African
            wilderness.
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                href="https://instagram.com/africanbushcamps"
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative aspect-square rounded-lg overflow-hidden"
              >
                {/* Placeholder background */}
                <div
                  className={`absolute inset-0 ${post.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  {/* Decorative pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <pattern
                          id={`ig-pattern-${post.id}`}
                          x="0"
                          y="0"
                          width="10"
                          height="10"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle
                            cx="5"
                            cy="5"
                            r="1"
                            fill="white"
                            fillOpacity="0.5"
                          />
                        </pattern>
                      </defs>
                      <rect
                        fill={`url(#ig-pattern-${post.id})`}
                        width="100"
                        height="100"
                      />
                    </svg>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <Instagram className="w-8 h-8 text-white mx-auto mb-2" />
                    <span className="text-white text-sm font-medium">
                      {post.likes.toLocaleString()} likes
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Follow Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-8"
        >
          <Link
            href="https://instagram.com/africanbushcamps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-medium"
          >
            <span>Follow us on Instagram</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

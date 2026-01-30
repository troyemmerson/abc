"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = {
  safaris: {
    title: "Safaris",
    links: [
      { label: "Expedition Safaris", href: "/safaris?category=expedition" },
      { label: "Signature Safaris", href: "/safaris?category=signature" },
      { label: "Icon Safaris", href: "/safaris?category=icon" },
      { label: "Family Safaris", href: "/safaris?category=family" },
      { label: "Honeymoon Safaris", href: "/safaris?category=honeymoon" },
    ],
  },
  destinations: {
    title: "Destinations",
    links: [
      { label: "Botswana", href: "/destinations/botswana" },
      { label: "Zimbabwe", href: "/destinations/zimbabwe" },
      { label: "Zambia", href: "/destinations/zambia" },
      { label: "Victoria Falls", href: "/destinations/zimbabwe/victoria-falls" },
      { label: "Okavango Delta", href: "/destinations/botswana/okavango-delta" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about/team" },
      { label: "Sustainability", href: "/the-collective/sustainability" },
      { label: "Community Impact", href: "/the-collective/community" },
      { label: "Careers", href: "/careers" },
    ],
  },
  support: {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Travel Insurance", href: "/travel-insurance" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/africanbushcamps", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/africanbushcamps", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/africanbushcamps", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com/africanbushcamps", label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-primary text-cream">
      {/* Newsletter Section */}
      <div className="border-b border-primary-light/30">
        <div className="container-custom py-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl mb-2">
                Stay Inspired
              </h3>
              <p className="text-cream/70">
                Subscribe to our newsletter for safari stories, special offers,
                and travel inspiration.
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-cream placeholder:text-cream/50 flex-1"
                required
              />
              <Button
                type="submit"
                className="bg-accent hover:bg-accent-orange text-primary font-semibold rounded-full px-6"
              >
                <Send className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="flex flex-col">
                <span className="font-serif text-cream text-2xl font-bold tracking-wide">
                  AFRICAN
                </span>
                <span className="font-serif text-accent text-xl tracking-widest">
                  BUSH CAMPS
                </span>
              </div>
            </Link>
            <p className="text-cream/70 mb-6 max-w-xs">
              Extraordinary safari experiences across Botswana, Zimbabwe, and
              Zambia. Conservation-focused luxury in Africa&apos;s finest
              wilderness areas.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+27123456789"
                className="flex items-center gap-3 text-cream/70 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+27 12 345 6789</span>
              </a>
              <a
                href="mailto:info@africanbushcamps.com"
                className="flex items-center gap-3 text-cream/70 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>info@africanbushcamps.com</span>
              </a>
              <div className="flex items-start gap-3 text-cream/70">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>
                  Victoria Falls, Zimbabwe
                  <br />
                  Maun, Botswana
                </span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="font-serif text-cream font-semibold mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-cream/70 hover:text-accent transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-light/30">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-cream/50 text-sm">
              © {new Date().getFullYear()} African Bush Camps. All rights
              reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-cream hover:bg-accent hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Additional Links */}
            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/terms"
                className="text-cream/50 hover:text-accent transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-cream/50 hover:text-accent transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/sitemap"
                className="text-cream/50 hover:text-accent transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

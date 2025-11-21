"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-deep-navy)] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-lg rotate-6"></div>
                <div className="relative bg-[var(--color-deep-navy)] rounded-lg p-2 flex items-center justify-center border border-white/20">
                  <span className="text-white font-bold text-lg">YTB</span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg">Your Travel Buddy</h3>
                <p className="text-xs text-white/60">AI-Powered Adventures</p>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-4">
              Transforming the way you travel with AI-powered planning and a
              global community of adventurers.
            </p>
            {/* Social Links */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[var(--color-warm-gold)] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[var(--color-warm-gold)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[var(--color-warm-gold)] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[var(--color-warm-gold)] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[var(--color-warm-gold)]">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Travel Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[var(--color-warm-gold)]">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-[var(--color-warm-gold)]">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[var(--color-warm-gold)] mt-1 flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Athens, Greece
                  <br />
                  Kifisiá, Attica
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[var(--color-warm-gold)]" />
                <a
                  href="mailto:hello@yourtravelbuddy.com"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  hello@yourtravelbuddy.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[var(--color-warm-gold)]" />
                <a
                  href="tel:+302101234567"
                  className="text-white/70 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
                >
                  +30 210 123 4567
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-white/60 text-sm">
              © 2024 Delos Logic. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-3 md:mt-0">
              <Link
                href="/"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                Home
              </Link>
              <span className="text-white/30">|</span>
              <Link
                href="/privacy"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                Privacy
              </Link>
              <span className="text-white/30">|</span>
              <Link
                href="/terms"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                Terms
              </Link>
              <span className="text-white/30">|</span>
              <Link
                href="/about"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                About Us
              </Link>
              <span className="text-white/30">|</span>
              <Link
                href="/contact"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                Contact
              </Link>
              <span className="text-white/30">|</span>
              <Link
                href="/faq"
                className="text-white/60 hover:text-[var(--color-warm-gold)] transition-colors text-sm"
              >
                FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

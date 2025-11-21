"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  Inbox,
  Map,
  Users,
  CreditCard,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function Header() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Placeholder - will connect to Supabase

  const userMenuItems = [
    { icon: User, label: "Personal Information", href: "/profile" },
    { icon: Inbox, label: "Inbox", href: "/inbox", badge: 3 },
    { icon: Map, label: "My Trips", href: "/trips" },
    { icon: Users, label: "My Travel Buddies", href: "/buddies" },
    { icon: CreditCard, label: "My Subscription", href: "/subscription" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-ivory-highlight)] backdrop-blur-md border-b border-[var(--color-warm-gold)]/20 shadow-sm">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-lg rotate-6 group-hover:rotate-12 transition-transform duration-300"></div>
              <div className="relative bg-[var(--color-deep-navy)] rounded-lg p-2 flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl">
                  YTB
                </span>
              </div>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-[var(--color-charcoal)]">
                Your Travel Buddy
              </h1>
              <p className="text-xs text-[var(--color-soft-taupe)]">
                AI-Powered Adventures
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/destinations"
              className="text-[var(--color-charcoal)] hover:text-[var(--color-warm-gold)] transition-colors"
            >
              Destinations
            </Link>
            <Link
              href="/guides"
              className="text-[var(--color-charcoal)] hover:text-[var(--color-warm-gold)] transition-colors"
            >
              Travel Guides
            </Link>
            <Link
              href="/community"
              className="text-[var(--color-charcoal)] hover:text-[var(--color-warm-gold)] transition-colors"
            >
              Community
            </Link>
          </nav>

          {/* User Profile / Auth */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-[var(--color-cream-base)] transition-colors"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-charcoal)] transition-transform ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* User Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-[var(--color-warm-gold)]/20 overflow-hidden animate-slide-in">
                    <div className="p-4 bg-gradient-to-r from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)]">
                      <p className="text-white font-semibold">Welcome back!</p>
                      <p className="text-white/80 text-sm">user@example.com</p>
                    </div>
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 hover:bg-[var(--color-cream-base)] transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className="w-5 h-5 text-[var(--color-soft-taupe)]" />
                          <span className="text-[var(--color-charcoal)]">
                            {item.label}
                          </span>
                        </div>
                        {item.badge && (
                          <span className="bg-[var(--color-warm-gold)] text-white text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                    <div className="border-t border-gray-200">
                      <button
                        onClick={() => {
                          setIsLoggedIn(false);
                          setIsUserMenuOpen(false);
                        }}
                        className="flex items-center space-x-3 px-4 py-3 w-full hover:bg-[var(--color-cream-base)] transition-colors"
                      >
                        <LogOut className="w-5 h-5 text-[var(--color-soft-taupe)]" />
                        <span className="text-[var(--color-charcoal)]">
                          Logout
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="text-[var(--color-charcoal)] hover:text-[var(--color-warm-gold)] transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="btn-premium text-sm"
                >
                  Get Started
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[var(--color-charcoal)]" />
              ) : (
                <Menu className="w-6 h-6 text-[var(--color-charcoal)]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[var(--color-warm-gold)]/20">
            <Link
              href="/destinations"
              className="block py-2 text-[var(--color-charcoal)]"
            >
              Destinations
            </Link>
            <Link
              href="/guides"
              className="block py-2 text-[var(--color-charcoal)]"
            >
              Travel Guides
            </Link>
            <Link
              href="/community"
              className="block py-2 text-[var(--color-charcoal)]"
            >
              Community
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

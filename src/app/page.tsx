"use client";

import { useState, useEffect } from "react";
import ChatInterface from "@/components/sections/ChatInterface";
import Features from "@/components/sections/Features";
import TravelGuides from "@/components/sections/TravelGuides";
import Partners from "@/components/sections/Partners";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-cream-base)]">
      {/* Hero Section with Chat Interface */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream-base)] via-[var(--color-ivory-highlight)] to-[var(--color-warm-gold)]/10"></div>

          {/* Animated Map Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="relative w-full h-full">
              {/* Map dots animation */}
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${3 + Math.random() * 4}s`,
                  }}
                >
                  <div className="w-2 h-2 bg-[var(--color-warm-gold)] rounded-full"></div>
                  <div className="absolute inset-0 w-2 h-2 bg-[var(--color-warm-gold)] rounded-full animate-ping"></div>
                </div>
              ))}

              {/* Connecting lines */}
              <svg
                className="absolute inset-0 w-full h-full"
                style={{ strokeDasharray: "5,5" }}
              >
                <path
                  d="M100,200 Q300,100 500,200 T900,200"
                  stroke="var(--color-warm-gold)"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.1"
                  className="animate-pulse"
                />
                <path
                  d="M200,400 Q400,300 600,400 T1000,400"
                  stroke="var(--color-soft-taupe)"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.1"
                  className="animate-pulse"
                  style={{ animationDelay: "2s" }}
                />
              </svg>
            </div>
          </div>

          {/* Floating elements */}
          <div className="absolute top-20 left-10 animate-float">
            <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-warm-gold)]/20 to-[var(--color-soft-taupe)]/20 rounded-full blur-xl"></div>
          </div>
          <div
            className="absolute bottom-20 right-10 animate-float"
            style={{ animationDelay: "3s" }}
          >
            <div className="w-32 h-32 bg-gradient-to-br from-[var(--color-soft-taupe)]/20 to-[var(--color-warm-gold)]/20 rounded-full blur-xl"></div>
          </div>
        </div>

        {/* Main Content */}
        <div
          className={`relative z-10 container mx-auto px-4 md:px-8 lg:px-16 xl:px-24 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-[var(--color-charcoal)]">
                Your Next Adventure
              </span>
              <br />
              <span className="text-gradient-gold">Starts Here</span>
            </h1>
            <p className="text-lg md:text-xl text-[var(--color-charcoal)]/80 max-w-2xl mx-auto">
              Plan your perfect trip with AI assistance. Get personalized
              itineraries, discover hidden gems, and connect with travel buddies
              worldwide.
            </p>
          </div>

          {/* Chat Interface Component */}
          <ChatInterface />
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* Travel Guides Carousel */}
      <TravelGuides />

      {/* Partners Logos */}
      <Partners />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

export default function Partners() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("partners-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  // Placeholder partner logos (will be replaced with actual logos)
  const partners = [
    { name: "Booking.com", logo: "Booking" },
    { name: "Skyscanner", logo: "Sky" },
    { name: "Airbnb", logo: "Airbnb" },
    { name: "TripAdvisor", logo: "Trip" },
    { name: "Expedia", logo: "Expedia" },
    { name: "Hotels.com", logo: "Hotels" },
  ];

  return (
    <section
      id="partners-section"
      className="section-padding bg-gradient-to-b from-[var(--color-ivory-highlight)] to-[var(--color-cream-base)]"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[var(--color-charcoal)]">Trusted by</span>{" "}
            <span className="text-gradient-gold">Leading Partners</span>
          </h2>
          <p className="text-lg text-[var(--color-charcoal)]/70 max-w-2xl mx-auto">
            We collaborate with the world's best travel platforms to bring you
            unbeatable deals
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`flex items-center justify-center p-6 rounded-lg bg-white/50 backdrop-blur hover:bg-white hover:shadow-lg transition-all duration-300 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Placeholder Logo */}
              <div className="text-center">
                <div className="w-24 h-12 bg-gradient-to-r from-[var(--color-warm-gold)]/20 to-[var(--color-soft-taupe)]/20 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-[var(--color-charcoal)] font-bold text-lg">
                    {partner.logo}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-charcoal)]/60">
                  {partner.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full flex items-center justify-center text-white font-bold text-xl">
              SSL
            </div>
            <h4 className="font-semibold text-[var(--color-charcoal)]">
              Secure Booking
            </h4>
            <p className="text-sm text-[var(--color-charcoal)]/60 mt-1">
              256-bit encryption
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full flex items-center justify-center text-white font-bold text-xl">
              24/7
            </div>
            <h4 className="font-semibold text-[var(--color-charcoal)]">
              Support Team
            </h4>
            <p className="text-sm text-[var(--color-charcoal)]/60 mt-1">
              Always here to help
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full flex items-center justify-center text-white font-bold text-xl">
              ✓
            </div>
            <h4 className="font-semibold text-[var(--color-charcoal)]">
              Best Price
            </h4>
            <p className="text-sm text-[var(--color-charcoal)]/60 mt-1">
              Guaranteed deals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

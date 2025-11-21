"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  DollarSign,
} from "lucide-react";

export default function TravelGuides() {
  const [currentIndex, setCurrentIndex] = useState(0);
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

    const element = document.getElementById("guides-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const guides = [
    {
      id: 1,
      destination: "Paris, France",
      title: "City of Love & Lights",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop",
      duration: "4-5 days",
      budget: "$1200-1800",
      highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
      description:
        "Discover the magic of Paris with our comprehensive guide to the world's most romantic city",
    },
    {
      id: 2,
      destination: "Santorini, Greece",
      title: "Aegean Paradise",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
      duration: "3-4 days",
      budget: "$800-1200",
      highlights: ["Sunset in Oia", "Wine Tasting", "Beach Hopping"],
      description:
        "Experience the stunning sunsets and white-washed villages of this Greek island paradise",
    },
    {
      id: 3,
      destination: "Tokyo, Japan",
      title: "Modern Meets Traditional",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
      duration: "5-7 days",
      budget: "$1500-2000",
      highlights: ["Shibuya Crossing", "Mount Fuji", "Sensoji Temple"],
      description:
        "Navigate the perfect blend of cutting-edge technology and ancient traditions",
    },
    {
      id: 4,
      destination: "Bali, Indonesia",
      title: "Island of Gods",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop",
      duration: "5-6 days",
      budget: "$600-1000",
      highlights: ["Rice Terraces", "Temple Tours", "Beach Clubs"],
      description:
        "Find your zen in Bali's spiritual atmosphere and breathtaking landscapes",
    },
    {
      id: 5,
      destination: "New York, USA",
      title: "The City That Never Sleeps",
      image:
        "https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?w=800&h=600&fit=crop",
      duration: "4-5 days",
      budget: "$1500-2500",
      highlights: ["Times Square", "Central Park", "Brooklyn Bridge"],
      description:
        "Experience the energy and diversity of the world's most iconic metropolis",
    },
    {
      id: 6,
      destination: "Dubai, UAE",
      title: "Future City",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
      duration: "3-4 days",
      budget: "$1000-1800",
      highlights: ["Burj Khalifa", "Desert Safari", "Dubai Mall"],
      description:
        "Witness the pinnacle of modern luxury and architectural marvels",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 3 >= guides.length ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Math.max(0, guides.length - 3) : prevIndex - 1
    );
  };

  return (
    <section
      id="guides-section"
      className="section-padding bg-[var(--color-cream-base)]"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[var(--color-charcoal)]">Curated</span>{" "}
            <span className="text-gradient-gold">Travel Guides</span>
          </h2>
          <p className="text-lg text-[var(--color-charcoal)]/70 max-w-2xl mx-auto">
            Handpicked destinations with detailed itineraries, insider tips, and
            local secrets
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
            >
              {guides.map((guide, index) => (
                <div
                  key={guide.id}
                  className={`w-full md:w-1/2 lg:w-1/3 px-4 flex-shrink-0 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${(index % 3) * 100}ms` }}
                >
                  <div className="card-premium overflow-hidden group cursor-pointer">
                    {/* Image Container */}
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={guide.image}
                        alt={guide.destination}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="flex items-center text-sm mb-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          {guide.destination}
                        </p>
                        <h3 className="text-2xl font-bold">{guide.title}</h3>
                      </div>
                      <div className="absolute top-4 right-4 bg-[var(--color-warm-gold)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Popular
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="text-[var(--color-charcoal)]/70 mb-4 line-clamp-2">
                        {guide.description}
                      </p>

                      {/* Info Pills */}
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center text-sm text-[var(--color-charcoal)]/60">
                          <Clock className="w-4 h-4 mr-1 text-[var(--color-warm-gold)]" />
                          {guide.duration}
                        </div>
                        <div className="flex items-center text-sm text-[var(--color-charcoal)]/60">
                          <DollarSign className="w-4 h-4 mr-1 text-[var(--color-warm-gold)]" />
                          {guide.budget}
                        </div>
                      </div>

                      {/* Highlights */}
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-[var(--color-charcoal)] mb-2">
                          Highlights:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {guide.highlights.map((highlight, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-1 bg-[var(--color-cream-base)] rounded-md text-[var(--color-charcoal)]/70"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CTA Button */}
                      <button className="w-full btn-outline-premium">
                        Explore Guide
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[var(--color-cream-base)] transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-charcoal)]" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[var(--color-cream-base)] transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6 text-[var(--color-charcoal)]" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {[...Array(Math.max(1, guides.length - 2))].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-8 bg-[var(--color-warm-gold)]"
                  : "bg-[var(--color-charcoal)]/20 hover:bg-[var(--color-charcoal)]/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

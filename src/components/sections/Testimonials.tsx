"use client";

import { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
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

    const element = document.getElementById("testimonials-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const testimonials = [
    {
      id: 1,
      name: "Maria Papadopoulos",
      location: "Athens, Greece",
      avatar: "MP",
      rating: 5,
      text: "Your Travel Buddy transformed our family vacation! The AI suggested hidden beaches in Crete that weren't in any guidebook. We saved 30% on our budget and had the best trip ever!",
      tripTo: "Crete, Greece",
    },
    {
      id: 2,
      name: "James Wilson",
      location: "London, UK",
      avatar: "JW",
      rating: 5,
      text: "I was skeptical about AI travel planning, but this blew my mind. Got a perfect 5-day Tokyo itinerary in minutes, including restaurant reservations at places I'd never find myself.",
      tripTo: "Tokyo, Japan",
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      location: "Barcelona, Spain",
      avatar: "SR",
      rating: 5,
      text: "Connected with amazing travel buddies through the app! We explored Bali together and split costs. What started as a solo trip became an unforgettable group adventure.",
      tripTo: "Bali, Indonesia",
    },
    {
      id: 4,
      name: "Nikos Dimitriou",
      location: "Thessaloniki, Greece",
      avatar: "ND",
      rating: 5,
      text: "Το καλύτερο app για ταξίδια! Βρήκα φθηνές πτήσεις και ξενοδοχεία που δεν έβρισκα πουθενά αλλού. Το AI με βοήθησε να οργανώσω τέλεια το ταξίδι μου στο Παρίσι.",
      tripTo: "Paris, France",
    },
    {
      id: 5,
      name: "Emma Thompson",
      location: "New York, USA",
      avatar: "ET",
      rating: 5,
      text: "The community feature is genius! Met locals who showed me the real Santorini, away from tourist crowds. This app doesn't just plan trips, it creates experiences.",
      tripTo: "Santorini, Greece",
    },
    {
      id: 6,
      name: "Alessandro Romano",
      location: "Rome, Italy",
      avatar: "AR",
      rating: 5,
      text: "As a frequent traveler, I've tried everything. This is the only tool that actually understands what I want. The AI learns from your preferences and gets better each time!",
      tripTo: "Dubai, UAE",
    },
  ];

  return (
    <section
      id="testimonials-section"
      className="section-padding bg-[var(--color-cream-base)]"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[var(--color-charcoal)]">Travelers</span>{" "}
            <span className="text-gradient-gold">Love Us</span>
          </h2>
          <p className="text-lg text-[var(--color-charcoal)]/70 max-w-2xl mx-auto">
            Join thousands of happy travelers who've discovered their perfect
            trips with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`card-premium p-6 relative ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-[var(--color-warm-gold)]/20" />

              {/* User Info */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full flex items-center justify-center text-white font-bold mr-3">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[var(--color-charcoal)]">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-[var(--color-charcoal)]/60">
                    {testimonial.location}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[var(--color-warm-gold)] fill-current"
                  />
                ))}
                <span className="ml-2 text-sm text-[var(--color-charcoal)]/60">
                  Trip to {testimonial.tripTo}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-[var(--color-charcoal)]/80 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-12 bg-gradient-to-r from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold">50K+</p>
              <p className="text-white/80">Happy Travelers</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.9/5</p>
              <p className="text-white/80">Average Rating</p>
            </div>
            <div>
              <p className="text-3xl font-bold">120+</p>
              <p className="text-white/80">Destinations</p>
            </div>
            <div>
              <p className="text-3xl font-bold">€2M+</p>
              <p className="text-white/80">Saved by Users</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

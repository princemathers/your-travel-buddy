"use client";

import { Sparkles, Clock, Users, Map, Shield, Wallet } from "lucide-react";
import { useEffect, useState } from "react";

export default function Features() {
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

    const element = document.getElementById("features-section");
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Planning",
      description:
        "Get personalized itineraries crafted by advanced AI that understands your preferences and travel style",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "Save Hours of Research",
      description:
        "Skip the endless browsing. Get curated recommendations instantly based on millions of traveler experiences",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "Connect with Buddies",
      description:
        "Find like-minded travelers heading to the same destination. Share experiences and split costs",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Map,
      title: "Hidden Gems Discovery",
      description:
        "Go beyond tourist traps. Discover authentic local experiences and secret spots only locals know",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Shield,
      title: "Trusted Recommendations",
      description:
        "All suggestions are verified and updated in real-time. Travel with confidence and peace of mind",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: Wallet,
      title: "Budget Optimization",
      description:
        "Get the best deals on flights, hotels, and activities. Our AI finds ways to save you money",
      gradient: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section
      id="features-section"
      className="section-padding bg-gradient-to-b from-[var(--color-cream-base)] to-[var(--color-ivory-highlight)]"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[var(--color-charcoal)]">
              Why Plan Your Trip With
            </span>{" "}
            <span className="text-gradient-gold">Your Travel Buddy?</span>
          </h2>
          <p className="text-lg text-[var(--color-charcoal)]/70 max-w-2xl mx-auto">
            Experience the future of travel planning with features designed to
            make your journey unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`card-premium p-6 hover:transform hover:-translate-y-2 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-charcoal)] mb-3">
                {feature.title}
              </h3>
              <p className="text-[var(--color-charcoal)]/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="btn-premium text-lg px-8 py-4">
            Start Planning Your Adventure
          </button>
          <p className="mt-4 text-sm text-[var(--color-charcoal)]/60">
            No credit card required • Free to start
          </p>
        </div>
      </div>
    </section>
  );
}

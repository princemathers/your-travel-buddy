"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the AI travel planning work?",
      answer:
        "Our AI analyzes millions of travel experiences, reviews, and real-time data to create personalized itineraries. Simply tell us your destination, dates, and preferences, and we'll generate a complete travel plan in seconds, including flights, accommodations, activities, and dining recommendations.",
    },
    {
      question: "Is Your Travel Buddy free to use?",
      answer:
        "Yes! Basic features including AI chat assistance and access to select travel guides are completely free. For unlimited trip planning, premium guides, and advanced features like group travel coordination, we offer affordable subscription plans starting at €4.99 per trip or €14.99/month for unlimited access.",
    },
    {
      question: "How do I connect with other travelers?",
      answer:
        "Our social feature matches you with like-minded travelers heading to the same destination. You can browse profiles, send messages, join group trips, or create your own travel meetups. All users are verified for safety, and you control who can contact you.",
    },
    {
      question: "Can I book flights and hotels directly through the app?",
      answer:
        "Yes! We've partnered with leading booking platforms like Booking.com, Skyscanner, and Airbnb. You can compare prices and book directly through our app, often with exclusive discounts. We earn a small commission from bookings, which helps keep our service affordable.",
    },
    {
      question: "How accurate are the AI recommendations?",
      answer:
        "Our AI is trained on millions of successful trips and is constantly updated with real-time information. It considers factors like weather, local events, opening hours, and user reviews. While we strive for accuracy, we always recommend double-checking important details like visa requirements and booking confirmations.",
    },
    {
      question: "Can I use the app offline?",
      answer:
        "Yes! Premium users can download their complete itineraries, maps, and guides for offline access. This is perfect for international travel where you might not always have internet connection. The offline mode includes all your bookings, reservations, and important travel information.",
    },
    {
      question:
        "What makes Your Travel Buddy different from other travel apps?",
      answer:
        "We're the only platform that combines AI-powered planning, real-time booking capabilities, and a social network for travelers. Our AI doesn't just suggest generic tourist spots – it learns your preferences and discovers hidden gems. Plus, our community feature lets you connect with locals and fellow travelers for authentic experiences.",
    },
    {
      question: "Is my personal and payment information secure?",
      answer:
        "Absolutely! We use bank-level 256-bit SSL encryption for all transactions. We're PCI DSS compliant and never store your payment details directly. All payments are processed through Stripe, a trusted payment provider used by millions of businesses worldwide.",
    },
  ];

  return (
    <section
      id="faq-section"
      className="section-padding bg-gradient-to-b from-[var(--color-ivory-highlight)] to-[var(--color-cream-base)]"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] rounded-full mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-[var(--color-charcoal)]">
              Frequently Asked
            </span>{" "}
            <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-lg text-[var(--color-charcoal)]/70 max-w-2xl mx-auto">
            Everything you need to know about planning your perfect trip with AI
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card-premium overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[var(--color-cream-base)]/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-[var(--color-charcoal)] pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--color-warm-gold)] transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-4">
                  <p className="text-[var(--color-charcoal)]/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-12 text-center">
          <p className="text-[var(--color-charcoal)]/60 mb-4">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium">Chat with Support</button>
            <button className="btn-outline-premium">Email Us</button>
          </div>
        </div>
      </div>
    </section>
  );
}

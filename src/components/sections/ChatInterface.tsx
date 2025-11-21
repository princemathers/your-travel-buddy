"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MapPin, Calendar, Users, Loader2 } from "lucide-react";

export default function ChatInterface() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<
    Array<{ role: string; content: string }>
  >([]);
  const chatRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { icon: MapPin, text: "Plan a romantic trip to Paris" },
    { icon: Calendar, text: "3-day itinerary for Tokyo" },
    { icon: Users, text: "Family vacation in Greece" },
  ];

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", content: message };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = {
        role: "assistant",
        content: `I'd love to help you plan your trip! Let me create a personalized itinerary for "${message}". [This is a placeholder response - Gemini API will be integrated here]`,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="card-premium overflow-hidden backdrop-blur-sm bg-white/90">
        <div className="bg-gradient-to-r from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">AI Travel Assistant</h3>
              <p className="text-white/80 text-sm">
                Ready to plan your perfect trip
              </p>
            </div>
          </div>
        </div>

        <div
          ref={chatRef}
          className="h-96 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-transparent to-[var(--color-cream-base)]/50"
        >
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <div className="text-center">
                <h4 className="text-xl font-semibold text-[var(--color-charcoal)] mb-2">
                  Where would you like to go?
                </h4>
                <p className="text-[var(--color-charcoal)]/60">
                  Tell me your dream destination and I'll help you plan the
                  perfect trip
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setMessage(suggestion.text)}
                    className="group p-3 bg-white rounded-lg border border-[var(--color-warm-gold)]/20 hover:border-[var(--color-warm-gold)] hover:shadow-lg transition-all duration-300"
                  >
                    <suggestion.icon className="w-5 h-5 text-[var(--color-warm-gold)] mb-2 group-hover:scale-110 transition-transform" />
                    <p className="text-sm text-[var(--color-charcoal)]">
                      {suggestion.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] p-4 rounded-2xl ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] text-white"
                        : "bg-white border border-[var(--color-warm-gold)]/20 text-[var(--color-charcoal)]"
                    } shadow-md`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[var(--color-warm-gold)]/20 p-4 rounded-2xl shadow-md">
                    <Loader2 className="w-5 h-5 text-[var(--color-warm-gold)] animate-spin" />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="p-4 border-t border-[var(--color-warm-gold)]/20 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex space-x-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about destinations, itineraries, travel tips..."
              className="flex-1 px-4 py-3 bg-[var(--color-cream-base)] rounded-lg border border-[var(--color-warm-gold)]/20 focus:outline-none focus:border-[var(--color-warm-gold)] transition-colors"
            />
            <button
              type="submit"
              disabled={!message.trim() || isTyping}
              className="px-6 py-3 bg-gradient-to-r from-[var(--color-warm-gold)] to-[var(--color-soft-taupe)] text-white rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span className="hidden md:inline">Send</span>
            </button>
          </form>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-center">
        <div className="animate-slide-in" style={{ animationDelay: "0.1s" }}>
          <p className="text-3xl font-bold text-gradient-gold">10K+</p>
          <p className="text-sm text-[var(--color-charcoal)]/60">
            Trips Planned
          </p>
        </div>
        <div className="animate-slide-in" style={{ animationDelay: "0.2s" }}>
          <p className="text-3xl font-bold text-gradient-gold">50+</p>
          <p className="text-sm text-[var(--color-charcoal)]/60">
            Destinations
          </p>
        </div>
        <div className="animate-slide-in" style={{ animationDelay: "0.3s" }}>
          <p className="text-3xl font-bold text-gradient-gold">4.9★</p>
          <p className="text-sm text-[var(--color-charcoal)]/60">User Rating</p>
        </div>
      </div>
    </div>
  );
}

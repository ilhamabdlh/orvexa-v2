"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Orvexa delivered our e-commerce platform in record time — and it exceeded every expectation. Sales jumped 300% in the first quarter post-launch. They're not just developers, they're true business partners.",
    name: "Sarah Mitchell",
    role: "CEO, Luxora Commerce",
    industry: "E-Commerce",
    initials: "SM",
  },
  {
    quote:
      "The clinic management system they built transformed our operations. Patient wait times dropped, staff are happier, and our patients love the digital booking experience. Exceptional work.",
    name: "Dr. Reza Faizal",
    role: "Medical Director, VitalCare",
    industry: "Healthcare",
    initials: "RF",
  },
  {
    quote:
      "Our ERP implementation was seamless. What other vendors quoted as a 12-month project, Orvexa delivered in 5 months — without cutting corners. The quality is outstanding.",
    name: "Ahmad Santoso",
    role: "COO, NexaManufacturing",
    industry: "Manufacturing",
    initials: "AS",
  },
  {
    quote:
      "The AI beauty analysis tool they built for us has become our flagship feature. Accuracy is incredible, and users absolutely love the personalized recommendations. GlowAI wouldn't be what it is without Orvexa.",
    name: "Priya Nair",
    role: "Founder, GlowAI",
    industry: "Beauty & Tech",
    initials: "PN",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0d0d0d" }}
    >
      {/* Background orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label block mb-4">Client Stories</span>
          <h2
            className="font-bold leading-none"
            style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "white",
            }}
          >
            What Clients{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Say
            </span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="group relative p-8 transition-all duration-500"
              style={{
                background: "#111111",
                border: "1px solid #1a1a1a",
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(124,58,237,0.4)";
                el.style.background = "#141414";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "#1a1a1a";
                el.style.background = "#111111";
              }}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="mb-6"
                style={{ color: "rgba(124,58,237,0.3)" }}
              />

              {/* Industry tag */}
              <span
                className="text-xs px-3 py-1 rounded-full mb-6 inline-block"
                style={{
                  background: "rgba(124,58,237,0.1)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  color: "#a78bfa",
                }}
              >
                {t.industry}
              </span>

              {/* Quote text */}
              <p
                className="leading-relaxed mb-8"
                style={{ color: "#A1A1AA", fontSize: "15px", fontStyle: "italic" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                  }}
                >
                  <span
                    className="text-sm font-bold text-white"
                    style={{ fontFamily: "var(--font-syne), sans-serif" }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "white" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#52525B" }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

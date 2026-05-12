"use client";

import { ArrowRight, Mail, MessageSquare } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(124,58,237,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.8), transparent)",
        }}
      />

      {/* Large ghost text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-bold"
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(8rem, 25vw, 30rem)",
            color: "rgba(124,58,237,0.04)",
            letterSpacing: "-0.05em",
            whiteSpace: "nowrap",
            lineHeight: 1,
          }}
        >
          LET&apos;S
        </span>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <span className="section-label block mb-6">Ready to Build?</span>

        <h2
          className="font-bold leading-none mb-8"
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(2.5rem, 8vw, 7rem)",
            color: "white",
          }}
        >
          Let&apos;s Build{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Something
          </span>
          <br />
          Great Together.
        </h2>

        <p
          className="max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: "#A1A1AA", fontSize: "clamp(1rem, 2vw, 1.15rem)" }}
        >
          Whether you have a fully formed idea or just a spark — we&apos;re
          ready to listen. Tell us about your project and we&apos;ll get back
          to you within 24 hours.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="mailto:hello@orvexa.com"
            className="group flex items-center gap-3 font-semibold px-8 py-4 rounded-sm transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
              color: "white",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "13px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg, #6d28d9, #4c1d95)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(124,58,237,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg, #7c3aed, #5b21b6)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <Mail size={16} />
            Email Us
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="https://wa.me/your-number"
            className="flex items-center gap-3 font-semibold px-8 py-4 rounded-sm transition-all duration-300"
            style={{
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "13px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(124,58,237,0.6)";
              e.currentTarget.style.background = "rgba(124,58,237,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <MessageSquare size={16} />
            WhatsApp
          </a>
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          <a
            href="mailto:hello@orvexa.com"
            className="text-sm transition-colors duration-200"
            style={{ color: "#52525B" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#a78bfa")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#52525B")
            }
          >
            hello@orvexa.com
          </a>
          <span style={{ color: "#2a2a2a" }}>·</span>
          <span className="text-sm" style={{ color: "#52525B" }}>
            Response within 24 hours
          </span>
          <span style={{ color: "#2a2a2a" }}>·</span>
          <span className="text-sm" style={{ color: "#52525B" }}>
            Free initial consultation
          </span>
        </div>
      </div>
    </section>
  );
}

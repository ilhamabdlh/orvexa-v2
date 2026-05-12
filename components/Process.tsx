"use client";

import { Search, Paintbrush, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description:
      "We start by deeply understanding your business, goals, and users. Through workshops and research, we define the problem space and map the opportunity.",
    detail: "Business Analysis · User Research · Scope Definition",
  },
  {
    icon: Paintbrush,
    number: "02",
    title: "Design",
    description:
      "We craft pixel-perfect UI/UX that aligns with your brand and delights your users. Every interaction is intentional, every screen is purposeful.",
    detail: "Wireframes · UI Design · Prototyping · Design System",
  },
  {
    icon: Code2,
    number: "03",
    title: "Build",
    description:
      "Our engineers bring the design to life using modern tech stacks. Clean code, rigorous testing, and agile iterations ensure quality at every step.",
    detail: "Development · QA Testing · Code Review · CI/CD",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deploy",
    description:
      "We launch your product to the world, ensuring smooth deployment and post-launch support. We don't just ship — we make sure it succeeds.",
    detail: "Launch · Monitoring · Optimization · Ongoing Support",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0d0d0d" }}
    >
      {/* Diagonal separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label block mb-4">How We Work</span>
          <h2
            className="font-bold leading-none"
            style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "white",
            }}
          >
            Our{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Process
            </span>
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: "#1a1a1a" }}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative p-8 transition-all duration-500"
                style={{ background: "#0d0d0d" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(124,58,237,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#0d0d0d";
                }}
              >
                {/* Connector line (desktop) */}
                {idx < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-12 right-0 w-px h-8"
                    style={{ background: "rgba(124,58,237,0.2)" }}
                  />
                )}

                {/* Number */}
                <span
                  className="font-bold block mb-6"
                  style={{
                    fontFamily: "var(--font-syne), sans-serif",
                    fontSize: "48px",
                    color: "rgba(124,58,237,0.12)",
                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-6 transition-all duration-300"
                  style={{
                    background: "rgba(124,58,237,0.1)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}
                >
                  <Icon size={20} style={{ color: "#a78bfa" }} />
                </div>

                {/* Title */}
                <h3
                  className="font-bold mb-4"
                  style={{
                    fontFamily: "var(--font-syne), sans-serif",
                    fontSize: "1.4rem",
                    color: "white",
                  }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="leading-relaxed mb-6"
                  style={{ color: "#71717A", fontSize: "14px" }}
                >
                  {step.description}
                </p>

                {/* Detail tags */}
                <p
                  className="text-xs"
                  style={{
                    color: "#7c3aed",
                    letterSpacing: "0.05em",
                  }}
                >
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom separator */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)",
        }}
      />
    </section>
  );
}

"use client";

import { Shield, Zap, Users, Clock, Award, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Speed Without Compromise",
    description:
      "We move fast without breaking things. Agile sprints, rapid prototyping, and CI/CD pipelines mean you get to market faster than the competition.",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Quality",
    description:
      "Every line of code is reviewed. Every feature is tested. We uphold the same quality standards as the world's top software companies.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "You get a dedicated team — not freelancers. Designers, engineers, and PMs who are invested in your project's success from day one.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description:
      "Deadlines are commitments. We plan meticulously and communicate proactively to ensure we deliver on time, every single time.",
  },
  {
    icon: Award,
    title: "Multi-Industry Expertise",
    description:
      "From retail to healthcare to enterprise, we've built for diverse industries. This breadth of knowledge directly benefits your project.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Partnership",
    description:
      "We don't disappear after launch. We're your technology partner for the long run — supporting, scaling, and evolving your product.",
  },
];

export default function WhyOrvexa() {
  return (
    <section
      id="about"
      className="relative py-32 overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-bold"
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(6rem, 20vw, 22rem)",
            color: "rgba(124,58,237,0.03)",
            letterSpacing: "-0.05em",
            whiteSpace: "nowrap",
          }}
        >
          ORVEXA
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div>
            <span className="section-label block mb-4">Why Choose Us</span>
            <h2
              className="font-bold leading-none"
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "white",
              }}
            >
              Why{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Orvexa?
              </span>
            </h2>
          </div>
          <p
            className="lg:max-w-sm leading-relaxed"
            style={{ color: "#A1A1AA", fontSize: "15px" }}
          >
            We combine the agility of a startup with the discipline of an
            enterprise — delivering results that speak for themselves.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "#1a1a1a" }}
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group p-8 transition-all duration-500"
                style={{ background: "#080808" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(124,58,237,0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#080808";
                }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(124,58,237,0.1)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}
                >
                  <Icon size={20} style={{ color: "#a78bfa" }} />
                </div>

                {/* Title */}
                <h3
                  className="font-bold mb-3"
                  style={{
                    fontFamily: "var(--font-syne), sans-serif",
                    fontSize: "1.1rem",
                    color: "white",
                  }}
                >
                  {reason.title}
                </h3>

                {/* Description */}
                <p
                  className="leading-relaxed"
                  style={{ color: "#71717A", fontSize: "14px" }}
                >
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tech Stack Strip */}
        <div className="mt-20 pt-20" style={{ borderTop: "1px solid #1a1a1a" }}>
          <p
            className="text-center text-xs tracking-widest mb-10"
            style={{ color: "#52525B", textTransform: "uppercase" }}
          >
            Technologies We Work With
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              "Next.js", "React Native", "Flutter", "Node.js", "PostgreSQL",
              "MongoDB", "AWS", "Docker", "TypeScript", "Python", "TensorFlow", "Figma",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-sm transition-colors duration-200"
                style={{
                  color: "#52525B",
                  border: "1px solid #1a1a1a",
                  borderRadius: "2px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#a78bfa";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(124,58,237,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#52525B";
                  (e.currentTarget as HTMLElement).style.borderColor = "#1a1a1a";
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Luxora Commerce",
    category: "Web Commerce",
    description:
      "A premium multi-vendor marketplace for luxury goods — featuring real-time inventory, advanced search, and seamless checkout with multiple payment gateways.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    metrics: ["300% increase in conversions", "1M+ products listed"],
    color: "#7C3AED",
    gradient: "from-violet-900/30 to-transparent",
  },
  {
    number: "02",
    title: "VitalCare",
    category: "Healthcare System",
    description:
      "Complete clinic management system for a chain of 12 clinics — covering patient appointments, queue management, doctor schedules, and medical records.",
    tags: ["React Native", "Node.js", "MongoDB", "Firebase"],
    metrics: ["40% reduction in wait times", "12 clinics onboarded"],
    color: "#6D28D9",
    gradient: "from-purple-900/30 to-transparent",
  },
  {
    number: "03",
    title: "NexaERP",
    category: "Enterprise System",
    description:
      "Custom ERP + WMS solution for a mid-size manufacturing company — unifying procurement, warehouse operations, and financial reporting into a single platform.",
    tags: ["React", "Python", "PostgreSQL", "Docker"],
    metrics: ["60% faster reporting", "Zero manual data entry"],
    color: "#5B21B6",
    gradient: "from-indigo-900/30 to-transparent",
  },
  {
    number: "04",
    title: "GlowAI",
    category: "AI Beauty Analysis",
    description:
      "AI-powered skin analysis app that reads selfies to identify skin type, concerns, and recommends curated beauty products personalized to each user.",
    tags: ["Python", "TensorFlow", "Flutter", "AWS"],
    metrics: ["94% analysis accuracy", "50K+ users in 3 months"],
    color: "#7C3AED",
    gradient: "from-violet-900/30 to-transparent",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div>
            <span className="section-label block mb-4">Selected Work</span>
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
                Portfolio
              </span>
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
            style={{ color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.08em" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#ffffff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#a78bfa")
            }
          >
            Start Your Project <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group relative overflow-hidden p-8 lg:p-12 transition-all duration-500 cursor-pointer"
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
              {/* Gradient blob */}
              <div
                className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: `radial-gradient(circle at top right, rgba(124,58,237,0.15), transparent 70%)`,
                }}
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center gap-8">
                {/* Number + Category */}
                <div className="shrink-0 lg:w-48">
                  <span
                    className="font-bold block mb-2"
                    style={{
                      fontFamily: "var(--font-syne), sans-serif",
                      fontSize: "13px",
                      color: "#2a2a2a",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {project.number}
                  </span>
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      color: "#a78bfa",
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3
                    className="font-bold mb-3"
                    style={{
                      fontFamily: "var(--font-syne), sans-serif",
                      fontSize: "clamp(1.4rem, 3vw, 2rem)",
                      color: "white",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="leading-relaxed mb-4 max-w-xl"
                    style={{ color: "#71717A", fontSize: "14px" }}
                  >
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1"
                        style={{
                          color: "#52525B",
                          border: "1px solid #1a1a1a",
                          borderRadius: "2px",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="shrink-0 lg:w-64 space-y-3">
                  {project.metrics.map((metric) => (
                    <div key={metric} className="flex items-center gap-2">
                      <div
                        className="w-1 h-1 rounded-full"
                        style={{ background: "#7c3aed" }}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#A1A1AA" }}
                      >
                        {metric}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Arrow */}
                <div
                  className="shrink-0 w-10 h-10 rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{
                    background: "rgba(124,58,237,0.15)",
                    border: "1px solid rgba(124,58,237,0.3)",
                  }}
                >
                  <ArrowUpRight size={16} style={{ color: "#a78bfa" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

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

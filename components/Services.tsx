"use client";

import { useRef } from "react";
import {
  ShoppingCart,
  Smartphone,
  Database,
  Stethoscope,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: ShoppingCart,
    number: "01",
    title: "Web Commerce",
    subtitle: "E-Commerce & Marketplace",
    description:
      "Custom-built online stores and marketplace platforms designed to convert visitors into loyal customers. From product catalogs to payment gateways, we cover the full commerce stack.",
    tags: ["Custom Storefront", "Payment Integration", "Inventory Sync", "Analytics"],
    accent: "#7C3AED",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Mobile Apps",
    subtitle: "iOS & Android Development",
    description:
      "Native and cross-platform mobile experiences that users love. We craft performant, intuitive apps tailored to your brand and business logic.",
    tags: ["React Native", "Flutter", "iOS", "Android"],
    accent: "#6D28D9",
  },
  {
    icon: Database,
    number: "03",
    title: "Enterprise Systems",
    subtitle: "ERP · WMS · IMS",
    description:
      "Robust enterprise resource planning, warehouse management, and inventory management systems built to streamline your operations and eliminate inefficiency.",
    tags: ["ERP", "WMS", "IMS", "Workflow Automation"],
    accent: "#5B21B6",
  },
  {
    icon: Stethoscope,
    number: "04",
    title: "Clinic & Hospital",
    subtitle: "Healthcare Appointment System",
    description:
      "End-to-end appointment and patient management systems for clinics and hospitals. Reduce queues, improve care, and digitize your entire patient journey.",
    tags: ["Appointment Booking", "Patient Records", "Doctor Portal", "Queue System"],
    accent: "#4C1D95",
  },
  {
    icon: Sparkles,
    number: "05",
    title: "AI Beauty Analysis",
    subtitle: "AI-Powered Skin & Product Analysis",
    description:
      "Cutting-edge artificial intelligence that analyzes skin types, recommends beauty products, and personalizes the customer experience for beauty and skincare brands.",
    tags: ["Computer Vision", "Skin Analysis", "Product Matching", "Personalization"],
    accent: "#7C3AED",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(42,42,42,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(42,42,42,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div>
            <span className="section-label block mb-4">What We Do</span>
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
                Services
              </span>
            </h2>
          </div>
          <p
            className="lg:max-w-sm leading-relaxed"
            style={{ color: "#A1A1AA", fontSize: "15px" }}
          >
            We specialize in building high-quality digital products across
            five core domains — each one crafted with precision and purpose.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-px">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group relative"
                style={{
                  borderTop: "1px solid #1a1a1a",
                }}
              >
                <div
                  className="flex flex-col lg:flex-row lg:items-center gap-6 py-10 px-6 transition-all duration-500 cursor-pointer"
                  style={{ background: "transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(124,58,237,0.04)";
                    (e.currentTarget as HTMLElement).style.paddingLeft = "32px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.paddingLeft = "24px";
                  }}
                >
                  {/* Number */}
                  <span
                    className="font-bold shrink-0 w-16"
                    style={{
                      fontFamily: "var(--font-syne), sans-serif",
                      fontSize: "13px",
                      color: "#2a2a2a",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {service.number}
                  </span>

                  {/* Icon */}
                  <div
                    className="shrink-0 w-12 h-12 rounded-sm flex items-center justify-center transition-all duration-300"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                    }}
                  >
                    <Icon size={20} style={{ color: "#a78bfa" }} />
                  </div>

                  {/* Title */}
                  <div className="lg:w-64 shrink-0">
                    <h3
                      className="font-bold mb-1 transition-colors duration-300"
                      style={{
                        fontFamily: "var(--font-syne), sans-serif",
                        fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
                        color: "white",
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-xs tracking-wider"
                      style={{ color: "#7c3aed", textTransform: "uppercase" }}
                    >
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p
                    className="flex-1 leading-relaxed"
                    style={{ color: "#71717A", fontSize: "14px" }}
                  >
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 lg:w-64 shrink-0">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full"
                        style={{
                          background: "rgba(124,58,237,0.1)",
                          border: "1px solid rgba(124,58,237,0.2)",
                          color: "#a78bfa",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Arrow */}
                  <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowUpRight size={20} style={{ color: "#7c3aed" }} />
                  </div>
                </div>
              </div>
            );
          })}
          <div style={{ borderTop: "1px solid #1a1a1a" }} />
        </div>
      </div>
    </section>
  );
}

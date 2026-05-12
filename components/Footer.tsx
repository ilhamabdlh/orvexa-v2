"use client";

import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  Services: [
    "Web Commerce",
    "Mobile Apps",
    "Enterprise Systems",
    "Clinic Management",
    "AI Beauty Analysis",
  ],
  Company: ["About Us", "Our Process", "Portfolio", "Careers", "Contact"],
  Connect: ["Instagram", "LinkedIn", "GitHub", "Dribbble"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative"
      style={{ background: "#080808", borderTop: "1px solid #111111" }}
    >
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Brand col */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 mb-6">
              <div
                className="w-8 h-8 rounded-sm flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7c3aed, #5b21b6)" }}
              >
                <span
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: "var(--font-syne), sans-serif" }}
                >
                  O
                </span>
              </div>
              <span
                className="text-white font-bold text-xl tracking-tight"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                Orvexa
              </span>
            </a>

            <p
              className="leading-relaxed mb-8 max-w-xs"
              style={{ color: "#52525B", fontSize: "14px" }}
            >
              We build world-class digital products that drive real business
              growth. From idea to launch — and beyond.
            </p>

            {/* Tagline */}
            <div
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
              style={{
                border: "1px solid rgba(124,58,237,0.2)",
                background: "rgba(124,58,237,0.05)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
              <span
                className="text-xs font-semibold"
                style={{ color: "#7c3aed", letterSpacing: "0.1em", textTransform: "uppercase" }}
              >
                Open for Projects
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-semibold mb-6 tracking-widest"
                style={{ color: "#52525B", textTransform: "uppercase" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group flex items-center gap-1 text-sm transition-colors duration-200"
                      style={{ color: "#71717A" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#71717A";
                      }}
                    >
                      {link}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: "#7c3aed" }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: "1px solid #111111" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs"
            style={{ color: "#2a2a2a" }}
          >
            © {year} Orvexa. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs transition-colors duration-200"
                style={{ color: "#2a2a2a" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#52525B")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "#2a2a2a")
                }
              >
                {link}
              </a>
            ))}
          </div>

          <p
            className="text-xs"
            style={{ color: "#2a2a2a" }}
          >
            Built by Orvexa · Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}

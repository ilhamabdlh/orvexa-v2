"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(8, 8, 8, 0.9)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(42,42,42,0.8)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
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

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium tracking-wide transition-colors duration-200"
                style={{ color: "#A1A1AA", letterSpacing: "0.05em" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#ffffff")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "#A1A1AA")
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            className="text-sm font-semibold px-6 py-3 rounded-sm transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
              color: "white",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "12px",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(135deg, #6d28d9, #4c1d95)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(135deg, #7c3aed, #5b21b6)")
            }
          >
            Start a Project
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-8 pt-2"
          style={{ background: "rgba(8, 8, 8, 0.98)", borderBottom: "1px solid #2a2a2a" }}
        >
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-base font-medium"
                  style={{ color: "#A1A1AA" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="inline-block text-sm font-semibold px-6 py-3 rounded-sm"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                  color: "white",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontSize: "12px",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Start a Project
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

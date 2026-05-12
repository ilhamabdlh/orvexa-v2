"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      a: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.3,
          a: Math.random(),
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${p.a * 0.5})`;
        ctx.fill();
      });

      // draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${(1 - dist / 140) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrame = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", () => {
      resize();
      init();
    });

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Gradient orbs */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(91,33,182,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        {/* Label */}
        <div className="flex items-center justify-center mb-8">
          <div
            className="flex items-center gap-3 px-4 py-2 rounded-full"
            style={{
              border: "1px solid rgba(124, 58, 237, 0.4)",
              background: "rgba(124, 58, 237, 0.08)",
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            <span
              className="text-xs font-semibold tracking-widest text-violet-400"
              style={{ textTransform: "uppercase" }}
            >
              Software House — Est. 2024
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1
          className="font-bold leading-none tracking-tight mb-8"
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(3rem, 10vw, 9rem)",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(135deg, #ffffff 0%, #e2d9f3 40%, #a78bfa 70%, #7c3aed 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "block",
            }}
          >
            We Build
          </span>
          <span
            style={{
              background:
                "linear-gradient(135deg, #7c3aed 0%, #a78bfa 50%, #ffffff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "block",
            }}
          >
            Digital
          </span>
          <span
            style={{
              color: "rgba(255,255,255,0.12)",
              WebkitTextStroke: "1px rgba(167,139,250,0.4)",
              display: "block",
            }}
          >
            Excellence
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: "#A1A1AA", fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
        >
          From e-commerce platforms to enterprise systems, mobile apps to
          AI-powered solutions — Orvexa transforms your vision into
          world-class software that drives real growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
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
            Start a Project
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#portfolio"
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
            View Our Work
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-12 mt-20">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "30+", label: "Happy Clients" },
            { value: "5+", label: "Industries Served" },
            { value: "100%", label: "On-Time Delivery" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-bold mb-1"
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  background:
                    "linear-gradient(135deg, #ffffff, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs tracking-widest"
                style={{
                  color: "#52525B",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest" style={{ color: "#52525B", textTransform: "uppercase" }}>
          Scroll
        </span>
        <ChevronDown size={16} style={{ color: "#52525B" }} />
      </div>
    </section>
  );
}

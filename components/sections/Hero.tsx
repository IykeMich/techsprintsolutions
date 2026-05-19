"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const badges = [
  { label: "99.95% uptime", x: "-10%", y: "8%", delay: 0 },
  { label: "Sub-100ms p99", x: "92%", y: "18%", delay: 0.4 },
  { label: "AI-native", x: "-6%", y: "62%", delay: 0.8 },
  { label: "Zero-downtime deploy", x: "85%", y: "78%", delay: 1.2 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
    >
      {/* background grid + glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div
          className="absolute -top-32 left-1/2 h-[640px] w-[120%] -translate-x-1/2 opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 30%, color-mix(in srgb, var(--color-cyan) 18%, transparent) 0%, color-mix(in srgb, var(--color-amber) 8%, transparent) 40%, transparent 75%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night to-transparent" />
      </div>

      <Container className="relative z-10 pt-10 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Pill
                icon={
                  <svg viewBox="0 0 14 14" fill="none" className="h-full w-full">
                    <path
                      d="M7 1L2 8h4l-1 5 5-7H6l1-5z"
                      fill="currentColor"
                    />
                  </svg>
                }
                variant="cyan"
              >
                Engineering precision systems
              </Pill>
            </motion.div>

            <h1 className="text-hero-display mt-7 text-white">
              {["Engineering The", "Systems Behind", null].map((line, i) =>
                line ? (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: EASE,
                      delay: 0.15 + i * 0.12,
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ) : (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
                    className="block"
                  >
                    <span
                      className="bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, var(--color-cyan-glow) 0%, var(--color-cyan) 45%, var(--color-amber) 100%)",
                      }}
                    >
                      Modern Ambition.
                    </span>
                  </motion.span>
                ),
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.65 }}
              className="mt-7 max-w-xl text-body-lg text-slate-400"
            >
              We engineer software, intelligent systems, and infrastructure for
              companies that refuse average — built for scale, secured by
              default, delivered with precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button variant="primary" size="lg" href="#contact">
                Get Started <span aria-hidden="true">→</span>
              </Button>
              <Button variant="secondary" size="lg" href="#services">
                Explore Services
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}
              className="mt-12"
            >
              <p className="text-meta text-slate-500">
                Trusted by industry-leading teams
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[0.78rem] uppercase tracking-[0.18em] text-slate-500">
                <span>AWS</span>
                <span className="text-slate-600">·</span>
                <span>AZURE</span>
                <span className="text-slate-600">·</span>
                <span>GCP</span>
                <span className="text-slate-600">·</span>
                <span>VERCEL</span>
                <span className="text-slate-600">·</span>
                <span>KUBERNETES</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: hero image + floating badges */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="relative mx-auto aspect-square w-full max-w-[520px]"
            >
              {/* glow blob behind */}
              <div
                aria-hidden="true"
                className="absolute inset-[-15%] -z-10 blur-3xl"
                style={{
                  background:
                    "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--color-cyan) 32%, transparent) 0%, color-mix(in srgb, var(--color-amber) 14%, transparent) 40%, transparent 70%)",
                }}
              />

              {/* outer ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-cyan/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full border border-cyan/10"
              />

              {/* image with fallback gradient bg */}
              <div
                className="absolute inset-10 overflow-hidden rounded-full border border-cyan/30 glow-cyan"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in srgb, var(--color-cyan) 25%, transparent), color-mix(in srgb, var(--color-amber) 15%, transparent))",
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80&auto=format&fit=crop"
                  alt="Abstract engineered systems composition"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 80vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(60% 60% at 50% 50%, transparent 0%, color-mix(in srgb, var(--color-night) 40%, transparent) 100%)",
                  }}
                />
              </div>

              {/* floating badges */}
              {badges.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 1.2 + i * 0.15 }}
                  className="absolute"
                  style={{ left: b.x, top: b.y }}
                >
                  <motion.div
                    animate={{ y: [-6, 6, -6] }}
                    transition={{
                      duration: 4 + i * 0.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: b.delay,
                    }}
                  >
                    <Pill variant={i % 2 ? "amber" : "cyan"}>{b.label}</Pill>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

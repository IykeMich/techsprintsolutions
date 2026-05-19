"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { cn } from "@/components/lib/cn";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Case Studies" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [shrunk, setShrunk] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setShrunk(v > 40);
  });

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500",
          shrunk
            ? "border-b border-night-border bg-night/80 backdrop-blur-xl shadow-[0_1px_0_0_color-mix(in_srgb,var(--color-cyan)_6%,transparent)]"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <motion.div
          animate={{ height: shrunk ? 64 : 80 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 md:px-8 lg:px-12"
        >
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[0.9rem] font-medium text-slate-400 transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-0 bg-cyan transition-all duration-500 ease-[var(--ease-snap)] group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Button variant="primary" size="md" href="#contact">
              Get Started <span aria-hidden="true">→</span>
            </Button>
          </div>

          {/* mobile toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-night-border bg-night-card text-white md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-300",
                  open && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 bottom-0 h-[2px] w-full bg-current transition-transform duration-300",
                  open && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </motion.div>
      </motion.header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-night/95 backdrop-blur-md md:hidden"
            onClick={() => setOpen(false)}
          >
            <div className="flex h-full flex-col items-center justify-center gap-8 px-6 pt-20">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-display font-semibold text-white"
                >
                  {link.label}
                </a>
              ))}
              <Button variant="primary" size="lg" href="#contact">
                Get Started <span aria-hidden="true">→</span>
              </Button>
              <div className="mt-4">
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* spacer so content isn't hidden under fixed nav */}
      <div aria-hidden="true" className="h-20" />
    </>
  );
}

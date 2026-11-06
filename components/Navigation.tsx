"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/app/theme-context";

const navLinks = [
  { label: "Programs",   href: "#programs" },
  { label: "Ecosystem",  href: "#ecosystem" },
  { label: "The Space",  href: "#the-space" },
  { label: "Team",       href: "#team" },
  { label: "FAQ",        href: "#faq" },
];

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { meta } = useTheme();
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const measure = () => {
      document.documentElement.style.setProperty("--nav-h", `${el.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const root = menuRef.current;
    root?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (!root) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...root.querySelectorAll<HTMLElement>("a, button")];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        ref={navRef}
        aria-label="Primary"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed left-0 right-0 z-50 transition-all duration-300"
        style={{
          top: "var(--announce-h, 0px)",
          background: scrolled ? "var(--bg-nav)" : `${meta.accent}04`,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: `1px solid ${scrolled ? "var(--border-accent)" : "var(--border-subtle)"}`,
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.15)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3 md:h-24 md:flex-row md:items-center md:justify-between md:gap-4 md:px-6 md:py-0">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 shrink-0 group">
            <Image
              src="/csst-logo.png"
              alt="Colorado Springs School of Technology"
              width={320} height={76}
              className="h-14 w-auto object-contain md:h-[72px]"
              priority
            />
            <div className="hidden xl:block pl-4" style={{ borderLeft: "1px solid var(--border-accent)" }}>
              <div className="text-xs font-medium leading-snug whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
                The only Colorado Springs School
              </div>
              <div className="text-sm font-semibold leading-snug whitespace-nowrap" style={{ color: "var(--text-primary)" }}>
                building&nbsp;<span style={{ color: "var(--accent)" }}>Future Ready Students</span>
              </div>
            </div>
          </Link>

          {/* Right cluster */}
          <div className="flex w-full items-center gap-2 sm:gap-3 md:w-auto">
            <Link
              href="/tour"
              className="flex flex-1 md:flex-none items-center justify-center min-h-11 px-3 sm:px-5 py-3 rounded-xl text-sm sm:text-base font-bold border"
              style={{ borderColor: "var(--border-strong)", color: "var(--accent)", background: "var(--bg-card)" }}
            >
              <span className="sm:hidden">Tour</span>
              <span className="hidden sm:inline">Schedule a Tour</span>
            </Link>
            <Link
              href="/apply"
              className="flex flex-1 md:flex-none items-center justify-center gap-1.5 min-h-11 px-3 sm:px-6 py-3 rounded-xl text-sm sm:text-base font-bold tracking-wide"
              style={{
                background: "var(--accent)",
                color: "var(--on-accent)",
                boxShadow: `0 0 20px rgba(var(--accent-rgb), 0.3)`,
              }}
            >
              <span className="sm:hidden">Apply</span>
              <span className="hidden sm:inline">Apply Now — Free</span>
              <ChevronRight className="w-4 h-4 hidden sm:block" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl border"
              style={{ borderColor: "var(--border-accent)", color: "var(--accent)", background: "var(--bg-card)" }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="site-menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              ref={menuRef}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 flex flex-col"
              style={{ background: "var(--bg-card)", borderLeft: "1px solid var(--border-accent)" }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <Image src="/csst-logo.png" alt="" width={180} height={44} className="h-11 w-auto" />
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); menuButtonRef.current?.focus(); }}
                  className="w-11 h-11 flex items-center justify-center rounded-lg border"
                  style={{ borderColor: "var(--border-accent)", color: "var(--accent)" }}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <nav aria-label="Page sections" className="flex-1 p-6 space-y-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div key={link.href} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200"
                      style={{ color: "var(--text-muted)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = `${meta.accent}10`; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-primary)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)"; }}
                    >
                      <span className="text-sm font-medium">{link.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-40" style={{ color: "var(--accent)" }} />
                    </a>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

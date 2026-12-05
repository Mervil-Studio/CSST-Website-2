"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import announcements from "@/data/announcements.json";
import events from "@/data/events.json";

const STORAGE_KEY = "csst-seen-announcements";

type Announcement = {
  id: string;
  text: string;
  headline?: string;
  detail?: string;
  link?: string;
  linkLabel?: string;
  expires?: string;
};

type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
};

function upcomingEvents(): EventItem[] {
  const now = new Date();
  return (events as EventItem[]).filter(
    (event) => new Date(event.date + "T23:59:59") >= now
  );
}

function formatShortDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: d.getDate(),
  };
}

function getActive(): Announcement[] {
  const now = new Date();
  return (announcements as Announcement[]).filter((a) =>
    !a.expires || new Date(a.expires) >= now
  );
}

// ── CSST Rockets mascot — rocket with person silhouette, matches school icon ─
function RocketIcon({ size = 80 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      fill="currentColor"
      aria-hidden
    >
      {/* Nose cone */}
      <path d="M50 2 C38 2 26 18 22 36 L78 36 C74 18 62 2 50 2Z" />
      {/* Main body */}
      <rect x="22" y="34" width="56" height="40" rx="4" />
      {/* Person silhouette inside body */}
      <g fill="white" opacity="0.35">
        {/* Head */}
        <circle cx="50" cy="46" r="6" />
        {/* Arms spread */}
        <rect x="30" y="52" width="40" height="5" rx="2.5" />
        {/* Torso */}
        <rect x="44" y="52" width="12" height="14" rx="3" />
        {/* Legs */}
        <rect x="42" y="64" width="6" height="8" rx="2" />
        <rect x="52" y="64" width="6" height="8" rx="2" />
      </g>
      {/* Left fin */}
      <path d="M22 58 L6 76 L22 74Z" />
      {/* Right fin */}
      <path d="M78 58 L94 76 L78 74Z" />
      {/* Nozzle */}
      <rect x="36" y="74" width="28" height="8" rx="3" />
      {/* Exhaust flame outer */}
      <path d="M40 82 C36 90 32 102 50 108 C68 102 64 90 60 82Z" opacity="0.55" />
      {/* Exhaust flame inner */}
      <path d="M44 82 C42 91 44 100 50 104 C56 100 58 91 56 82Z" opacity="0.8" />
    </svg>
  );
}

// ── Exhaust particles ───────────────────────────────────────────────────────
function ExhaustParticles({ active }: { active: boolean }) {
  const particles = Array.from({ length: 9 }, (_, i) => i);

  return (
    <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: -2, width: 1, height: 1 }}>
      {particles.map((i) => {
        const xSpread = (i - 4) * 5;
        const duration = 0.55 + (i % 3) * 0.12;
        const delay    = (i % 4) * 0.08;
        const size     = i % 3 === 0 ? 5 : i % 3 === 1 ? 3 : 2;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: -size / 2,
              top: -size / 2,
              background: i % 2 === 0 ? "var(--accent)" : "#fff",
              opacity: 0,
            }}
            animate={active ? {
              y:       [0, 28 + i * 4],
              x:       [0, xSpread],
              opacity: [0.9, 0],
              scale:   [1, 0.2],
            } : {}}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function AnnouncementModal() {
  const [seen, setSeen]       = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [closed, setClosed]   = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setSeen(stored);
    } catch { /* ignore */ }
  }, []);

  const active = mounted ? getActive().filter((a) => !seen.includes(a.id)) : [];
  const item   = active[0] ?? null;
  const nights = item ? upcomingEvents() : [];
  const show   = mounted && !!item && !closed;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!show) return;
    const root = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    root?.querySelector<HTMLElement>("[data-initial-focus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (!root) return;
      if (e.key === "Escape") {
        e.preventDefault();
        root.querySelector<HTMLButtonElement>("[data-close-announcement]")?.click();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...root.querySelectorAll<HTMLElement>("button, a[href]")];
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
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [show]);

  const dismiss = () => {
    if (!item) return;
    setClosed(true);
    const next = [...seen, item.id];
    setSeen(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    window.dispatchEvent(new Event("csst-announcements-updated"));
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm"
            onClick={dismiss}
          />

          {/* Card wrapper — rocket launches from below this */}
          <div className="fixed inset-0 z-[71] flex items-center justify-center px-4 pointer-events-none">
            <div className="relative pointer-events-auto" style={{ maxWidth: 480, width: "100%" }}>

              {/* ── Rocket ── */}
              <motion.div
                key="rocket"
                initial={{ y: 180, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -120, opacity: 0 }}
                transition={{
                  y:       { type: "spring", stiffness: 220, damping: 18, delay: 0.15 },
                  opacity: { duration: 0.2, delay: 0.15 },
                }}
                className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
                style={{ top: -88, zIndex: 2 }}
              >
                <div style={{ filter: `drop-shadow(0 0 12px rgba(var(--accent-rgb), 0.6)) drop-shadow(0 0 28px rgba(var(--accent-rgb), 0.3))` }}>
                  <RocketIcon size={80} />
                </div>
                <ExhaustParticles active />
              </motion.div>

              {/* ── Card ── */}
              <motion.div
                key="card"
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="announcement-title"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl overflow-x-hidden overflow-y-auto pt-20 px-6 pb-7 sm:px-8"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-accent)",
                  maxHeight: "min(720px, calc(100vh - 7rem))",
                  boxShadow: `0 0 0 1px rgba(var(--accent-rgb),0.06),
                              0 8px 40px rgba(0,0,0,0.28),
                              0 0 60px rgba(var(--accent-rgb),0.12)`,
                }}
              >
                {/* Glow behind rocket landing spot */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-16 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse, rgba(var(--accent-rgb),0.18) 0%, transparent 70%)" }}
                />

                {/* Dismiss button */}
                <button
                  type="button"
                  data-close-announcement
                  onClick={dismiss}
                  aria-label="Close announcement"
                  className="absolute top-4 right-4 rounded-full w-11 h-11 flex items-center justify-center"
                  style={{ color: "var(--text-primary)" }}
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.5 }}
                  className="text-center"
                >
                  <p
                    className="text-[10px] font-bold tracking-[0.28em] uppercase mb-3"
                    style={{ color: "var(--accent)" }}
                  >
                    Upcoming Info Nights
                  </p>
                  <p
                    id="announcement-title"
                    className="font-display text-xl md:text-2xl font-black leading-snug"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.headline ?? item.text}
                  </p>
                  {item.detail && (
                    <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      {item.detail}
                    </p>
                  )}

                  {nights.length > 0 && (
                    <ul className="mt-5 flex flex-col gap-2 text-left" aria-label="Upcoming information nights">
                      {nights.map((event) => {
                        const { month, day } = formatShortDate(event.date);
                        return (
                          <li
                            key={event.id}
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5"
                            style={{
                              background: "rgba(var(--accent-rgb), 0.08)",
                              border: "1px solid var(--border-accent)",
                            }}
                          >
                            <div className="shrink-0 w-12 text-center">
                              <div className="text-[10px] font-bold tracking-widest" style={{ color: "var(--accent)" }}>
                                {month}
                              </div>
                              <div className="font-display text-lg font-black leading-none" style={{ color: "var(--text-primary)" }}>
                                {day}
                              </div>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold leading-tight" style={{ color: "var(--text-primary)" }}>
                                {event.title}
                              </p>
                              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                                {event.time}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </motion.div>

                {/* CTA + countdown */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col items-center gap-4 mt-6"
                >
                  {item.link ? (
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <Link
                        href={item.link}
                        onClick={dismiss}
                        className="px-6 py-2.5 rounded-xl text-sm font-bold min-h-11 whitespace-nowrap shrink-0"
                        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
                      >
                        {item.linkLabel ?? "Learn More"} →
                      </Link>
                      <button
                        type="button"
                        data-initial-focus
                        onClick={dismiss}
                        className="px-4 py-2.5 rounded-xl text-sm font-medium border min-h-11 whitespace-nowrap shrink-0"
                        style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
                      >
                        Got it
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      data-initial-focus
                      data-close-announcement
                      onClick={dismiss}
                      className="px-7 py-2.5 rounded-xl text-sm font-bold min-h-11"
                      style={{ background: "var(--accent)", color: "var(--on-accent)" }}
                    >
                      Got it
                    </button>
                  )}
                </motion.div>
              </motion.div>

            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

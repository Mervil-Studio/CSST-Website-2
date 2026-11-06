"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Rocket, Shield, Lightbulb, Star, Eye } from "lucide-react";
import { useTheme, themes, type Theme } from "@/app/theme-context";
import { useA11y } from "@/app/a11y-context";

const TRACK_ICONS: Record<Theme, React.ElementType> = {
  aerospace:        Rocket,
  cyber:            Shield,
  entrepreneurship: Lightbulb,
  leadership:       Star,
};

export default function ThemeSelectorSection() {
  const { theme, setTheme } = useTheme();
  const { on: a11yOn, setOn: setA11y } = useA11y();
  const barRef = useRef<HTMLDivElement>(null);
  const [barHeight, setBarHeight] = useState(64);
  const [navHeight, setNavHeight] = useState(96);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const measure = () => {
      const nav = document.querySelector("nav");
      const navH = nav ? nav.offsetHeight : 96;
      const next = el.offsetHeight;
      setNavHeight(navH);
      setBarHeight(next);
      document.documentElement.style.setProperty("--nav-h", `${navH}px`);
      document.documentElement.style.setProperty("--chrome-h", `${navH + next}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    const nav = document.querySelector("nav");
    if (nav) observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Spacer — matches the fixed nav plus the wrapping view bar */}
      <div style={{ height: `calc(var(--announce-h, 0px) + ${navHeight}px + ${barHeight}px)` }} aria-hidden />

      {/* Fixed bar — sits immediately below the fixed nav */}
      <div
        ref={barRef}
        id="pathway"
        className="fixed left-0 right-0 z-40"
        style={{
          top: "calc(var(--announce-h, 0px) + var(--nav-h, 96px))",
          background: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-6 lg:py-2 lg:min-h-16">
          {/* Copy */}
          <div className="flex-shrink-0 hidden lg:block">
            <p className="text-[9px] font-bold tracking-[0.28em] uppercase leading-none mb-0.5"
              style={{ color: `rgba(var(--accent-rgb), 0.55)` }}>
              A school journey like none other
            </p>
            <p className="text-xs font-semibold leading-none"
              style={{ color: "var(--text-muted)" }}>
              Choose how your CSST experience looks and feels.
            </p>
          </div>

          {/* Pathway pills — wrap on small screens so every choice stays on screen */}
          <div className="grid grid-cols-2 gap-2 w-full lg:flex lg:w-auto lg:items-center lg:justify-end" role="group" aria-label="Choose a view">
            {themes.map((t, i) => {
              const Icon = TRACK_ICONS[t.id];
              const active = theme === t.id && !a11yOn;
              return (
                <motion.button
                  key={t.id}
                  onClick={() => { setTheme(t.id as Theme); setA11y(false); }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1.5 min-h-11 px-3 py-2 rounded-lg border text-sm font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    borderColor: active ? `${t.accent}55` : "var(--border-subtle)",
                    background:  active ? `${t.accent}15` : "var(--bg-card)",
                    color:       active ? "var(--text-primary)" : "var(--text-muted)",
                    boxShadow:   active ? `0 0 12px ${t.accent}18` : "none",
                  }}
                  aria-pressed={active}
                  title={t.pathway}
                >
                  <Icon
                    className="w-4 h-4 flex-shrink-0"
                    strokeWidth={active ? 2 : 1.6}
                    style={{ color: active ? t.accent : "var(--text-muted)" }}
                  />
                  <span>{t.label}</span>
                </motion.button>
              );
            })}
            <motion.button
              type="button"
              onClick={() => setA11y(!a11yOn)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="col-span-2 lg:col-span-1 flex items-center justify-center gap-1.5 min-h-11 px-3 py-2 rounded-lg border text-sm font-semibold"
              style={{
                borderColor: a11yOn ? "#0C4A6E" : "var(--border-subtle)",
                background: a11yOn ? "#0C4A6E" : "var(--bg-card)",
                color: a11yOn ? "#ffffff" : "var(--text-muted)",
              }}
              aria-pressed={a11yOn}
              title="Higher contrast, larger type, and less motion"
            >
              <Eye className="w-4 h-4 flex-shrink-0" strokeWidth={a11yOn ? 2 : 1.6} />
              <span>Accessibility</span>
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
}

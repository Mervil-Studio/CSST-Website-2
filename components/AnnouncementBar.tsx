"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { X, Megaphone } from "lucide-react";
import announcements from "@/data/announcements.json";

// Shared storage key with AnnouncementModal — bar shows only after modal is seen
const STORAGE_KEY = "csst-seen-announcements";

type Announcement = {
  id: string;
  text: string;
  link?: string;
  linkLabel?: string;
  expires?: string;
};

function getActive(): Announcement[] {
  const now = new Date();
  return (announcements as Announcement[]).filter((a) =>
    !a.expires || new Date(a.expires) >= now
  );
}

export default function AnnouncementBar() {
  const [seen, setSeen]       = useState<string[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      try {
        // "seen" = acknowledged via modal; "dismissed" = X'd out of the bar too
        setSeen(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
        setDismissed(JSON.parse(localStorage.getItem("csst-dismissed-bar") || "[]"));
      } catch { /* ignore */ }
    };
    setMounted(true);
    read();
    window.addEventListener("csst-announcements-updated", read);
    return () => window.removeEventListener("csst-announcements-updated", read);
  }, []);

  // Bar shows only for announcements the user has already seen in the modal
  const isVisible = mounted &&
    getActive().some((a) => seen.includes(a.id) && !dismissed.includes(a.id));

  useEffect(() => {
    const el = barRef.current;
    if (!isVisible || !el) {
      document.documentElement.style.setProperty("--announce-h", "0px");
      return;
    }
    const measure = () => {
      document.documentElement.style.setProperty("--announce-h", `${el.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  const dismiss = (id: string) => {
    const next = [...dismissed, id];
    setDismissed(next);
    try { localStorage.setItem("csst-dismissed-bar", JSON.stringify(next)); } catch { /* ignore */ }
  };

  if (!mounted || !isVisible) return null;

  const item = getActive().find((a) => seen.includes(a.id) && !dismissed.includes(a.id));
  if (!item) return null;

  return (
    <div
      ref={barRef}
      className="fixed left-0 right-0 z-[60] flex items-center justify-center gap-3 px-4 py-2 text-sm font-medium"
      style={{
        top: 0,
        minHeight: 44,
        background: "var(--accent)",
        color: "var(--on-accent)",
      }}
    >
      <Megaphone className="w-4 h-4 shrink-0" aria-hidden />

      <p className="text-center leading-snug">
        {item.text}
        {item.link && (
          <Link
            href={item.link}
            className="ml-2 underline underline-offset-2 font-bold"
          >
            {item.linkLabel ?? "Learn more"} →
          </Link>
        )}
      </p>

      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => dismiss(item.id)}
        className="ml-2 shrink-0 rounded-full w-11 h-11 flex items-center justify-center"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

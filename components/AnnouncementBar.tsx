"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Megaphone } from "lucide-react";
import announcements from "@/data/announcements.json";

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
  const barRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const item = getActive()[0];
  const isVisible = mounted && !!item;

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
    return () => {
      observer.disconnect();
      document.documentElement.style.setProperty("--announce-h", "0px");
    };
  }, [isVisible]);

  if (!isVisible || !item) return null;

  return (
    <div
      ref={barRef}
      role="region"
      aria-label="Upcoming event"
      className="fixed left-0 right-0 z-[60] flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium"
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
    </div>
  );
}

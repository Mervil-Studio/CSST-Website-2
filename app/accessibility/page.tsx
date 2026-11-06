import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import AccessibilityToggle from "@/components/AccessibilityToggle";
import { tourContact } from "@/lib/contacts";

export const metadata: Metadata = {
  title: "Accessibility — Colorado Springs School of Technology",
  description:
    "Turn on the CSST accessibility view, or contact Ashley Wensch for the same information in another format.",
};

export default function AccessibilityPage() {
  return (
    <div className="a11y-page min-h-screen" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl h-[72px] flex items-center px-6"
        style={{ background: "var(--bg-nav)", borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div className="max-w-3xl mx-auto w-full flex items-center justify-between">
          <Link href="/">
            <Image src="/csst-logo.png" alt="Colorado Springs School of Technology" width={120} height={28} className="h-8 w-auto object-contain" />
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Back to site
          </Link>
        </div>
      </header>

      <main id="main" className="pt-[72px] pb-24">
        <div className="max-w-3xl mx-auto px-6 py-14">
          <p className="text-sm font-bold tracking-[0.18em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            Accessibility
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black leading-tight mb-4">
            Accessibility view
          </h1>
          <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
            Colorado Springs School of Technology aims to meet WCAG 2.1 Level AA, the standard
            District 11 and Colorado public schools are held to. The four pathway looks stay as they
            are. This view replaces color and type for your visit only: higher contrast, larger text,
            a plainer font, a visible focus ring, and less motion.
          </p>

          <AccessibilityToggle prominent />

          <h2 className="font-display text-2xl font-black mt-14 mb-3">Ask for another format</h2>
          <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
            If a page, form, or file is still hard to use, contact Ashley Wensch. She can provide
            the same information another way, including help scheduling a tour.
          </p>

          <address
            className="not-italic rounded-2xl border p-6 space-y-1 text-base"
            style={{ background: "var(--bg-card)", borderColor: "var(--border-accent)" }}
          >
            <p className="font-bold">{tourContact.name}</p>
            <p style={{ color: "var(--text-muted)" }}>{tourContact.title}</p>
            <p className="pt-3">{tourContact.school}</p>
            <p>{tourContact.street}</p>
            <p>{tourContact.city}</p>
            <p className="pt-3">
              <a href={tourContact.phoneHref} className="underline underline-offset-2 font-semibold">
                {tourContact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${tourContact.email}`} className="underline underline-offset-2 font-semibold">
                {tourContact.email}
              </a>
            </p>
          </address>

          <p className="mt-8">
            <Link href="/tour" className="font-bold underline underline-offset-2" style={{ color: "var(--accent)" }}>
              Schedule a tour
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

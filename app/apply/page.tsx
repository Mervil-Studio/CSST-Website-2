"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe9_yg6SAHAB_xwa81WYJzoBVBtALjPgZonzZg3JX7qLmBXDw/viewform";
const FORM_EMBED = `${FORM_URL}?embedded=true`;

const L = {
  bg: "#F4FDFF",
  bgCard: "#FFFFFF",
  nav: "rgba(244, 253, 255, 0.97)",
  textPrimary: "#0C2027",
  textMuted: "#1C5068",
  textFaint: "#1C5068",
  accent: "#0D6E88",
  accentRgb: "13, 110, 136",
  border: "rgba(8, 145, 178, 0.12)",
};

export default function ApplyPage() {
  return (
    <div className="min-h-screen" style={{ background: L.bg, color: L.textPrimary }}>
      <div
        className="fixed top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${L.accentRgb},0.06) 0%, transparent 70%)` }}
      />
      <div
        className="fixed bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${L.accentRgb},0.04) 0%, transparent 70%)` }}
      />

      <header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl h-[72px] flex items-center px-6"
        style={{ background: L.nav, borderBottom: `1px solid ${L.border}` }}
      >
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/csst-logo.png" alt="CSST" width={120} height={28} className="h-8 w-auto object-contain" />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-xs transition-colors"
            style={{ color: L.textMuted }}
            onMouseEnter={(e) => (e.currentTarget.style.color = L.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.color = L.textMuted)}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to site
          </Link>
        </div>
      </header>

      <main id="main" className="pt-[72px] pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="py-14 pb-8">
            <div
              className="inline-flex items-center gap-2 mb-5 text-xs font-medium tracking-[0.25em] uppercase"
              style={{ color: L.accent }}
            >
              <span className="w-8 h-px" style={{ background: L.accent }} />
              2027–2028 Enrollment
            </div>
            <h1
              className="font-display text-4xl md:text-5xl font-black leading-tight mb-3"
              style={{ color: L.textPrimary }}
            >
              Interest form.
              <br />
              <span style={{ color: L.accent }}>100% Tuition Free.</span>
            </h1>
            <p className="text-sm max-w-xl" style={{ color: L.textMuted }}>
              Tell us about your student for the 2027–2028 school year. Submitting this form does not
              guarantee enrollment — it is the first step. The admissions team will contact you with next steps.
            </p>
            <p className="text-sm max-w-xl mt-4" style={{ color: L.textPrimary }}>
              If the form is hard to use, apply by phone or email instead.{" "}
              <a href="tel:7193284600" className="underline font-semibold" style={{ color: L.accent }}>719-328-4600</a>
              {" · "}
              <a href="mailto:DARIN.SMITH@d11.org" className="underline font-semibold" style={{ color: L.accent }}>DARIN.SMITH@d11.org</a>
            </p>
          </div>

          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: L.bgCard,
              border: `1px solid ${L.border}`,
              boxShadow: `0 4px 24px rgba(${L.accentRgb},0.07)`,
            }}
          >
            <iframe
              src={FORM_EMBED}
              title="CSST interest form for the 2027–2028 school year"
              width="640"
              height="3237"
              className="w-full border-0"
              style={{ minHeight: 3237 }}
            >
              Loading…
            </iframe>
          </div>

          <p className="text-sm text-center mt-6 leading-relaxed" style={{ color: L.textMuted }}>
            Your response is submitted directly to CSST Admissions.{" "}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-2"
              style={{ color: L.accent }}
            >
              Open the form in a new tab
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}

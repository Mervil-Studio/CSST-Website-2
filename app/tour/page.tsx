import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { tourContact } from "@/lib/contacts";

const TOUR_FORM_URL =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=FjejtSMeM0u6mmGKVudqGNHsfezh9fJJnO0rXbeSke9UOVBKRE5NT0xVMTdCVzhGR1dIS1ZWNkQzSC4u";

export const metadata: Metadata = {
  title: "Schedule a tour — Colorado Springs School of Technology",
  description: "Request a tour of Colorado Springs School of Technology.",
};

export default function TourPage() {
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
            Visit CSST
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black leading-tight mb-4">
            Schedule a tour
          </h1>
          <p className="text-base leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
            Are you considering CSST for your student? Request a tour and we will help you see whether this is the right school.
          </p>
          <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
            This form is for families not yet enrolled. Families with students already at CSST will have a separate chance to visit.
          </p>

          <a
            href={TOUR_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold tracking-wide"
            style={{ background: "var(--accent)", color: "var(--bg-primary)" }}
          >
            Open the tour form
            <ExternalLink className="w-4 h-4" aria-hidden />
          </a>
          <p className="text-sm leading-relaxed mt-4 mb-2" style={{ color: "var(--text-muted)" }}>
            The form opens in a new tab. If it asks you to sign in, use a Microsoft or school account, or call the office and we will take the request.
          </p>

          <address className="not-italic mt-10 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            <p className="font-bold" style={{ color: "var(--text-primary)" }}>{tourContact.name}</p>
            <p>{tourContact.title}</p>
            <p className="pt-2">{tourContact.school}</p>
            <p>{tourContact.street}</p>
            <p>{tourContact.city}</p>
            <p className="pt-2">
              <a href={tourContact.phoneHref} className="underline underline-offset-2" style={{ color: "var(--text-primary)" }}>
                {tourContact.phone}
              </a>
              {" · "}
              <a href={`mailto:${tourContact.email}`} className="underline underline-offset-2" style={{ color: "var(--text-primary)" }}>
                {tourContact.email}
              </a>
            </p>
          </address>
        </div>
      </main>
    </div>
  );
}

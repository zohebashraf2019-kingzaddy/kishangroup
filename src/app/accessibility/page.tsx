import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility", alternates: { canonical: "/accessibility" } };

export default function Accessibility() {
  return (
    <LegalPage title="Accessibility" updated="December 2026">
      <p>The Kishan Group is committed to making this website usable by everyone. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA.</p>
      <h2>What we’ve done</h2>
      <p>The site supports keyboard navigation, uses semantic headings and labels, provides text alternatives for images, maintains strong color contrast, and respects your device’s reduced-motion setting by minimizing animation.</p>
      <h2>Hotel accessibility</h2>
      <p>For accessible room features and property-specific accommodations, please use the official brand website linked from each property page, or contact the hotel directly.</p>
      <h2>Feedback</h2>
      <p>If you encounter a barrier on this website, call us at <a href={site.phoneHref}>{site.phone}</a> and we will help and work to fix it.</p>
    </LegalPage>
  );
}

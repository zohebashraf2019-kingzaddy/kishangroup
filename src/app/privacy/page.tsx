import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>The Kishan Group (“we”, “us”) respects your privacy. This policy explains what information this website collects and how it is used.</p>
      <h2>Information you provide</h2>
      <p>When you submit an inquiry or employment application, we collect the details you enter — such as your name, contact information, employment history and any files you attach. We use this information only to respond to your inquiry or evaluate your application. We do not collect Social Security Numbers through this website.</p>
      <h2>How submissions are handled</h2>
      <p>Form submissions are transmitted over an encrypted connection and delivered by email to authorized members of our team. We do not sell personal information.</p>
      <h2>Hotel reservations</h2>
      <p>Reservation links take you to the official websites of our brand partners. Their privacy policies govern any information you provide there.</p>
      <h2>Cookies and analytics</h2>
      <p>This website may use privacy-respecting analytics to understand overall traffic. Analytics data is aggregated and is not used to identify you.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: call {site.phone} or write to {site.name}, {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}.</p>
    </LegalPage>
  );
}

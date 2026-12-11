import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Information only</h2>
      <p>Content on this website is provided for general information about The Kishan Group. Property details, availability and brand affiliations may change without notice.</p>
      <h2>No offer of securities</h2>
      <p>The Kishan Group is a privately held company. Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security or investment product.</p>
      <h2>Third-party websites</h2>
      <p>Links to brand and reservation websites are provided for convenience. We are not responsible for their content, availability or terms.</p>
      <h2>Trademarks</h2>
      <p>Hotel brand names are trademarks of their respective owners and are used to identify franchise and management relationships. The Kishan Group name and logo are the property of The Kishan Group.</p>
      <h2>Employment applications</h2>
      <p>Submitting an application does not create an offer or contract of employment. The Kishan Group is an Equal Opportunity Employer.</p>
    </LegalPage>
  );
}

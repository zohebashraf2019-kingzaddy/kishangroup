"use client";

import Link from "next/link";
import { useState } from "react";

type Row = { slug: string; name: string; city: string; state: string; category: string; status: string; flag?: string; officialUrl?: string };

const sections = [
  "Overview",
  "Properties",
  "Careers",
  "Applications",
  "Inquiries",
  "Leadership",
  "Announcements",
  "Contact & SEO",
  "Users & Roles",
] as const;
type Section = (typeof sections)[number];

/**
 * DEMONSTRATION ONLY — no backend is connected. Nothing here reads or writes real data.
 * Production plan: Supabase Auth (email + MFA), Postgres with row-level security,
 * role-based access (Owner / Editor / HR / Viewer), server-side authorization on every
 * route and action, and storage buckets for property photography and résumés.
 */
export function AdminPreview({ properties }: { properties: Row[] }) {
  const [tab, setTab] = useState<Section>("Overview");

  return (
    <div className="min-h-svh bg-[#f3f1ec] text-charcoal">
      <div className="sticky top-0 z-30 bg-gold px-6 py-2.5 text-center text-xs font-semibold tracking-[0.14em] text-navy uppercase">
        Preview — demonstration dashboard. Not connected to a database; no changes are saved.
      </div>
      <div className="flex">
        <aside className="sticky top-9 hidden h-[calc(100svh-2.25rem)] w-64 shrink-0 flex-col bg-navy p-6 text-ivory md:flex">
          <Link href="/" className="font-serif text-xl tracking-[0.12em] uppercase">Kishan Group</Link>
          <p className="mt-1 text-[0.55rem] tracking-[0.3em] text-gold uppercase">Admin</p>
          <nav className="mt-10 flex-1" aria-label="Admin">
            <ul className="space-y-1">
              {sections.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => setTab(s)}
                    aria-current={tab === s ? "page" : undefined}
                    className={`w-full px-3 py-2.5 text-left text-sm transition-colors ${tab === s ? "bg-ivory/10 text-gold" : "text-ivory/70 hover:text-ivory"}`}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs text-ivory/40">Signed in as Demo Owner</p>
        </aside>

        <main className="flex-1 p-6 md:p-10">
          <select value={tab} onChange={(e) => setTab(e.target.value as Section)} className="field mb-8 md:hidden" aria-label="Section">
            {sections.map((s) => <option key={s}>{s}</option>)}
          </select>

          <h1 className="font-serif text-4xl text-navy">{tab}</h1>

          {tab === "Overview" && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["Published properties", String(properties.length)],
                ["Open positions", "0"],
                ["New applications", "—"],
                ["New inquiries", "—"],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-6">
                  <p className="field-label">{k}</p>
                  <p className="mt-3 font-serif text-5xl text-navy">{v}</p>
                </div>
              ))}
              <div className="bg-white p-6 sm:col-span-2 xl:col-span-4">
                <p className="field-label">Website analytics</p>
                <p className="mt-3 text-sm text-charcoal/60">Connect Google Analytics 4 or Vercel Analytics to display traffic here.</p>
              </div>
            </div>
          )}

          {tab === "Properties" && (
            <div className="mt-8 overflow-x-auto bg-white">
              <div className="flex items-center justify-between border-b border-charcoal/10 p-4">
                <p className="text-sm text-charcoal/60">{properties.length} properties</p>
                <button type="button" disabled className="btn btn-dark !py-2.5 opacity-50">+ Add Property</button>
              </div>
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="text-[0.6rem] tracking-[0.2em] text-charcoal/50 uppercase">
                  <tr>
                    <th className="p-4">Property</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Brand</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Booking link</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((p) => (
                    <tr key={p.slug} className="border-t border-charcoal/10">
                      <td className="p-4 font-medium text-navy">{p.name}</td>
                      <td className="p-4">{p.city}, {p.state}</td>
                      <td className="p-4">{p.category}</td>
                      <td className="p-4">{p.flag ?? "—"}</td>
                      <td className="p-4"><span className={`px-2 py-1 text-xs ${p.status === "Operating" ? "bg-[#e6efe6] text-[#2f5d34]" : "bg-gold/20 text-navy"}`}>{p.status}</span></td>
                      <td className="p-4">{p.officialUrl ? <span className="text-[#2f5d34]">Set</span> : <span className="text-charcoal/40">—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab !== "Overview" && tab !== "Properties" && (
            <div className="mt-8 bg-white p-10">
              <p className="max-w-xl text-charcoal/70">{descriptions[tab]}</p>
              <p className="mt-6 text-xs text-charcoal/45">Available once the production backend is connected.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const descriptions: Record<Exclude<Section, "Overview" | "Properties">, string> = {
  Careers: "Create, edit and close job postings by location, department and employment type. Active postings publish to the Careers page with JobPosting structured data.",
  Applications: "Review submitted employment applications, download the generated PDF and résumé, and track status (New, Reviewing, Interview, Hired, Declined).",
  Inquiries: "Review partnership, leasing and contact inquiries, assign them to a team member, and mark them resolved.",
  Leadership: "Add and update executive profiles, titles, biographies and approved portraits.",
  Announcements: "Write and publish news: acquisitions, renovations, openings and company milestones.",
  "Contact & SEO": "Update corporate address, phone and business hours, and edit page titles, meta descriptions and social images.",
  "Users & Roles": "Invite administrators and assign roles — Owner, Editor, HR or Viewer — with access enforced on the server.",
};

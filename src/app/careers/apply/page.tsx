import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { media } from "@/lib/media";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Apply Online — Employment Application",
  description: "Complete The Kishan Group employment application online in about ten minutes. Attach your résumé and submit securely.",
  alternates: { canonical: "/careers/apply" },
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ position?: string }> }) {
  const { position = "" } = await searchParams;
  const locations = [
    "Corporate Office — Reno, NV",
    ...publishedProperties.filter((p) => p.category === "Hospitality").map((p) => `${p.name} — ${p.city}, ${p.state}`),
  ];
  return (
    <>
      <PageHero
        eyebrow="Employment Application"
        lines={["Apply Online."]}
        intro="Five short steps, about ten minutes. Your completed application is delivered directly to our hiring team."
        image={media.fpJuneauLobby}
        crumbs={[
          { label: "Careers", href: "/careers" },
          { label: "Apply", href: "/careers/apply" },
        ]}
        short
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux max-w-5xl">
          <ApplicationForm locations={locations} defaultPosition={position.slice(0, 150)} />
        </div>
      </section>
    </>
  );
}

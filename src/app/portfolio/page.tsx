import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { ClosingCta } from "@/components/sections";
import { media } from "@/lib/media";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Our Portfolio — Hotels & Commercial Property",
  description:
    "Explore The Kishan Group portfolio: hotels in Reno, Anchorage, Juneau, Helena, West Yellowstone and Corpus Christi, plus executive office space in Reno.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        lines={["A Portfolio of", "Distinction."]}
        intro="Hotels flagged with Marriott, Best Western and Wyndham brands, a new hotel in development and executive office space — across Nevada, Alaska, Montana and Texas."
        image={media.fourPointsJuneau}
        crumbs={[{ label: "Our Portfolio", href: "/portfolio" }]}
        short
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux">
          <PortfolioExplorer properties={publishedProperties} />
        </div>
      </section>
      <ClosingCta image={media.baranof} />
    </>
  );
}

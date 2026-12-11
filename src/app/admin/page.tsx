import type { Metadata } from "next";
import { AdminPreview } from "./AdminPreview";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Admin Dashboard (Preview)",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPreview properties={publishedProperties.map(({ slug, name, city, state, category, status, flag, officialUrl }) => ({ slug, name, city, state, category, status, flag, officialUrl }))} />;
}

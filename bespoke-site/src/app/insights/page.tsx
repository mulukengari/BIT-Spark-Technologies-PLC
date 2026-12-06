import InsightsCatalog from "@/components/InsightsCatalog";
import PageHero from "@/components/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Technology Insights and Guides",
  "Explore practical BIT Spark guides to cloud computing, data centers, enterprise networking, cybersecurity, storage, software, and IT infrastructure planning.",
  "/insights"
);

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology insights"
        title="Practical knowledge for technology decisions"
        description="Search evergreen guides on cloud, data centers, networking, cybersecurity, storage, software, and infrastructure planning."
      />
      <section className="content-section" aria-label="Technology guides">
        <div className="container">
          <InsightsCatalog />
        </div>
      </section>
    </>
  );
}

import PartnersOverview from "@/components/PartnersOverview";
import PageHero from "@/components/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Technology Partners and Ecosystem",
  "Explore BIT Spark's enterprise technology ecosystem across networks, cloud, data centers, security, compute, and storage. Partner credentials are published when verified.",
  "/partners"
);

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise technology ecosystem"
        title="Technology partners and ecosystem"
        description="We align enterprise technology domains to your needs and confirm product manufacturers and partner credentials during project scoping."
      />
      <section className="partner-disclosure" aria-label="Partner information">
        <div className="container">
          <h2>Verified partner information</h2>
          <p>Partner logos, certifications, and vendor relationships are not displayed until they can be verified and approved for publication.</p>
        </div>
      </section>
      <PartnersOverview showIntro />
    </>
  );
}

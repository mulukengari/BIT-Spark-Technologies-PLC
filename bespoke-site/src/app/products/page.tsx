import PageHero from "@/components/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Enterprise Technology Solutions",
  "BIT Spark Technologies delivers enterprise IT infrastructure, cloud, networking, cybersecurity, software, hardware, and managed support for organizations.",
  "/products",
  { index: true }
);

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology solutions"
        title="Enterprise IT Infrastructure & Solutions"
        description="Comprehensive enterprise technology solutions including data center, cloud, networking, cybersecurity, and business automation services designed for organizational growth and stability."
      />
      <section className="content-section" aria-label="Enterprise technology solutions">
        <div className="container">
          
        </div>
      </section>
    </>
  );
}

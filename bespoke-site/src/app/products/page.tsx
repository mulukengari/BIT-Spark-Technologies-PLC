import PageHero from "@/components/PageHero";
import ProductCatalog from "@/components/ProductCatalog";
import { createPageMetadata, createOrganizationStructuredData, createWebsiteStructuredData } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata(
    "Technology catalog",
    "Browse enterprise technology categories and send a focused enquiry for verified specifications and availability.",
    "/products"
  ),
  ...createOrganizationStructuredData(),
  ...createWebsiteStructuredData(),
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Catalog"
        title="Explore enterprise technology categories"
        description="Search by category or type, then share your requirements for a tailored quotation."
      />
      <section className="content-section" aria-label="Enterprise technology solutions">
        <div className="container">
          <ProductCatalog />
        </div>
      </section>
    </>
  );
}

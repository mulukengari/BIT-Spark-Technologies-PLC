import GenericPage from "@/components/GenericPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Careers",
  "Explore engineering, software delivery, professional services, client support, business operations, and graduate opportunities at BIT Spark Technologies.",
  "/careers",
  { index: false }
);

export default function Careers() {
  return (
    <GenericPage
      eyebrow="Careers"
      title="Build technology with lasting impact"
      description="BIT Spark shares confirmed opportunities here when they are available. No current vacancies are listed on this page."
      cards={[
        { title: "Interested in working with us?", text: "Contact our team with a brief introduction and the type of role or opportunity you are looking for.", href: "/contact" },
      ]}
    />
  );
}

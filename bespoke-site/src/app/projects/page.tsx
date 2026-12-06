import GenericPage from "@/components/GenericPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "IT Projects and Case Studies",
  "Learn how BIT Spark approaches enterprise IT project discovery, solution design, implementation, and handover. Customer case studies are published only with approval.",
  "/projects"
);

export default function Projects() {
  return (
    <GenericPage
      robotTarget="projects"
      eyebrow="Projects and case studies"
      title="A clear path from requirements to implementation"
      description="No customer case studies are published here yet. We do not publish customer names, project outcomes, or images without approval. Our project work is planned around a clear delivery process."
      cards={[
        { title: "Discovery and assessment", text: "Understand current infrastructure, application dependencies, users, security needs, constraints, and project goals." },
        { title: "Solution architecture", text: "Develop a proposed design and implementation scope aligned with technical requirements, operations, and priorities." },
        { title: "Implementation and integration", text: "Coordinate deployment, configuration, integration, and validation according to the agreed project scope." },
        { title: "Handover and support", text: "Document the delivered environment and agree on knowledge transfer, maintenance, and ongoing support needs." },
      ]}
    />
  );
}

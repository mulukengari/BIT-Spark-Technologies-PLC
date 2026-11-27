import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
} from "lucide-react";
import { solutionCategories } from "@/lib/solutions";

export default function SolutionsSection() {
  return (
    <section className="solutions-section section" data-robot-target="solutions">
      <div className="container">
        <div className="solutions-intro">
          <span className="kicker">Our Solutions</span>
          <h2 style={{ color: \"#1e293b\", fontSize: \"2xl\", fontWeight: \"700\", marginBottom: \"1rem\" }}>Technology Solutions That Power Your Business</h2>
          <p>
            From enterprise infrastructure and cloud computing to cybersecurity
            and business automation, BIT Spark Technologies delivers integrated
            technology solutions that help organizations build secure, reliable
            and scalable IT environments.
          </p>
        </div>
        <div className="solutions-grid" style={{gap: "1.5rem"}}
          {solutionCategories.map((category) => {
            return (
              <article
                className={`solution-card solution-${category.visual}`}
                style={{ borderRadius: \"lg\", padding: \"1.5rem\", background: \"#fff\", transition: \"transform 0.2s ease, box-shadow 0.2s ease\" }}
                data-robot-target={category.slug}
                data-robot-title={category.title}
                data-robot-tip={category.description}
                key={category.slug}
              >
                <div className="solution-art" style={{ borderRadius: "lg", height: "180px", overflow: "hidden", marginBottom: "1.5rem" }}>
                  <Image
                    className="solution-art-image"
                    src={`/servicesImages/${encodeURIComponent(category.image)}`}
                    alt={`${category.title} enterprise IT solutions`}
                    fill
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="solution-card-content" style={{ padding: "0 1rem" }}>
                  <h3 style={{ color: "#1e293b", fontSize: "xl", fontWeight: "600", marginBottom: "0.5rem" }}>{category.title}</h3>
                  <p style={{ color: "#64748b", fontSize: "sm", lineHeight: "1.6", marginBottom: "1rem" }}>{category.description}</p>
                  <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
                    {category.services.map((service) => (
                      <li key={service} style={{ color: "#94a3b8", fontSize: "sm", marginBottom: "0.25rem" }}>
                        <span style={{ marginRight: "0.25rem" }}>&check;</span>{service}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="solution-link"
                    href={`/services/${category.slug}`}
                    style={{ display: "inline-block", marginTop: "1rem", color: "#63b3e8", fontWeight: "500", fontSize: "sm" }}
                  >
                    Explore {category.title} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

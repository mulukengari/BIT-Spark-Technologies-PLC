import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Entrance from "@/components/Entrance";
import SolutionsSection from "@/components/SolutionsSection";
import ProductCategoryHighlights from "@/components/ProductCategoryHighlights";
import PartnersOverview from "@/components/PartnersOverview";
import { industrySolutions } from "@/lib/industries";
import { insights } from "@/lib/insights";
import {
  ArrowRight,
  ChevronRight,
  Cloud,
  Network,
  ShieldCheck,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

import { createOrganizationStructuredData } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata(
    "Enterprise IT Solutions",
    "BIT Spark Technologies - Enterprise IT infrastructure, cloud, networking, cybersecurity, software and hardware solutions. Trusted partner for digital transformation since 2015.",
    "/"
  ),
  title: { absolute: "Enterprise IT Solutions | BIT Spark Technologies" },
  ...createOrganizationStructuredData(),
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <Entrance className="hero-copy" delay={0.08}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              <span>Your System,</span>
              <span className="hero-title-highlight">Our Spark.</span>
            </h1>
            <p className="hero-intro">
              Reliable IT for your business.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/services">
                Explore solutions
              </Link>
              <Link className="button button-secondary" href="/contact">
                Contact us
              </Link>
            </div>
          </Entrance>
          <div className="hero-visual">
            <div className="hero-visual-frame">
              <Image
                src={`/servicesImages/${encodeURIComponent("Data Center & Infrastructure.png")}`}
                alt="Enterprise servers in a modern data center"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
              />
            </div>
            <div className="hero-visual-orbit" aria-hidden="true">
              <Cloud size={19} />
              <Network size={19} />
              <ShieldCheck size={19} />
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><strong>End-to-end</strong><span>Technology delivery</span></div>
          <div><strong>Enterprise</strong><span>Infrastructure expertise</span></div>
          <div><strong>Scalable</strong><span>Business-ready solutions</span></div>
          <div><strong>Hands-on</strong><span>Implementation support</span></div>
        </div>
      </section>

      <SolutionsSection />

      <ProductCategoryHighlights />

      <PartnersOverview showIntro />

      <section className="section industries-section" data-robot-target="industries">
        <div className="container">
          <div className="section-heading compact">
            <div><span className="kicker">Industries</span><h2 style={{ color: "#1e293b", fontSize: "2xl", fontWeight: "700" }}>Solutions shaped for your sector</h2></div>
            <Link className="text-link" href="/industries">Explore industries <ArrowRight size={17} /></Link>
          </div>
          <div className="industry-grid">
            {industrySolutions.map((industry, index) => (
              <Link
                href={`/industries/${industry.slug}`}
                className="industry-card"
                key={industry.slug}
                data-robot-target={industry.slug}
                data-robot-tip={industry.summary}
              >
                <span className="industry-number">0{index + 1}</span>
                <div><h3>{industry.cardTitle}</h3><p>{industry.summary}</p></div>
                <span className="industry-arrow"><ChevronRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section project-approach-preview">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="kicker">Project delivery</span>
              <h2>From clear requirements to confident handover</h2>
            </div>
            <Link className="text-link" href="/projects">
              Explore our approach <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="project-approach-grid">
            <article className="content-card">
              <h3>Discover and design</h3>
              <p>Understand the current environment, business needs, dependencies, and project priorities.</p>
            </article>
            <article className="content-card">
              <h3>Implement and validate</h3>
              <p>Deliver the agreed solution scope with coordinated deployment, integration, and validation.</p>
            </article>
            <article className="content-card">
              <h3>Handover and support</h3>
              <p>Document the environment and plan knowledge transfer, maintenance, and ongoing support.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section insights-preview">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="kicker">Technology insights</span>
              <h2>Practical guidance for better technology decisions</h2>
            </div>
            <Link className="text-link" href="/insights">
              Explore all insights <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="content-grid">
            {insights.slice(0, 3).map(({ title, category, summary }) => (
              <article className="content-card insight-card" key={title}>
                <span className="product-category-label">{category}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" data-robot-target="quote">
        <div className="container cta-box">
          <div><span className="kicker">Start a conversation</span><h2 style={{ color: "rgba(255,255,255,0.9)", fontSize: "2xl", fontWeight: "700" }}>Let&apos;s Build Your Technology Future.</h2><p>Whether you are modernizing your IT infrastructure, adopting cloud technologies or strengthening your cybersecurity, BIT Spark is ready to help you identify the right technology solutions.</p></div>
          <div className="cta-actions"><Link className="button button-primary" href="/contact">Discuss Your Project <ArrowRight size={18} /></Link></div>
        </div>
      </section>
    </>
  );
}

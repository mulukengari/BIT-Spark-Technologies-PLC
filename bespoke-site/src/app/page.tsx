import type { Metadata } from "next";
import Link from "next/link";
import Entrance from "@/components/Entrance";
import SolutionsSection from "@/components/SolutionsSection";
import PartnersOverview from "@/components/PartnersOverview";
import { industrySolutions } from "@/lib/industries";
import {
  ArrowRight,
  ChevronRight,
  Cloud,
  Network,
  ShieldCheck,
  Server,
} from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata(
    "Enterprise IT Solutions",
    "BIT Spark Technologies delivers enterprise IT infrastructure, cloud, networking, cybersecurity, software, and managed services for modern organizations.",
    "/"
  ),
  title: { absolute: "Enterprise IT Solutions | BIT Spark Technologies" },
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <Entrance className="hero-copy" delay={0.08}>
            <span className="kicker">Technology with direction</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Build what&apos;s next.<br />We&apos;ll power it.
              </h1>
            <p className="hero-intro">
              We design, connect and protect the technology systems behind ambitious organizations.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/services">
                Explore Our Solutions
              </Link>
              <Link className="button button-secondary" href="/contact">
                Contact Us
              </Link>
            </div>
          </Entrance>
          <div className="hero-foundation" aria-hidden="true">
            <div className="foundation-caption">
              <span>Live ecosystem</span>
              <strong>One foundation.<br />Every possibility.</strong>
            </div>
            <div className="foundation-orbit foundation-orbit-one"></div>
            <div className="foundation-orbit foundation-orbit-two"></div>
            <div className="foundation-core">
              <span className="foundation-core-mark">BS</span>
              <strong>BIT SPARK</strong>
            </div>
            <div className="foundation-panel foundation-panel-cloud">
              <Cloud size={20} />
              <span>Cloud</span>
              <strong>Ready to scale</strong>
            </div>
            <div className="foundation-panel foundation-panel-security">
              <ShieldCheck size={20} />
              <span>Security</span>
              <strong>Always protected</strong>
            </div>
            <div className="foundation-panel foundation-panel-network">
              <Network size={20} />
              <span>Network</span>
              <strong>Fully connected</strong>
            </div>
            <div className="foundation-status">
              <Server size={16} />
              <span><i></i> Systems operational</span>
            </div>
            <div className="foundation-base foundation-base-one"></div>
            <div className="foundation-base foundation-base-two"></div>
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

      <section className="cta-section" data-robot-target="quote">
        <div className="container cta-box">
          <div><span className="kicker">Start a conversation</span><h2 style={{ color: "rgba(255,255,255,0.9)", fontSize: "2xl", fontWeight: "700" }}>Let&apos;s Build Your Technology Future.</h2><p>Whether you are modernizing your IT infrastructure, adopting cloud technologies or strengthening your cybersecurity, BIT Spark is ready to help you identify the right technology solutions.</p></div>
          <div className="cta-actions"><Link className="button button-primary" href="/contact">Discuss Your Project <ArrowRight size={18} /></Link></div>
        </div>
      </section>
    </>
  );
}

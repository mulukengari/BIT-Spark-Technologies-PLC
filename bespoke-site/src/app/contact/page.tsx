import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { createPageMetadata, SITE_URL, createOrganizationStructuredData, createWebsiteStructuredData, createContactStructuredData } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata(
    "Contact",
    "Contact BIT Spark Technologies about enterprise IT infrastructure, cloud, networking, cybersecurity, software, hardware, and technical support.",
    "/contact"
  ),
  ...createOrganizationStructuredData(),
  ...createWebsiteStructuredData(),
  ...createContactStructuredData(),
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Contact BIT Spark Technologies about your IT needs"
        description="Speak with our team about infrastructure, cloud, hardware, software, security, or ongoing technical support."
      />
      <section className="content-section" aria-labelledby="contact-heading">
        <div className="container contact-layout">
          <div>
            <span className="kicker">Get in touch</span>
            <h2 id="contact-heading">How can we help?</h2>
            <p>
              General enquiries:
              <br />
              Telephone: <a href="tel:+251941162636">+251 941 16 26 36</a> | <a href="tel:+251948177757">+251 948 177 757</a>
              <br />
              Business hours: Monday–Friday, 8:30 AM–5:30 PM
            </p>
          </div>
          <div>
            <h2>Send an enquiry</h2>
            <ContactForm />
          </div>
          <div className="lg:col-span-2 pt-12">
            <div className="rounded-xl border border-border bg-white p-6">
              <h3 className="text-lg font-semibold text-navy mb-4">Our Office Location</h3>
              <p className="mt-4 text-sm text-foreground/60">
                Lideta Subcity, Woreda 9, Addis Ababa, Ethiopia
                <br />
                <a href="https://www.google.com/maps/search/?api=1&query=Lideta+Subcity+Woreda+9+Addis+Ababa" target="_blank" rel="noopener"
                  className="text-electric underline">
                  View on Google Maps
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

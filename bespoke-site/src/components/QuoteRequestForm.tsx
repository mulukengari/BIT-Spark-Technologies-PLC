"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { productCategories } from "@/lib/products";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

const requestTypes = [
  "Product quotation",
  "Service quotation",
  "Project discussion",
  "Consultation",
  "Technical support",
];

export function QuoteRequestFormWithSearchParams() {
  const searchParams = useSearchParams();
  const requestedProduct = searchParams.get("product");
  const initialProduct = productCategories.some(({ id }) => id === requestedProduct)
    ? requestedProduct ?? ""
    : "";

  return <QuoteRequestForm key={initialProduct} initialProduct={initialProduct} />;
}

export default function QuoteRequestForm({ initialProduct }: { initialProduct: string }) {
  const [productInterest, setProductInterest] = useState(initialProduct);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const selectedCategory = productCategories.find(({ id }) => id === productInterest);
    const interest = selectedCategory?.title ?? productInterest;

    setWhatsAppUrl(
      getWhatsAppInquiryUrl("BIT Spark quotation enquiry", [
        { label: "Request type", value: String(formData.get("requestType") ?? "") },
        { label: "Name", value: String(formData.get("name") ?? "") },
        { label: "Company", value: String(formData.get("company") ?? "") },
        { label: "Email", value: String(formData.get("email") ?? "") },
        { label: "Phone", value: String(formData.get("phone") ?? "") },
        { label: "Product or service", value: interest },
        { label: "Preferred manufacturer", value: String(formData.get("manufacturer") ?? "") },
        { label: "Requirements", value: String(formData.get("requirements") ?? "") },
      ])
    );
  }

  if (whatsAppUrl) {
    return (
      <div className="inquiry-confirmation" role="status" aria-live="polite">
        <h2>Your enquiry is ready to send</h2>
        <p>WhatsApp will open with your details prefilled. They are not sent until you review the message and choose Send.</p>
        <a className="button button-primary" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
          Continue to WhatsApp
        </a>
        <button className="button button-secondary" type="button" onClick={() => setWhatsAppUrl("")}>
          Return to the form
        </button>
        <p className="inquiry-fallback">
          Prefer to call? <a href="tel:+251941162636">+251 941 16 26 36</a> or{" "}
          <a href="tel:+251948177757">+251 948 177 757</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="form-grid">
      <div className="field">
        <label htmlFor="quote-request-type">How can we help?</label>
        <select id="quote-request-type" name="requestType" required defaultValue="">
          <option value="" disabled>Select a request type</option>
          {requestTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="quote-name">Full name</label>
        <input id="quote-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="quote-company">Company</label>
        <input id="quote-company" name="company" autoComplete="organization" required />
      </div>
      <div className="field">
        <label htmlFor="quote-email">Work email</label>
        <input id="quote-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="quote-phone">Phone number (optional)</label>
        <input id="quote-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="quote-product">Product category or service</label>
        <select
          id="quote-product"
          name="product"
          value={productInterest}
          onChange={(event) => setProductInterest(event.target.value)}
          required
        >
          <option value="" disabled>Select an area</option>
          {productCategories.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          <option value="Data Center Design and Implementation">Data Center Design and Implementation</option>
          <option value="Cloud Computing and Hybrid Cloud">Cloud Computing and Hybrid Cloud</option>
          <option value="Enterprise Networking">Enterprise Networking</option>
          <option value="Cybersecurity and Data Protection">Cybersecurity and Data Protection</option>
          <option value="Microsoft 365 and Digital Workplace">Microsoft 365 and Digital Workplace</option>
          <option value="Business Automation">Business Automation</option>
          <option value="IT Infrastructure Management">IT Infrastructure Management</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor="quote-manufacturer">Preferred manufacturer (optional)</label>
        <input id="quote-manufacturer" name="manufacturer" autoComplete="off" />
      </div>
      <div className="field full">
        <label htmlFor="quote-requirements">Requirements</label>
        <textarea id="quote-requirements" name="requirements" required rows={7} />
      </div>
      <p className="field full inquiry-privacy">
        Submitting prepares a message for WhatsApp. Your details are not sent or stored by this website; review the message before choosing Send in WhatsApp.
      </p>
      <div className="field full">
        <button className="button button-primary" type="submit">Prepare WhatsApp enquiry</button>
      </div>
    </form>
  );
}

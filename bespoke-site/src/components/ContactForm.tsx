"use client";

import { useState, type FormEvent } from "react";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

const enquiryTypes = [
  "Product inquiry",
  "Request a consultation",
  "Contact sales",
  "Technical support request",
  "Project discussion",
  "General inquiry",
];

export default function ContactForm() {
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setWhatsAppUrl(
      getWhatsAppInquiryUrl("BIT Spark website enquiry", [
        { label: "Request type", value: String(formData.get("service") ?? "") },
        { label: "Name", value: String(formData.get("name") ?? "") },
        { label: "Email", value: String(formData.get("email") ?? "") },
        { label: "Phone", value: String(formData.get("phone") ?? "") },
        { label: "Subject", value: String(formData.get("subject") ?? "") },
        { label: "Message", value: String(formData.get("message") ?? "") },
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
    <form className="form-grid" onSubmit={submit}>
      <div className="field">
        <label htmlFor="contact-name">Full name</label>
        <input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Work email</label>
        <input
          id="contact-email"
          name="email"
          required
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
        />
      </div>
      <div className="field">
        <label htmlFor="contact-phone">Phone number (optional)</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+251 ..." />
      </div>
      <div className="field">
        <label htmlFor="contact-service">Request type</label>
        <select id="contact-service" name="service" required defaultValue="">
          <option value="" disabled>Select a request type</option>
          {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" required placeholder="How can we help?" />
      </div>
      <div className="field full">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your requirements"
        />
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

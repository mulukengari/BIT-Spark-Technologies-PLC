import { MessageCircle } from "lucide-react";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

export default function WhatsAppContact() {
  const href = getWhatsAppInquiryUrl("Hello BIT Spark, I would like to discuss your technology solutions.", []);

  return (
    <a
      className="whatsapp-contact"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact BIT Spark on WhatsApp (opens in a new tab)"
    >
      <MessageCircle size={21} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}

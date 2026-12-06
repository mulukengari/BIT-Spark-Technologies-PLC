export const WHATSAPP_PHONE = "251941162636";

export type InquiryField = {
  label: string;
  value: string;
};

export function getWhatsAppInquiryUrl(
  subject: string,
  fields: readonly InquiryField[]
): string {
  const details = fields
    .filter(({ value }) => value.trim().length > 0)
    .map(({ label, value }) => `${label}: ${value.trim()}`);
  const message = [subject, ...details].join("\n");

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

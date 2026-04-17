export const WHATSAPP_NUMBER = "1234567890";

export const WHATSAPP_PREFILLED_MESSAGE =
  "Assalamualaikum, I am interested in Umrah packages. Please share details.";

export function getWhatsAppUrl(message = WHATSAPP_PREFILLED_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

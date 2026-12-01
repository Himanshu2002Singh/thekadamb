// Site settings come from .env (VITE_* variables) so they can change without code edits.
const env = import.meta.env;
const text = (value?: string) => (value ?? "").trim();
const list = (value?: string) => text(value).split(",").map((item) => item.trim()).filter(Boolean);

export const SITE = {
  tagline: "Handcrafted in India. Made to be lived with.",
  whatsapp: text(env.VITE_WHATSAPP_NUMBER).replace(/\D/g, ""),
  whatsappMessage: text(env.VITE_WHATSAPP_MESSAGE) || "Hello The Kadamb, I'd like to know more about your furniture.",
  phones: list(env.VITE_CONTACT_PHONE),
  email: text(env.VITE_CONTACT_EMAIL),
  address: text(env.VITE_ADDRESS),
  instagram: text(env.VITE_INSTAGRAM_URL),
  linkedin: text(env.VITE_LINKEDIN_URL),
};

if (!SITE.whatsapp) console.warn("VITE_WHATSAPP_NUMBER is not set in .env, so WhatsApp links are hidden.");

/** wa.me chat link with a pre-filled message, or "" when no number is configured. */
export function waLink(message = SITE.whatsappMessage) {
  return SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}` : "";
}

/** tel: link for a phone number written for people, e.g. "+91 98765 43210". */
export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

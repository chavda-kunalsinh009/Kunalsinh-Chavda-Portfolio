export const WHATSAPP_NUMBER = "919586960610";
export const EMAIL = "kunalsinhchavda2001@gmail.com";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

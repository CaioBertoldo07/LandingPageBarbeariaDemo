import { contact } from '../data/contact';

export function getWhatsAppLink(customMessage) {
  const message = customMessage || contact.whatsappMessage;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${contact.whatsappNumber}?text=${encoded}`;
}

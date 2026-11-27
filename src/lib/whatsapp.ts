import { companyContact } from "./site-content";

// Only public journey context is included. Visitor-entered form fields are never
// placed in this third-party URL, and opening it does not send a message.
export function getWhatsAppLink(journey?: "buyer" | "export" | "partner"): string {
  const message =
    journey === "buyer"
      ? "Hello Standards, I would like to discuss product sourcing."
      : journey === "export" || journey === "partner"
        ? "Hello Standards, I manufacture in Egypt and would like to discuss export development."
        : "Hello Standards, I would like to discuss a trade inquiry.";
  return `https://wa.me/${companyContact.whatsappNumber.slice(1)}?text=${encodeURIComponent(message)}`;
}

import type { WhatsAppContact } from "@/types/contact";

export type WhatsAppProviderType = string;

export function normalizeWhatsAppNumber(value?: string, defaultCountryCode = "91") {
  if (!value) return null;
  const trimmed = value.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (!trimmed.startsWith("+") && digits.length === 10) digits = `${defaultCountryCode}${digits}`;
  if (digits.length < 10 || digits.length > 15 || /^0+$/.test(digits)) return null;
  return digits;
}

export function resolveWhatsAppNumber(contact?: WhatsAppContact) {
  if (!contact?.patientContactEnabled) return null;
  return normalizeWhatsAppNumber(contact.verifiedBusinessNumber)
    ?? normalizeWhatsAppNumber(contact.verifiedProviderNumber)
    ?? normalizeWhatsAppNumber(contact.whatsappNumber);
}

export function isResolvedWhatsAppVerified(contact?: WhatsAppContact) {
  if (!contact?.patientContactEnabled) return false;
  return Boolean(normalizeWhatsAppNumber(contact.verifiedBusinessNumber) || normalizeWhatsAppNumber(contact.verifiedProviderNumber) || contact.whatsappVerified);
}

export function getWhatsAppMessage({ providerType, providerName, serviceName }: { providerType: WhatsAppProviderType; providerName: string; serviceName?: string }) {
  const name = providerName.trim();
  const service = serviceName?.trim();
  if (providerType === "doctor" || providerType === "nurse" || providerType === "therapist") return `Hello ${name}, I found your profile on SureCure and would like to enquire about an appointment${service ? ` for ${service}` : ""}.`;
  if (providerType === "veterinarian") return `Hello ${name}, I found your veterinary profile on SureCure and would like to enquire about veterinary care${service ? ` for ${service}` : ""}.`;
  if (providerType === "hospital" || providerType === "clinic" || providerType === "veterinary-clinic") return `Hello ${name}, I found your facility on SureCure and would like to enquire about your healthcare services${service ? `, particularly ${service}` : ""}.`;
  if (providerType === "laboratory" || providerType === "diagnostic-center") return `Hello ${name}, I found your diagnostic centre on SureCure and would like to enquire about a test or service${service ? `: ${service}` : ""}.`;
  if (providerType === "blood-bank") return `Hello ${name}, I found your blood centre through SureCure and would like to enquire about blood availability.`;
  if (providerType === "pharmacy" || providerType === "retail-pharmacy") return `Hello ${name}, I found your pharmacy on SureCure and would like to enquire about a product or service${service ? `: ${service}` : ""}.`;
  if (providerType.startsWith("pet-")) return `Hello ${name}, I found your pet-care listing on SureCure and would like to enquire about your services${service ? `, particularly ${service}` : ""}.`;
  if (providerType === "ambulance-provider" || providerType === "ambulance") return `Hello ${name}, I found your ambulance service on SureCure and would like to enquire about assistance.`;
  return `Hello ${name}, I found your profile on SureCure and would like to enquire about your services${service ? `, particularly ${service}` : ""}.`;
}

export function buildWhatsAppUrl({ phone, message }: { phone?: string; message: string }) {
  const normalized = normalizeWhatsAppNumber(phone);
  return normalized ? `https://wa.me/${normalized}?text=${encodeURIComponent(message)}` : null;
}

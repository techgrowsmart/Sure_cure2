import { defaultDoctorProfile, type DoctorProfile, type DoctorService } from "@/data/demo/doctorProfile";

type ApiProfile = {
  id: string; slug: string; title: string; bio: string; specialties: string[]; languages: string[];
  verified: boolean; whatsappNumber: string | null; education: unknown;
  user: { displayName: string; email: string; phone: string | null; avatarUrl: string | null };
};

function services(value: unknown): DoctorService[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  const items = (value as { services?: unknown }).services;
  return Array.isArray(items) ? items.filter((item): item is DoctorService => Boolean(item && typeof item === "object" && "id" in item && "name" in item && "category" in item)) : [];
}

function mapProfile(value: ApiProfile): DoctorProfile {
  const persistedServices = services(value.education);
  return {
    ...defaultDoctorProfile,
    id: value.slug,
    name: value.user.displayName,
    image: value.user.avatarUrl || defaultDoctorProfile.image,
    title: value.title,
    specialty: value.specialties[0] || defaultDoctorProfile.specialty,
    verified: value.verified,
    biography: value.bio.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean),
    services: persistedServices.length ? persistedServices : defaultDoctorProfile.services,
    languages: value.languages,
    contact: { email: value.user.email, officePhone: value.user.phone || "Not published", whatsapp: value.whatsappNumber || "Not enabled" },
  };
}

export async function getDoctorProfile(): Promise<DoctorProfile> {
  const response = await fetch("/api/doctor/profile", { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load doctor profile");
  return mapProfile((await response.json()).profile as ApiProfile);
}

export async function saveDoctorProfile(profile: DoctorProfile): Promise<DoctorProfile> {
  const response = await fetch("/api/doctor/profile", {
    method: "PATCH", headers: { "content-type": "application/json" },
    body: JSON.stringify({ displayName: profile.name, title: profile.title, bio: profile.biography.join("\n\n"), languages: profile.languages, services: profile.services }),
  });
  if (!response.ok) throw new Error("Unable to save doctor profile");
  return mapProfile((await response.json()).profile as ApiProfile);
}

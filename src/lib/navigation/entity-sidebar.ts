const patientSectionByEntity: Record<string, string> = {
  doctor: "/patient/doctors",
  hospital: "/patient/hospitals",
  clinic: "/patient/hospitals",
  laboratory: "/patient/labs",
  "diagnostic-center": "/patient/labs",
  "blood-bank": "/patient/blood-banks",
  veterinarian: "/patient/veterinary",
  "pet-shop": "/patient/veterinary",
  "pet-service": "/patient/veterinary",
};

export function getSidebarSectionForEntity(entityType?: string): string | null {
  return entityType ? patientSectionByEntity[entityType] ?? null : null;
}

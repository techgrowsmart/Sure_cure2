const PATIENT_SOS_EXCLUSIONS = [
  "/patient/onboarding",
  "/patient/sos",
  "/patient/checkout",
  "/patient/payment",
  "/patient/print",
  "/patient/export",
] as const;

export function shouldShowGlobalSOSRibbon(pathname: string) {
  if (!pathname.startsWith("/patient")) return false;
  return !PATIENT_SOS_EXCLUSIONS.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

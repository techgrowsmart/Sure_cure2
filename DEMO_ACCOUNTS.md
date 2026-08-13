# SureCure development and staging accounts

These identities are synthetic and are created only by the development seed process. Never run the seed against production. The shared development password is `SureCureDemo!2026`; it is development/staging only.

| Role | Login | Workspace | Useful routes |
|---|---|---|---|
| Patient | `patient.001@surecure.local` | Aarav Demo | `/patient/dashboard`, `/patient/doctors`, `/health-thoughts` |
| Doctor | `doctor.001@surecure.local` | Dr Sarah Jenkins | `/doctor/dashboard`, `/doctor/health-thoughts` |
| Vendor admin | `vendor.001@surecure.local` | Managed organization | `/vendor/dashboard`, `/vendor/settings` |
| Ambulance provider | `ambulance.001@surecure.local` | Metro Emergency Services | `/ambulance/dashboard`, `/ambulance/fleet` |
| Medical representative | `medrep.001@surecure.local` | Riya Sen | `/medical-representative/dashboard` |
| Vet doctor | `vet.001@surecure.local` | Seeded Vet professional profile | `/health-thoughts`, `/patient/veterinary` |

No role switcher is added to the application UI. Additional accounts follow the same zero-padded email pattern.

All demo directory entries resolve through the canonical profile page. This includes Doctors, Hospitals, Clinics, Labs, Diagnostics, Blood Banks, Pharmacies, Veterinarians, Vet Clinics, Pet Care, Ambulance providers, and Medical Representatives. Run `npm test` after seeding to verify the profile inventory and core relationships.

## Connected reference stories

- Aarav Demo has appointments, Kept Thoughts, Pulses, follows, and saved providers. Dr Sarah Jenkins is affiliated with City Care Hospital, publishes Thoughts, and has Siliguri Spotlight data.
- City Care Hospital has departments, canonical Doctor affiliations, appointments, reviews, Thoughts, and Spotlight.
- Metro Emergency Services has managers, coverage, fleet, crew assignments, documents, requests, a Thought, and non-emergency Spotlight.
- Riya Sen belongs to a medical representative company and has a professional profile, business contacts, Thoughts, and Spotlight examples.
- Vet Doctors are linked to Vet Clinics and participate in veterinary Thoughts, follows, reviews, and Spotlight.

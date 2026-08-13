import { scryptSync } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  Prisma,
  PrismaClient,
} from "../src/generated/prisma/client.js";
import {
  AppointmentStatus,
  CampaignPlanCode,
  CampaignStatus,
  ConsultationMode,
  CrewRole,
  DataOrigin,
  DocumentStatus,
  EntityType,
  GeoLevel,
  MembershipRole,
  OrganizationType,
  PulseType,
  RequestStatus,
  ThoughtStatus,
  UserRole,
  VehicleStatus,
  VehicleType,
} from "../src/generated/prisma/enums.js";

const appEnvironment = (process.env.APP_ENV ?? process.env.NODE_ENV ?? "development").toLowerCase();
if (appEnvironment === "production") {
  throw new Error("REFUSED: the SureCure development/staging seed cannot run in production.");
}

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required to seed SureCure.");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });
const ORIGIN = DataOrigin.SEED;
const DAY = 86_400_000;
const BASE = new Date(`${process.env.SEED_REFERENCE_DATE ?? "2026-08-11"}T09:00:00.000Z`);
const date = (days: number, hours = 0) => new Date(BASE.getTime() + days * DAY + hours * 3_600_000);
const id = (kind: string, n: number, width = 3) => `${kind}-${String(n).padStart(width, "0")}`;
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const passwordHash = `scrypt$seed-v1$${scryptSync("SureCureDemo!2026", "surecure-development-seed", 64).toString("hex")}`;

const places = [
  ["Siliguri", "Darjeeling", "West Bengal", "Sevoke Road", 26.7271, 88.3953],
  ["Siliguri", "Darjeeling", "West Bengal", "Pradhan Nagar", 26.7041, 88.4119],
  ["Matigara", "Darjeeling", "West Bengal", "Matigara", 26.7206, 88.3741],
  ["Siliguri", "Darjeeling", "West Bengal", "Hakim Para", 26.7193, 88.4312],
  ["Siliguri", "Darjeeling", "West Bengal", "Salugara", 26.7464, 88.4696],
  ["Fulbari", "Jalpaiguri", "West Bengal", "Fulbari", 26.6537, 88.4191],
  ["Bagdogra", "Darjeeling", "West Bengal", "Bagdogra", 26.6996, 88.3116],
  ["Kolkata", "Kolkata", "West Bengal", "Salt Lake", 22.5726, 88.4303],
  ["Mumbai", "Mumbai Suburban", "Maharashtra", "Andheri", 19.1136, 72.8697],
  ["Delhi", "New Delhi", "Delhi", "Saket", 28.5244, 77.2066],
  ["Bengaluru", "Bengaluru Urban", "Karnataka", "Indiranagar", 12.9784, 77.6408],
  ["Hyderabad", "Hyderabad", "Telangana", "Banjara Hills", 17.4138, 78.4398],
  ["Pune", "Pune", "Maharashtra", "Kothrud", 18.5074, 73.8077],
  ["Chennai", "Chennai", "Tamil Nadu", "Adyar", 13.0067, 80.257],
  ["Guwahati", "Kamrup Metropolitan", "Assam", "Dispur", 26.1433, 91.7898],
] as const;
const placeFor = (n: number) => places[n % 20 < 13 ? n % 7 : 7 + (n % 8)];

const firstNames = ["Aarav", "Ananya", "Arjun", "Diya", "Ishaan", "Kavya", "Meera", "Neha", "Rohan", "Saanvi", "Vikram", "Zoya", "Kabir", "Naina", "Rahul", "Priya", "Tara", "Aditya", "Mira", "Dev"];
const lastNames = ["Mehta", "Rao", "Sharma", "Das", "Sen", "Kapoor", "Banerjee", "Iyer", "Gupta", "Nair", "Singh", "Roy", "Bose", "Malhotra", "Verma", "Dutta", "Khan", "Joshi", "Patel", "Chatterjee"];
const personName = (n: number) => `${firstNames[n % firstNames.length]} ${lastNames[Math.floor(n / firstNames.length) % lastNames.length]}`;
const rolePrefix: Record<UserRole, string> = {
  PATIENT: "patient", DOCTOR: "doctor", VETERINARIAN: "vet", MEDICAL_REPRESENTATIVE: "medrep",
  VENDOR_ADMIN: "vendor", AMBULANCE_USER: "ambulance", FACILITY_STAFF: "staff", OTHER_PROFESSIONAL: "professional",
};
const roleCounts: Array<[UserRole, number]> = [
  [UserRole.PATIENT, 300], [UserRole.DOCTOR, 100], [UserRole.VETERINARIAN, 35],
  [UserRole.MEDICAL_REPRESENTATIVE, 35], [UserRole.VENDOR_ADMIN, 55], [UserRole.AMBULANCE_USER, 20],
  [UserRole.FACILITY_STAFF, 35], [UserRole.OTHER_PROFESSIONAL, 20],
];

const doctorImages = ["sarah-jenkins", "amit-verma", "ananya-rao", "arjun-mehta", "james-chen", "kabir-malhotra", "karan-malhotra", "meera-iyer", "neha-kapoor", "priya-sharma", "rahul-sen", "rohan-das", "shalini-gupta", "sunita-nair", "vikram-oberoi"];
const patientImages = ["aarav-mehta", "ananya-rao", "ishita-banerjee", "neha-roy", "priya-sharma", "puja-sarkar", "rohan-das", "vikram-singh"];
const specialties = ["General Physician", "Cardiology", "Dermatology", "Pediatrics", "Orthopedics", "Neurology", "ENT", "Gynecology", "Gastroenterology", "Pulmonology", "Psychiatry", "Ophthalmology", "Dentistry", "Endocrinology", "Nephrology", "Urology", "Oncology", "Rheumatology", "Physiotherapy"];
const systems = ["allopathic", "allopathic", "allopathic", "allopathic", "ayurveda", "homeopathy", "unani", "siddha", "yoga-naturopathy", "sowa-rigpa", "allied-health"];

type SeedUser = Prisma.UserCreateManyInput;
const users: SeedUser[] = [];
const usersByRole = new Map<UserRole, SeedUser[]>();
let serial = 0;
for (const [role, count] of roleCounts) {
  const group: SeedUser[] = [];
  for (let n = 1; n <= count; n += 1) {
    serial += 1;
    const [city, , state] = placeFor(serial);
    const prefix = rolePrefix[role];
    const userId = id(prefix, n);
    const baseName = n === 1 && role === UserRole.PATIENT ? "Aarav Demo" : n === 1 && role === UserRole.DOCTOR ? "Dr Sarah Jenkins" : n === 1 && role === UserRole.MEDICAL_REPRESENTATIVE ? "Riya Sen" : personName(serial);
    const displayName = role === UserRole.DOCTOR && !baseName.startsWith("Dr ") ? `Dr ${baseName}` : role === UserRole.VETERINARIAN ? `Dr ${baseName}` : baseName;
    const avatarUrl = role === UserRole.DOCTOR
      ? `/demo/avatars/doctors/${doctorImages[(n - 1) % doctorImages.length]}.jpg`
      : role === UserRole.VETERINARIAN
        ? `/demo/veterinary/providers/vet-professional-${String(((n - 1) % 8) + 1).padStart(2, "0")}.jpg`
        : role === UserRole.PATIENT ? `/demo/avatars/patients/${patientImages[(n - 1) % patientImages.length]}.jpg`
          : role === UserRole.MEDICAL_REPRESENTATIVE ? "/demo/avatars/representatives/alex-morgan.jpg" : "/demo/avatars/staff/elena-rodriguez.jpg";
    const row: SeedUser = { id: userId, email: `${prefix}.${String(n).padStart(3, "0")}@surecure.local`, phone: `+919${String(serial).padStart(9, "0")}`, passwordHash, role, displayName, avatarUrl, city, state, dataOrigin: ORIGIN, status: "ACTIVE" };
    users.push(row); group.push(row);
  }
  usersByRole.set(role, group);
}

type OrgSeed = Prisma.OrganizationCreateManyInput;
const organizations: OrgSeed[] = [];
const orgGroups = new Map<OrganizationType, OrgSeed[]>();
const orgSpecs: Array<[OrganizationType, number, string, string, string]> = [
  [OrganizationType.HOSPITAL, 35, "hospital", "Hospital", "/demo/facilities/hospitals/fallback.jpg"],
  [OrganizationType.LAB, 18, "lab", "Pathology Lab", "/demo/facilities/labs/fallback.jpg"],
  [OrganizationType.DIAGNOSTIC_CENTRE, 17, "diagnostic", "Diagnostic Centre", "/demo/fallback/diagnostic-centre.jpg"],
  [OrganizationType.BLOOD_BANK, 18, "blood-bank", "Blood Centre", "/demo/facilities/blood-banks/fallback.jpg"],
  [OrganizationType.PHARMACY, 45, "pharmacy", "Pharmacy", "/demo/facilities/pharmacies/fallback.jpg"],
  [OrganizationType.VET_CLINIC, 18, "vet-clinic", "Veterinary Clinic", "/demo/veterinary/veterinary-clinic-01.png"],
  [OrganizationType.PET_CARE, 25, "pet-care", "Pet Care", "/demo/fallback/pet-care.png"],
  [OrganizationType.AMBULANCE_PROVIDER, 10, "ambulance", "Ambulance Services", "/demo/ambulance/metro-emergency.jpg"],
  [OrganizationType.MEDREP_COMPANY, 12, "medrep-company", "Life Sciences", "/demo/ads/home-wellness.png"],
];
let orgSerial = 0;
for (const [type, count, prefix, suffix, image] of orgSpecs) {
  const rows: OrgSeed[] = [];
  for (let n = 1; n <= count; n += 1) {
    orgSerial += 1;
    const [city, district, state, locality, latitude, longitude] = placeFor(orgSerial);
    const specialName = type === OrganizationType.HOSPITAL && n === 1 ? "City Care Hospital" : type === OrganizationType.AMBULANCE_PROVIDER && n === 1 ? "Metro Emergency Services" : `${city} ${["Care", "Aarogya", "Horizon", "Swasthya", "Unity"][n % 5]} ${suffix} ${n}`;
    const orgId = id(prefix, n);
    const row: OrgSeed = {
      id: orgId, type, slug: slugify(`${specialName}-${orgId}`), name: specialName,
      about: `${specialName} is a synthetic SureCure development profile serving ${city} with transparent public services and connected care workflows.`,
      logoUrl: image, coverUrl: image, galleryUrls: [image],
      services: type === OrganizationType.BLOOD_BANK ? ["Blood Donation", "Blood Components", "Platelet Services"] : type === OrganizationType.PHARMACY ? ["Prescription Fulfilment", "Home Delivery", "Wellness Products"] : type === OrganizationType.AMBULANCE_PROVIDER ? ["BLS", "ALS", "ICU Ambulance", "Patient Transport"] : ["Consultation", "Diagnostics", "Preventive Care"],
      phone: `+91353${String(7000000 + orgSerial).slice(-7)}`, whatsappEnabled: orgSerial % 3 !== 0, whatsappNumber: orgSerial % 3 !== 0 ? `+91353${String(7000000 + orgSerial).slice(-7)}` : null,
      address: `${10 + n}, ${locality}`, locality, city, district, state, latitude: latitude + (n % 5) * 0.001, longitude: longitude + (n % 7) * 0.001,
      open24Hours: type === OrganizationType.AMBULANCE_PROVIDER || (type === OrganizationType.BLOOD_BANK && n % 4 === 0), hours: { weekdays: "08:00-20:00", sunday: n % 3 === 0 ? "closed" : "09:00-14:00" },
      verified: n % 5 !== 0, dataOrigin: ORIGIN,
    };
    organizations.push(row); rows.push(row);
  }
  orgGroups.set(type, rows);
}

const patients = usersByRole.get(UserRole.PATIENT)!;
const doctors = usersByRole.get(UserRole.DOCTOR)!;
const vets = usersByRole.get(UserRole.VETERINARIAN)!;
const medreps = usersByRole.get(UserRole.MEDICAL_REPRESENTATIVE)!;
const vendors = usersByRole.get(UserRole.VENDOR_ADMIN)!;
const ambulanceUsers = usersByRole.get(UserRole.AMBULANCE_USER)!;
const staff = usersByRole.get(UserRole.FACILITY_STAFF)!;
const otherPros = usersByRole.get(UserRole.OTHER_PROFESSIONAL)!;
const hospitals = orgGroups.get(OrganizationType.HOSPITAL)!;
const labs = [...orgGroups.get(OrganizationType.LAB)!, ...orgGroups.get(OrganizationType.DIAGNOSTIC_CENTRE)!];
const ambulanceOrgs = orgGroups.get(OrganizationType.AMBULANCE_PROVIDER)!;
const vetClinics = orgGroups.get(OrganizationType.VET_CLINIC)!;
const companies = orgGroups.get(OrganizationType.MEDREP_COMPANY)!;

const patientProfiles: Prisma.PatientProfileCreateManyInput[] = patients.map((user, n) => {
  const [, , , , latitude, longitude] = placeFor(n);
  return { id: `profile-${user.id}`, userId: user.id, dateOfBirth: date(-(18 * 365 + (n % 60) * 365 + n % 300)), gender: ["Female", "Male", "Non-binary"][n % 3], preferredLanguage: ["English", "Bengali", "Hindi", "Nepali"][n % 4], communicationPreferences: { email: n % 2 === 0, sms: true, whatsapp: n % 3 !== 0 }, emergencyContact: { name: personName(n + 40), relationship: "Family", phone: `+919800${String(n).padStart(6, "0")}` }, latitude: latitude + (n % 9) * 0.001, longitude: longitude + (n % 11) * 0.001, dataOrigin: ORIGIN };
});

const professionalUsers = [...doctors, ...vets, ...medreps, ...otherPros];
const professionalProfiles: Prisma.ProfessionalProfileCreateManyInput[] = professionalUsers.map((user, n) => {
  const isDoctor = user.role === UserRole.DOCTOR;
  const isVet = user.role === UserRole.VETERINARIAN;
  const isMedrep = user.role === UserRole.MEDICAL_REPRESENTATIVE;
  const [, , , , latitude, longitude] = placeFor(n + 2);
  const entityType = isDoctor ? EntityType.DOCTOR : isVet ? EntityType.VETERINARIAN : isMedrep ? EntityType.MEDICAL_REPRESENTATIVE : EntityType.ALLIED_HEALTH;
  const specialty = isDoctor ? specialties[n % specialties.length] : isVet ? ["General Veterinary Care", "Small Animal Care", "Veterinary Surgery", "Emergency Veterinary", "Pet Dermatology", "Pet Nutrition", "Vaccination", "Veterinary Orthopedics", "Exotics"][n % 9] : isMedrep ? "Healthcare Partnerships" : "Physiotherapy";
  return { id: `professional-${user.id}`, userId: user.id, entityType, slug: slugify(`${user.displayName}-${user.id}`), title: isMedrep ? "Medical Representative" : specialty, bio: `${user.displayName} is a synthetic development profile focused on ${specialty.toLowerCase()} and responsible, accessible care.`, medicalSystem: isDoctor ? systems[n % systems.length] : isVet ? "veterinary" : isMedrep ? null : "allied-health", specialties: [specialty], languages: ["English", n % 2 ? "Hindi" : "Bengali"], education: [{ qualification: isMedrep ? "B.Pharm" : isVet ? "BVSc & AH" : "MBBS/Professional Degree", institution: `${placeFor(n)[0]} Institute of Health Sciences`, year: 2000 + (n % 20) }], experienceYears: 2 + (n % 29), consultationFee: isMedrep ? null : 350 + (n % 8) * 100, consultationModes: isMedrep ? [] : [ConsultationMode.IN_PERSON, ...(n % 2 === 0 ? [ConsultationMode.VIDEO] : []), ...(n % 5 === 0 ? [ConsultationMode.HOME_VISIT] : [])], whatsappEnabled: n % 3 !== 0, whatsappNumber: n % 3 !== 0 ? user.phone : null, verified: user.id === "doctor-001" || n % 6 !== 0, latitude: latitude + (n % 8) * 0.001, longitude: longitude + (n % 6) * 0.001, dataOrigin: ORIGIN };
});

const memberships: Prisma.OrganizationMembershipCreateManyInput[] = [];
vendors.forEach((user, n) => memberships.push({ id: `membership-${user.id}`, userId: user.id, organizationId: organizations[(n * 17) % organizations.length].id, role: n % 4 === 0 ? MembershipRole.OWNER : MembershipRole.ADMIN }));
ambulanceUsers.forEach((user, n) => memberships.push({ id: `membership-${user.id}`, userId: user.id, organizationId: ambulanceOrgs[n % ambulanceOrgs.length].id, role: [MembershipRole.OWNER, MembershipRole.DISPATCHER, MembershipRole.FLEET_MANAGER, MembershipRole.OPERATIONS][n % 4] }));
staff.forEach((user, n) => memberships.push({ id: `membership-${user.id}`, userId: user.id, organizationId: hospitals[n % hospitals.length].id, role: [MembershipRole.STAFF, MembershipRole.NURSE, MembershipRole.TECHNICIAN, MembershipRole.OPERATIONS][n % 4] }));
medreps.forEach((user, n) => memberships.push({ id: `membership-${user.id}`, userId: user.id, organizationId: companies[n % companies.length].id, role: n < companies.length ? MembershipRole.OWNER : MembershipRole.STAFF }));

const departmentNames = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Internal Medicine", "Emergency", "ENT", "Gynecology", "Diagnostics"];
const departments: Prisma.DepartmentCreateManyInput[] = [];
hospitals.forEach((org, oi) => departmentNames.slice(0, 4).forEach((name, di) => departments.push({ id: `department-${String(oi + 1).padStart(2, "0")}-${di + 1}`, organizationId: org.id, name, description: `${name} services and coordinated clinical care.` })));
const affiliations: Prisma.DoctorAffiliationCreateManyInput[] = doctors.map((user, n) => ({ id: `affiliation-${user.id}`, professionalId: `professional-${user.id}`, organizationId: hospitals[n % hospitals.length].id, departmentId: `department-${String((n % hospitals.length) + 1).padStart(2, "0")}-${(n % 4) + 1}`, primary: true }));
vets.forEach((user, n) => affiliations.push({ id: `affiliation-${user.id}`, professionalId: `professional-${user.id}`, organizationId: vetClinics[n % vetClinics.length].id, primary: true }));
const availability: Prisma.AvailabilitySlotCreateManyInput[] = professionalProfiles.filter((p) => p.entityType === EntityType.DOCTOR || p.entityType === EntityType.VETERINARIAN).flatMap((profile, n) => [1, 2, 3, 4, 5].map((weekday) => ({ id: `availability-${profile.id}-${weekday}`, professionalId: profile.id, weekday, startMinute: 540 + (n % 3) * 30, endMinute: 1020, mode: weekday % 2 === 0 ? ConsultationMode.VIDEO : ConsultationMode.IN_PERSON })));

const media: Prisma.MediaCreateManyInput[] = professionalProfiles.map((p, n) => ({ id: `media-${p.id}`, url: users.find((u) => u.id === p.userId)!.avatarUrl!, alt: `${users.find((u) => u.id === p.userId)!.displayName} profile`, mimeType: "image/jpeg", kind: "profile", professionalId: p.id }));
organizations.forEach((org) => media.push({ id: `media-${org.id}`, url: org.coverUrl, alt: `${org.name} cover`, mimeType: org.coverUrl.endsWith(".png") ? "image/png" : "image/jpeg", kind: "cover", organizationId: org.id }));

const publishers = [...doctors, ...vets, ...medreps, ...vendors.slice(0, 30), ...ambulanceUsers.slice(0, 10)];
const topics = ["Cardiology", "Mobility", "Preventive Care", "Nutrition", "Mental Health", "Wellness", "Veterinary", "Diagnostics", "Blood Donation", "Emergency Care"];
const thoughts: Prisma.ThoughtCreateManyInput[] = Array.from({ length: 210 }, (_, n) => {
  const author = publishers[n % publishers.length];
  const orgMembership = memberships.find((m) => m.userId === author.id);
  const published = n < 180;
  return { id: id("thought", n + 1), authorUserId: author.id, authorOrganizationId: orgMembership?.organizationId ?? null, title: `${topics[n % topics.length]}: ${["a practical guide", "what to know", "small habits that help", "questions worth asking", "a community perspective"][n % 5]}`, body: `This synthetic SureCure Thought shares practical, non-diagnostic guidance about ${topics[n % topics.length].toLowerCase()}. It is designed to exercise publishing, discovery, discussion, and profile relationships in development.`, topicIds: [slugify(topics[n % topics.length]), slugify(topics[(n + 3) % topics.length])], status: published ? ThoughtStatus.PUBLISHED : ThoughtStatus.DRAFT, publishedAt: published ? date(-(n % 90), -(n % 8)) : null, dataOrigin: ORIGIN };
});
const thoughtMedia: Prisma.ThoughtMediaCreateManyInput[] = thoughts.slice(0, 90).map((thought, n) => ({ id: `thought-media-${n + 1}`, thoughtId: thought.id, url: ["/demo/health-thoughts/editorial-fallback.png", "/demo/ads/diagnostics.png", "/demo/ads/home-wellness.png", "/demo/ads/pet-care.png"][n % 4], alt: `${topics[n % topics.length]} illustration`, mimeType: "image/png", position: 0 }));
const publishedThoughts = thoughts.slice(0, 180);
const pulses: Prisma.ThoughtPulseCreateManyInput[] = Array.from({ length: 1200 }, (_, n) => ({ id: `pulse-${n + 1}`, thoughtId: publishedThoughts[n % publishedThoughts.length].id, userId: patients[(n * 17 + Math.floor(n / 180)) % patients.length].id, type: [PulseType.HEARTBEAT, PulseType.CLEAR, PulseType.BACKING, PulseType.UPLIFT, PulseType.GRATEFUL][n % 5], createdAt: date(-(n % 75)) }));
const comments: Prisma.ThoughtCommentCreateManyInput[] = Array.from({ length: 500 }, (_, n) => ({ id: `comment-${n + 1}`, thoughtId: publishedThoughts[(n * 7) % publishedThoughts.length].id, authorUserId: users[(n * 13) % users.length].id, parentId: n >= 350 ? `comment-${(n % 150) + 1}` : null, body: [`This made the next step much clearer for me.`, `A useful perspective—could you expand on the daily routine?`, `Thank you for explaining this in accessible language.`, `I have shared this with my family for discussion.`, `The practical checklist is especially helpful.`][n % 5], createdAt: date(-(n % 60), n % 12) }));
const kept: Prisma.KeptThoughtCreateManyInput[] = Array.from({ length: 400 }, (_, n) => ({ id: `kept-${n + 1}`, thoughtId: publishedThoughts[n % publishedThoughts.length].id, userId: patients[(n * 11 + Math.floor(n / 180)) % patients.length].id }));
const followTargets = [...doctors, ...vets, ...medreps];
const follows: Prisma.FollowCreateManyInput[] = Array.from({ length: 700 }, (_, n) => ({ id: `follow-${n + 1}`, followerUserId: patients[(n * 19 + Math.floor(n / followTargets.length)) % patients.length].id, targetUserId: followTargets[n % followTargets.length].id }));

const appointments: Prisma.AppointmentCreateManyInput[] = Array.from({ length: 400 }, (_, n) => {
  const status = [AppointmentStatus.COMPLETED, AppointmentStatus.UPCOMING, AppointmentStatus.CONFIRMED, AppointmentStatus.CANCELLED, AppointmentStatus.REQUESTED][n % 5];
  const future = status === AppointmentStatus.UPCOMING || status === AppointmentStatus.CONFIRMED || status === AppointmentStatus.REQUESTED;
  const start = future ? date(2 + (n % 90), n % 8) : date(-(2 + (n % 150)), n % 8);
  const doctor = doctors[(n * 7) % doctors.length];
  return { id: `appointment-${n + 1}`, patientUserId: patients[(n * 13) % patients.length].id, providerUserId: doctor.id, organizationId: hospitals[(n * 7) % hospitals.length].id, createdByUserId: patients[(n * 13) % patients.length].id, status, mode: [ConsultationMode.IN_PERSON, ConsultationMode.VIDEO, ConsultationMode.HOME_VISIT][n % 3], scheduledStart: start, scheduledEnd: new Date(start.getTime() + 30 * 60_000), reason: ["Routine consultation", "Follow-up visit", "Preventive care discussion", "Specialist review"][n % 4] };
});
const saved: Prisma.SavedEntityCreateManyInput[] = Array.from({ length: 400 }, (_, n) => n % 2 === 0 ? ({ id: `saved-${n + 1}`, userId: patients[(n * 7) % patients.length].id, professionalId: `professional-${[...doctors, ...vets][n % 135].id}` }) : ({ id: `saved-${n + 1}`, userId: patients[(n * 7) % patients.length].id, organizationId: organizations[n % organizations.length].id }));
const reviews: Prisma.ReviewCreateManyInput[] = Array.from({ length: 400 }, (_, n) => n % 2 === 0 ? ({ id: `review-${n + 1}`, authorUserId: patients[(n * 11) % patients.length].id, professionalId: `professional-${[...doctors, ...vets][n % 135].id}`, rating: 3 + (n % 3), body: ["Clear communication and a well-organized visit.", "Helpful guidance with reasonable waiting time.", "Professional service and clear next steps.", "Good experience overall; the team was responsive."][n % 4], createdAt: date(-(n % 240)) }) : ({ id: `review-${n + 1}`, authorUserId: patients[(n * 11) % patients.length].id, organizationId: organizations[n % organizations.length].id, rating: 3 + (n % 3), body: ["The facility was easy to find and well managed.", "Staff explained the process clearly.", "A dependable local service experience.", "Booking and arrival were handled smoothly."][n % 4], createdAt: date(-(n % 240)) }));

const plans: Prisma.SpotlightPlanCreateManyInput[] = [
  { id: "spotlight-plan-local-pulse", code: CampaignPlanCode.LOCAL_PULSE, name: "Local Pulse", amountPaise: 10000, durationHours: 24, rankingWeight: 1 },
  { id: "spotlight-plan-city-focus", code: CampaignPlanCode.CITY_FOCUS, name: "City Focus", amountPaise: 20000, durationHours: 72, rankingWeight: 1.6 },
  { id: "spotlight-plan-priority-reach", code: CampaignPlanCode.PRIORITY_REACH, name: "Priority Reach", amountPaise: 30000, durationHours: 168, rankingWeight: 2.3 },
];
const campaignPromoters = [...doctors.slice(0, 25), ...vets.slice(0, 8), ...vendors.slice(0, 20), ...ambulanceUsers.slice(0, 6), ...medreps.slice(0, 6)];
const campaigns: Prisma.SpotlightCampaignCreateManyInput[] = Array.from({ length: 65 }, (_, n) => {
  const owner = campaignPromoters[n % campaignPromoters.length];
  const membership = memberships.find((m) => m.userId === owner.id);
  const professional = professionalProfiles.find((p) => p.userId === owner.id);
  const status = [CampaignStatus.ACTIVE, CampaignStatus.ACTIVE, CampaignStatus.COMPLETED, CampaignStatus.DRAFT, CampaignStatus.SCHEDULED][n % 5];
  const geoLevel = [GeoLevel.CITY, GeoLevel.DISTRICT, GeoLevel.STATE][n % 3];
  const geo = geoLevel === GeoLevel.CITY ? ["siliguri", "Siliguri"] : geoLevel === GeoLevel.DISTRICT ? ["darjeeling", "Darjeeling District"] : ["west-bengal", "West Bengal"];
  const startsAt = status === CampaignStatus.DRAFT ? null : status === CampaignStatus.SCHEDULED ? date(10 + n) : date(-(n % 15));
  const plan = plans[n % plans.length];
  return { id: `campaign-${n + 1}`, ownerUserId: owner.id, organizationId: membership?.organizationId ?? null, promoterEntityType: professional?.entityType ?? (membership ? (organizations.find((o) => o.id === membership.organizationId)?.type as EntityType) : EntityType.DOCTOR), promoterEntityId: professional?.id ?? membership!.organizationId, planId: plan.id, status, geoLevel, geoCode: geo[0], geoName: geo[1], placementScopes: professional?.entityType === EntityType.VETERINARIAN ? ["VETERINARY_DIRECTORY", "THOUGHTS_INLINE"] : ["EXPLORE_NEARBY", "THOUGHTS_RIGHT_RAIL"], startsAt, endsAt: startsAt ? new Date(startsAt.getTime() + plan.durationHours * 3_600_000) : null, seededPaidState: status !== CampaignStatus.DRAFT, impressions: status === CampaignStatus.DRAFT || status === CampaignStatus.SCHEDULED ? 0 : 300 + n * 41, clicks: status === CampaignStatus.DRAFT || status === CampaignStatus.SCHEDULED ? 0 : 12 + n * 3, dataOrigin: ORIGIN };
});

const vehicles: Prisma.AmbulanceVehicleCreateManyInput[] = Array.from({ length: 60 }, (_, n) => ({ id: `vehicle-${n + 1}`, organizationId: ambulanceOrgs[n % ambulanceOrgs.length].id, registrationNumber: `WB${String(70 + (n % 20)).padStart(2, "0")}SC${String(1000 + n)}`, type: [VehicleType.BLS, VehicleType.ALS, VehicleType.ICU_AMBULANCE, VehicleType.PATIENT_TRANSPORT][n % 4], status: [VehicleStatus.AVAILABLE, VehicleStatus.ASSIGNED, VehicleStatus.MAINTENANCE, VehicleStatus.OFFLINE][n % 4], capacity: n % 4 === 3 ? 4 : 2 }));
const crew: Prisma.AmbulanceCrewCreateManyInput[] = Array.from({ length: 80 }, (_, n) => ({ id: `crew-${n + 1}`, userId: n < ambulanceUsers.length ? ambulanceUsers[n].id : null, name: n < ambulanceUsers.length ? ambulanceUsers[n].displayName : personName(700 + n), role: [CrewRole.DRIVER, CrewRole.PARAMEDIC, CrewRole.EMT][n % 3], certification: ["Commercial driving and first response", "Advanced paramedic certification", "Emergency medical technician"][n % 3] }));
const assignments: Prisma.CrewAssignmentCreateManyInput[] = crew.map((member, n) => ({ id: `assignment-${n + 1}`, crewId: member.id, vehicleId: vehicles[n % vehicles.length].id, shiftStart: date(0, n % 8), shiftEnd: date(0, (n % 8) + 8), active: n < 50 && vehicles[n % vehicles.length].status !== VehicleStatus.OFFLINE && vehicles[n % vehicles.length].status !== VehicleStatus.MAINTENANCE }));
const coverage: Prisma.AmbulanceCoverageCreateManyInput[] = ambulanceOrgs.map((org, n) => ({ id: `coverage-${n + 1}`, organizationId: org.id, city: org.city, district: org.district, state: org.state, radiusKm: 15 + (n % 4) * 10 }));
const requests: Prisma.AmbulanceRequestCreateManyInput[] = Array.from({ length: 50 }, (_, n) => {
  const status = [RequestStatus.COMPLETED, RequestStatus.COMPLETED, RequestStatus.CANCELLED, RequestStatus.REQUESTED, RequestStatus.ACCEPTED, RequestStatus.VEHICLE_ASSIGNED, RequestStatus.DISPATCHED][n % 7];
  const requestedAt = date(-(n % 45), n % 6);
  const hasVehicle = status !== RequestStatus.REQUESTED && status !== RequestStatus.CANCELLED;
  return { id: `ambulance-request-${n + 1}`, organizationId: ambulanceOrgs[n % ambulanceOrgs.length].id, patientUserId: patients[(n * 13) % patients.length].id, vehicleId: hasVehicle ? vehicles[(n * 3) % vehicles.length].id : null, status, pickupAddress: `${placeFor(n)[3]}, ${placeFor(n)[0]}`, destinationAddress: `${hospitals[n % hospitals.length].name}, ${hospitals[n % hospitals.length].city}`, requestedAt, acceptedAt: hasVehicle ? new Date(requestedAt.getTime() + 5 * 60_000) : null, dispatchedAt: status === RequestStatus.DISPATCHED || status === RequestStatus.COMPLETED ? new Date(requestedAt.getTime() + 15 * 60_000) : null, completedAt: status === RequestStatus.COMPLETED ? new Date(requestedAt.getTime() + 70 * 60_000) : null, cancelledAt: status === RequestStatus.CANCELLED ? new Date(requestedAt.getTime() + 8 * 60_000) : null };
});

const documentOwners = [...organizations.slice(0, 140), ...ambulanceOrgs];
const documents: Prisma.DocumentCreateManyInput[] = Array.from({ length: 200 }, (_, n) => {
  const expired = n % 11 === 0;
  const expiresAt = expired ? date(-(30 + n)) : date(120 + n);
  return { id: `document-${n + 1}`, organizationId: documentOwners[n % documentOwners.length].id, vehicleId: n < 60 ? vehicles[n].id : null, type: ["registration", "license", "accreditation", "fire-safety", "vehicle-registration"][n % 5], title: `Synthetic ${["Registration", "Operating License", "Accreditation", "Fire Safety Certificate", "Vehicle Registration"][n % 5]}`, fileUrl: "/file.svg", issuedAt: date(-(400 + n)), expiresAt, status: expired ? DocumentStatus.EXPIRED : n % 7 === 0 ? DocumentStatus.EXPIRING : DocumentStatus.ACTIVE };
});
const notifications: Prisma.NotificationCreateManyInput[] = Array.from({ length: 400 }, (_, n) => ({ id: `notification-${n + 1}`, userId: users[(n * 29) % users.length].id, kind: ["appointment", "enquiry", "thought", "spotlight", "document", "ambulance", "verification"][n % 7], title: ["Appointment updated", "New enquiry", "Thought received a Pulse", "Spotlight status changed", "Document review reminder", "Ambulance request update", "Profile verification update"][n % 7], message: "Synthetic development notification for connected SureCure workflow testing.", href: ["/patient/appointments", "/vendor/enquiries", "/health-thoughts", "/spotlight", "/documents", "/ambulance/requests", "/settings"][n % 7], readAt: n % 3 === 0 ? date(-(n % 20)) : null, createdAt: date(-(n % 30), n % 8) }));
const enquiries: Prisma.EnquiryCreateManyInput[] = Array.from({ length: 150 }, (_, n) => ({ id: `enquiry-${n + 1}`, userId: patients[(n * 17) % patients.length].id, organizationId: organizations[(n * 11) % organizations.length].id, subject: ["Service information", "Appointment availability", "Home service enquiry", "Corporate care enquiry"][n % 4], message: "Please share the applicable process, availability, and next steps for this synthetic enquiry.", status: ["NEW", "IN_PROGRESS", "RESOLVED"][n % 3], createdAt: date(-(n % 80)) }));
const medicalRepItems: Prisma.MedicalRepItemCreateManyInput[] = medreps.flatMap((owner, ownerIndex) => Array.from({ length: 12 }, (_, n) => {
  const kind = ["CONTACT", "CONTACT", "PRODUCT", "VISIT", "VISIT", "FOLLOW_UP"][n % 6];
  const professional = doctors[(ownerIndex * 7 + n) % doctors.length];
  const organization = hospitals[(ownerIndex * 5 + n) % hospitals.length];
  const scheduledAt = date((n % 8) + 1, n % 7);
  const data = kind === "CONTACT" ? { name: professional.displayName, type: "doctor", specialty: specialties[(ownerIndex + n) % specialties.length], organization: organization.name, location: `${organization.locality}, ${organization.city}`, relationshipStatus: ["excellent", "good", "fair"][n % 3], lastVisit: date(-(n + 2)).toISOString().slice(0, 10), image: professional.avatarUrl } : kind === "PRODUCT" ? { name: `SureCure Portfolio ${ownerIndex + 1}-${n + 1}`, category: ["Cardiology", "Diagnostics", "Wellness"][n % 3], keyUse: "Synthetic development product information for professional workflow testing.", targetSpecialties: [specialties[n % specialties.length]], discussionCount: n * 3 } : kind === "VISIT" ? { professional: professional.displayName, organization: organization.name, date: scheduledAt.toISOString().slice(0, 10), time: `${String(9 + (n % 8)).padStart(2, "0")}:00`, purpose: "Professional product and service discussion", productsDiscussed: [`Portfolio ${n + 1}`], notes: n % 2 ? "Follow-up information requested." : undefined } : { contact: professional.displayName, organization: organization.name, reason: "Share requested professional information and record the outcome.", dueDate: scheduledAt.toISOString().slice(0, 10), relatedProduct: `Portfolio ${n + 1}` };
  return { id: `medrep-item-${ownerIndex + 1}-${n + 1}`, ownerUserId: owner.id, kind, status: kind === "VISIT" ? ["scheduled", "confirmed", "completed"][n % 3] : kind === "FOLLOW_UP" ? ["upcoming", "due-today", "completed"][n % 3] : "active", data, scheduledAt };
}));

async function clearSeedData() {
  await prisma.ambulanceCrew.deleteMany({ where: { id: { startsWith: "crew-" } } });
  await prisma.$transaction([
    prisma.spotlightCampaign.deleteMany({ where: { dataOrigin: ORIGIN } }),
    prisma.organization.deleteMany({ where: { dataOrigin: ORIGIN } }),
    prisma.user.deleteMany({ where: { dataOrigin: ORIGIN } }),
  ]);
}

async function createAll() {
  await clearSeedData();
  await prisma.user.createMany({ data: users });
  await prisma.patientProfile.createMany({ data: patientProfiles });
  await prisma.professionalProfile.createMany({ data: professionalProfiles });
  await prisma.organization.createMany({ data: organizations });
  await prisma.organizationMembership.createMany({ data: memberships });
  await prisma.department.createMany({ data: departments });
  await prisma.doctorAffiliation.createMany({ data: affiliations });
  await prisma.availabilitySlot.createMany({ data: availability });
  await prisma.media.createMany({ data: media });
  await prisma.thought.createMany({ data: thoughts });
  await prisma.thoughtMedia.createMany({ data: thoughtMedia });
  await prisma.thoughtPulse.createMany({ data: pulses });
  await prisma.thoughtComment.createMany({ data: comments });
  await prisma.keptThought.createMany({ data: kept });
  await prisma.follow.createMany({ data: follows });
  await prisma.appointment.createMany({ data: appointments });
  await prisma.savedEntity.createMany({ data: saved });
  await prisma.review.createMany({ data: reviews });
  await prisma.spotlightPlan.createMany({ data: plans, skipDuplicates: true });
  await prisma.spotlightCampaign.createMany({ data: campaigns });
  await prisma.ambulanceVehicle.createMany({ data: vehicles });
  await prisma.ambulanceCrew.createMany({ data: crew });
  await prisma.crewAssignment.createMany({ data: assignments });
  await prisma.ambulanceCoverage.createMany({ data: coverage });
  await prisma.ambulanceRequest.createMany({ data: requests });
  await prisma.document.createMany({ data: documents });
  await prisma.notification.createMany({ data: notifications });
  await prisma.enquiry.createMany({ data: enquiries });
  await prisma.medicalRepItem.createMany({ data: medicalRepItems });
}

async function report() {
  const counts = await Promise.all([
    prisma.user.count(), prisma.patientProfile.count(), prisma.professionalProfile.count({ where: { entityType: EntityType.DOCTOR } }),
    prisma.professionalProfile.count({ where: { entityType: EntityType.VETERINARIAN } }), prisma.organization.count(), prisma.department.count(),
    prisma.thought.count(), prisma.thoughtComment.count(), prisma.thoughtPulse.count(), prisma.keptThought.count(), prisma.follow.count(),
    prisma.appointment.count(), prisma.savedEntity.count(), prisma.review.count(), prisma.spotlightCampaign.count(), prisma.document.count(),
    prisma.notification.count(), prisma.enquiry.count(), prisma.ambulanceVehicle.count(), prisma.ambulanceCrew.count(), prisma.ambulanceRequest.count(),
  ]);
  const labels = ["Users", "Patients", "Doctors", "Vet Doctors", "Organizations", "Departments", "Thoughts", "Comments", "Pulses", "Kept Thoughts", "Follows", "Appointments", "Saved Providers", "Reviews", "Spotlight Campaigns", "Documents", "Notifications", "Enquiries", "Ambulance Vehicles", "Ambulance Crew", "Ambulance Requests"];
  console.log("SureCure deterministic development seed complete");
  labels.forEach((label, n) => console.log(`${label}: ${counts[n]}`));
}

try {
  await createAll();
  await report();
} finally {
  await prisma.$disconnect();
}

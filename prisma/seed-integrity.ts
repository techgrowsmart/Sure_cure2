import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { CampaignStatus, DataOrigin, DocumentStatus, EntityType, UserRole, VehicleStatus } from "../src/generated/prisma/enums.js";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required for seed integrity tests.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Seed integrity failure: ${message}`);
}

try {
  const expectedRoles = new Map<UserRole, number>([
    [UserRole.PATIENT, 300], [UserRole.DOCTOR, 100], [UserRole.VETERINARIAN, 35],
    [UserRole.MEDICAL_REPRESENTATIVE, 35], [UserRole.VENDOR_ADMIN, 55], [UserRole.AMBULANCE_USER, 20],
    [UserRole.FACILITY_STAFF, 35], [UserRole.OTHER_PROFESSIONAL, 20],
  ]);
  const [users, roles, duplicateEmails, duplicateSlugs, thoughts, invalidAppointments, activeExpiredDocuments, campaigns, invalidActiveAssignments, orphanCampaignOwners] = await Promise.all([
    prisma.user.count({ where: { dataOrigin: DataOrigin.SEED } }),
    prisma.user.groupBy({ by: ["role"], where: { dataOrigin: DataOrigin.SEED }, _count: true }),
    prisma.$queryRaw<Array<{ email: string }>>`SELECT email FROM "User" GROUP BY email HAVING COUNT(*) > 1`,
    prisma.$queryRaw<Array<{ slug: string }>>`SELECT slug FROM (SELECT slug FROM "ProfessionalProfile" UNION ALL SELECT slug FROM "Organization") s GROUP BY slug HAVING COUNT(*) > 1`,
    prisma.thought.count({ where: { dataOrigin: DataOrigin.SEED } }),
    prisma.appointment.count({ where: { status: { in: ["UPCOMING", "CONFIRMED"] }, scheduledStart: { lt: new Date() } } }),
    prisma.document.count({ where: { status: DocumentStatus.ACTIVE, expiresAt: { lt: new Date() } } }),
    prisma.spotlightCampaign.count({ where: { dataOrigin: DataOrigin.SEED } }),
    prisma.crewAssignment.count({ where: { active: true, vehicle: { status: { in: [VehicleStatus.MAINTENANCE, VehicleStatus.OFFLINE] } } } }),
    prisma.$queryRaw<Array<{ id: string }>>`SELECT c.id FROM "SpotlightCampaign" c LEFT JOIN "User" u ON u.id = c."ownerUserId" WHERE u.id IS NULL`,
  ]);
  assert(users === 600, `expected 600 seeded users, found ${users}`);
  roles.forEach((row) => assert(row._count === expectedRoles.get(row.role), `${row.role} expected ${expectedRoles.get(row.role)}, found ${row._count}`));
  assert(roles.length === expectedRoles.size, "one or more expected roles are absent");
  assert(duplicateEmails.length === 0, "duplicate email addresses exist");
  assert(duplicateSlugs.length === 0, "canonical profile slugs are not globally unique");
  assert(thoughts === 210, `expected 210 Thoughts, found ${thoughts}`);
  assert(invalidAppointments === 0, "past appointment is marked upcoming/confirmed");
  assert(activeExpiredDocuments === 0, "expired document is marked active");
  assert(campaigns === 65, `expected 65 Spotlight campaigns, found ${campaigns}`);
  assert(invalidActiveAssignments === 0, "crew is actively assigned to an offline/maintenance vehicle");
  assert(orphanCampaignOwners.length === 0, "Spotlight owner is missing");
  assert(await prisma.professionalProfile.count({ where: { entityType: EntityType.DOCTOR } }) === 100, "expected 100 canonical human Doctors");
  assert(await prisma.professionalProfile.count({ where: { entityType: EntityType.VETERINARIAN } }) === 35, "expected 35 canonical Vet Doctors");
  assert(await prisma.spotlightCampaign.count({ where: { status: CampaignStatus.ACTIVE, seededPaidState: false } }) === 0, "active seed campaign is not explicitly marked as seeded paid state");
  console.log("Seed integrity: PASS (600 users and connected domain invariants verified)");
} finally {
  await prisma.$disconnect();
}

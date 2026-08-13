import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { scryptSync, timingSafeEqual } from "node:crypto";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is required. Copy .env.example to .env.local before running npm test.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
test.after(async () => prisma.$disconnect());

test("seeded platform has the documented role distribution", async () => {
  const [users, patients, doctors, vets, medreps] = await Promise.all([prisma.user.count(), prisma.patientProfile.count(), prisma.user.count({ where: { role: "DOCTOR" } }), prisma.user.count({ where: { role: "VETERINARIAN" } }), prisma.user.count({ where: { role: "MEDICAL_REPRESENTATIVE" } })]);
  assert.deepEqual({ users, patients, doctors, vets, medreps }, { users: 600, patients: 300, doctors: 100, vets: 35, medreps: 35 });
});
test("development account credentials and connected domains work", async () => { const patient = await prisma.user.findUniqueOrThrow({ where: { email: "patient.001@surecure.local" } }); const expected = patient.passwordHash.split("$").at(-1)!; const actual = scryptSync("SureCureDemo!2026", "surecure-development-seed", 64).toString("hex"); assert.equal(timingSafeEqual(Buffer.from(actual), Buffer.from(expected)), true); const counts = await Promise.all([prisma.organization.count(), prisma.thought.count(), prisma.appointment.count(), prisma.spotlightCampaign.count(), prisma.ambulanceRequest.count()]); counts.forEach(count => assert.ok(count > 0)); });
test("main discovery categories are populated from PostgreSQL", async () => { for (const types of [["HOSPITAL", "CLINIC"], ["LAB", "DIAGNOSTIC_CENTRE"], ["BLOOD_BANK"], ["PHARMACY"], ["VET_CLINIC"], ["PET_CARE"], ["AMBULANCE_PROVIDER"]] as const) assert.ok(await prisma.organization.count({ where: { type: { in: [...types] } } }) > 0); });
test("every seeded public profile has a canonical unique route key", async () => { const [professionals, organizations] = await Promise.all([prisma.professionalProfile.findMany({ select: { id: true, slug: true, user: { select: { status: true } } } }), prisma.organization.findMany({ select: { id: true, slug: true } })]); assert.ok(professionals.length >= 170); assert.ok(organizations.length >= 190); const keys = [...professionals.flatMap(item => [item.id, item.slug]), ...organizations.flatMap(item => [item.id, item.slug])]; assert.equal(new Set(keys).size, keys.length); assert.equal(professionals.every(item => item.user.status === "ACTIVE"), true); });
test("operational repository has no Dhruvaa or machine-specific path dependency", async () => { const files = ["compose.yml", "compose.production.yml", ".env.example", "Dockerfile", "prisma.config.ts", "src/lib/db/prisma.ts"]; for (const file of files) { const value = (await readFile(file, "utf8")).toLowerCase(); assert.doesNotMatch(value, /dhruvaa?|\/media\/sai\/|new volume1|file:\/\/\/media/); } });

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('PATIENT', 'DOCTOR', 'VETERINARIAN', 'MEDICAL_REPRESENTATIVE', 'VENDOR_ADMIN', 'AMBULANCE_USER', 'FACILITY_STAFF', 'OTHER_PROFESSIONAL');

-- CreateEnum
CREATE TYPE "EntityType" AS ENUM ('DOCTOR', 'VETERINARIAN', 'MEDICAL_REPRESENTATIVE', 'HOSPITAL', 'CLINIC', 'LAB', 'DIAGNOSTIC_CENTRE', 'BLOOD_BANK', 'PHARMACY', 'VET_CLINIC', 'PET_CARE', 'AMBULANCE_PROVIDER', 'MEDREP_COMPANY');

-- CreateEnum
CREATE TYPE "OrganizationType" AS ENUM ('HOSPITAL', 'CLINIC', 'LAB', 'DIAGNOSTIC_CENTRE', 'BLOOD_BANK', 'PHARMACY', 'VET_CLINIC', 'PET_CARE', 'AMBULANCE_PROVIDER', 'MEDREP_COMPANY');

-- CreateEnum
CREATE TYPE "MembershipRole" AS ENUM ('OWNER', 'ADMIN', 'DISPATCHER', 'FLEET_MANAGER', 'OPERATIONS', 'STAFF', 'NURSE', 'TECHNICIAN');

-- CreateEnum
CREATE TYPE "RecordStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "ThoughtStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED', 'SCHEDULED');

-- CreateEnum
CREATE TYPE "PulseType" AS ENUM ('HEARTBEAT', 'CLEAR', 'BACKING', 'UPLIFT', 'GRATEFUL');

-- CreateEnum
CREATE TYPE "AppointmentStatus" AS ENUM ('REQUESTED', 'CONFIRMED', 'UPCOMING', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ConsultationMode" AS ENUM ('IN_PERSON', 'VIDEO', 'HOME_VISIT');

-- CreateEnum
CREATE TYPE "CampaignStatus" AS ENUM ('DRAFT', 'SCHEDULED', 'ACTIVE', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "CampaignPlanCode" AS ENUM ('LOCAL_PULSE', 'CITY_FOCUS', 'PRIORITY_REACH');

-- CreateEnum
CREATE TYPE "GeoLevel" AS ENUM ('CITY', 'DISTRICT', 'STATE');

-- CreateEnum
CREATE TYPE "VehicleType" AS ENUM ('BLS', 'ALS', 'ICU_AMBULANCE', 'PATIENT_TRANSPORT');

-- CreateEnum
CREATE TYPE "VehicleStatus" AS ENUM ('AVAILABLE', 'ASSIGNED', 'MAINTENANCE', 'OFFLINE');

-- CreateEnum
CREATE TYPE "CrewRole" AS ENUM ('DRIVER', 'PARAMEDIC', 'EMT');

-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('REQUESTED', 'ACCEPTED', 'VEHICLE_ASSIGNED', 'DISPATCHED', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('ACTIVE', 'EXPIRING', 'EXPIRED', 'PENDING');

-- CreateEnum
CREATE TYPE "DataOrigin" AS ENUM ('SEED', 'PLATFORM');

-- CreateTable
CREATE TABLE "User" (
    "id" VARCHAR(64) NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "passwordHash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "displayName" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "status" "RecordStatus" NOT NULL DEFAULT 'ACTIVE',
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'PLATFORM',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PatientProfile" (
    "id" VARCHAR(64) NOT NULL,
    "userId" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "gender" TEXT,
    "preferredLanguage" TEXT NOT NULL,
    "communicationPreferences" JSONB NOT NULL,
    "emergencyContact" JSONB,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'SEED',

    CONSTRAINT "PatientProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProfessionalProfile" (
    "id" VARCHAR(64) NOT NULL,
    "userId" TEXT NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "bio" TEXT NOT NULL,
    "medicalSystem" TEXT,
    "specialties" TEXT[],
    "languages" TEXT[],
    "education" JSONB NOT NULL,
    "experienceYears" INTEGER NOT NULL,
    "consultationFee" INTEGER,
    "consultationModes" "ConsultationMode"[],
    "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false,
    "whatsappNumber" TEXT,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'SEED',

    CONSTRAINT "ProfessionalProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Organization" (
    "id" VARCHAR(64) NOT NULL,
    "type" "OrganizationType" NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "about" TEXT NOT NULL,
    "logoUrl" TEXT NOT NULL,
    "coverUrl" TEXT NOT NULL,
    "galleryUrls" TEXT[],
    "services" TEXT[],
    "phone" TEXT NOT NULL,
    "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false,
    "whatsappNumber" TEXT,
    "address" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "open24Hours" BOOLEAN NOT NULL DEFAULT false,
    "hours" JSONB NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'SEED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrganizationMembership" (
    "id" VARCHAR(80) NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "role" "MembershipRole" NOT NULL,

    CONSTRAINT "OrganizationMembership_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Department" (
    "id" VARCHAR(80) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Department_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DoctorAffiliation" (
    "id" VARCHAR(90) NOT NULL,
    "professionalId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "departmentId" TEXT,
    "primary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "DoctorAffiliation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AvailabilitySlot" (
    "id" VARCHAR(90) NOT NULL,
    "professionalId" TEXT NOT NULL,
    "weekday" INTEGER NOT NULL,
    "startMinute" INTEGER NOT NULL,
    "endMinute" INTEGER NOT NULL,
    "mode" "ConsultationMode" NOT NULL,

    CONSTRAINT "AvailabilitySlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Media" (
    "id" VARCHAR(90) NOT NULL,
    "url" TEXT NOT NULL,
    "alt" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "professionalId" TEXT,
    "organizationId" TEXT,

    CONSTRAINT "Media_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Thought" (
    "id" VARCHAR(80) NOT NULL,
    "authorUserId" TEXT NOT NULL,
    "authorOrganizationId" TEXT,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "topicIds" TEXT[],
    "status" "ThoughtStatus" NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'SEED',

    CONSTRAINT "Thought_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ThoughtMedia" (
    "id" VARCHAR(90) NOT NULL,
    "thoughtId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "alt" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "ThoughtMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ThoughtPulse" (
    "id" VARCHAR(100) NOT NULL,
    "thoughtId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "PulseType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ThoughtPulse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ThoughtComment" (
    "id" VARCHAR(90) NOT NULL,
    "thoughtId" TEXT NOT NULL,
    "authorUserId" TEXT NOT NULL,
    "parentId" TEXT,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ThoughtComment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KeptThought" (
    "id" VARCHAR(100) NOT NULL,
    "thoughtId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "KeptThought_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Follow" (
    "id" VARCHAR(100) NOT NULL,
    "followerUserId" TEXT NOT NULL,
    "targetUserId" TEXT NOT NULL,

    CONSTRAINT "Follow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Appointment" (
    "id" VARCHAR(90) NOT NULL,
    "patientUserId" TEXT NOT NULL,
    "providerUserId" TEXT NOT NULL,
    "organizationId" TEXT,
    "createdByUserId" TEXT NOT NULL,
    "status" "AppointmentStatus" NOT NULL,
    "mode" "ConsultationMode" NOT NULL,
    "scheduledStart" TIMESTAMP(3) NOT NULL,
    "scheduledEnd" TIMESTAMP(3) NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavedEntity" (
    "id" VARCHAR(100) NOT NULL,
    "userId" TEXT NOT NULL,
    "professionalId" TEXT,
    "organizationId" TEXT,

    CONSTRAINT "SavedEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" VARCHAR(90) NOT NULL,
    "authorUserId" TEXT NOT NULL,
    "professionalId" TEXT,
    "organizationId" TEXT,
    "rating" INTEGER NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpotlightPlan" (
    "id" VARCHAR(40) NOT NULL,
    "code" "CampaignPlanCode" NOT NULL,
    "name" TEXT NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "durationHours" INTEGER NOT NULL,
    "rankingWeight" DOUBLE PRECISION NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "SpotlightPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpotlightCampaign" (
    "id" VARCHAR(90) NOT NULL,
    "ownerUserId" TEXT NOT NULL,
    "organizationId" TEXT,
    "promoterEntityType" "EntityType" NOT NULL,
    "promoterEntityId" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "status" "CampaignStatus" NOT NULL,
    "geoLevel" "GeoLevel" NOT NULL,
    "geoCode" TEXT NOT NULL,
    "geoName" TEXT NOT NULL,
    "placementScopes" TEXT[],
    "startsAt" TIMESTAMP(3),
    "endsAt" TIMESTAMP(3),
    "seededPaidState" BOOLEAN NOT NULL DEFAULT true,
    "impressions" INTEGER NOT NULL DEFAULT 0,
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "dataOrigin" "DataOrigin" NOT NULL DEFAULT 'SEED',

    CONSTRAINT "SpotlightCampaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Document" (
    "id" VARCHAR(90) NOT NULL,
    "ownerUserId" TEXT,
    "organizationId" TEXT,
    "vehicleId" TEXT,
    "type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "issuedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "status" "DocumentStatus" NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" VARCHAR(90) NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "readAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Enquiry" (
    "id" VARCHAR(90) NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Enquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AmbulanceVehicle" (
    "id" VARCHAR(80) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "registrationNumber" TEXT NOT NULL,
    "type" "VehicleType" NOT NULL,
    "status" "VehicleStatus" NOT NULL,
    "capacity" INTEGER NOT NULL,

    CONSTRAINT "AmbulanceVehicle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AmbulanceCrew" (
    "id" VARCHAR(80) NOT NULL,
    "userId" TEXT,
    "name" TEXT NOT NULL,
    "role" "CrewRole" NOT NULL,
    "certification" TEXT NOT NULL,

    CONSTRAINT "AmbulanceCrew_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CrewAssignment" (
    "id" VARCHAR(90) NOT NULL,
    "crewId" TEXT NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "shiftStart" TIMESTAMP(3) NOT NULL,
    "shiftEnd" TIMESTAMP(3) NOT NULL,
    "active" BOOLEAN NOT NULL,

    CONSTRAINT "CrewAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AmbulanceCoverage" (
    "id" VARCHAR(80) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "radiusKm" INTEGER NOT NULL,

    CONSTRAINT "AmbulanceCoverage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AmbulanceRequest" (
    "id" VARCHAR(90) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "patientUserId" TEXT NOT NULL,
    "vehicleId" TEXT,
    "status" "RequestStatus" NOT NULL,
    "pickupAddress" TEXT NOT NULL,
    "destinationAddress" TEXT NOT NULL,
    "requestedAt" TIMESTAMP(3) NOT NULL,
    "acceptedAt" TIMESTAMP(3),
    "dispatchedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "cancelledAt" TIMESTAMP(3),

    CONSTRAINT "AmbulanceRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");

-- CreateIndex
CREATE INDEX "User_role_status_idx" ON "User"("role", "status");

-- CreateIndex
CREATE INDEX "User_city_state_idx" ON "User"("city", "state");

-- CreateIndex
CREATE UNIQUE INDEX "PatientProfile_userId_key" ON "PatientProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ProfessionalProfile_userId_key" ON "ProfessionalProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ProfessionalProfile_slug_key" ON "ProfessionalProfile"("slug");

-- CreateIndex
CREATE INDEX "ProfessionalProfile_entityType_medicalSystem_idx" ON "ProfessionalProfile"("entityType", "medicalSystem");

-- CreateIndex
CREATE INDEX "ProfessionalProfile_specialties_idx" ON "ProfessionalProfile" USING GIN ("specialties");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_slug_key" ON "Organization"("slug");

-- CreateIndex
CREATE INDEX "Organization_type_city_idx" ON "Organization"("type", "city");

-- CreateIndex
CREATE INDEX "Organization_latitude_longitude_idx" ON "Organization"("latitude", "longitude");

-- CreateIndex
CREATE INDEX "OrganizationMembership_organizationId_role_idx" ON "OrganizationMembership"("organizationId", "role");

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationMembership_userId_organizationId_key" ON "OrganizationMembership"("userId", "organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "Department_organizationId_name_key" ON "Department"("organizationId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "DoctorAffiliation_professionalId_organizationId_key" ON "DoctorAffiliation"("professionalId", "organizationId");

-- CreateIndex
CREATE INDEX "AvailabilitySlot_professionalId_weekday_idx" ON "AvailabilitySlot"("professionalId", "weekday");

-- CreateIndex
CREATE INDEX "Thought_status_publishedAt_idx" ON "Thought"("status", "publishedAt" DESC);

-- CreateIndex
CREATE INDEX "Thought_authorUserId_status_idx" ON "Thought"("authorUserId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "ThoughtMedia_thoughtId_position_key" ON "ThoughtMedia"("thoughtId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "ThoughtPulse_thoughtId_userId_key" ON "ThoughtPulse"("thoughtId", "userId");

-- CreateIndex
CREATE INDEX "ThoughtComment_thoughtId_createdAt_idx" ON "ThoughtComment"("thoughtId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "KeptThought_thoughtId_userId_key" ON "KeptThought"("thoughtId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Follow_followerUserId_targetUserId_key" ON "Follow"("followerUserId", "targetUserId");

-- CreateIndex
CREATE INDEX "Appointment_patientUserId_scheduledStart_idx" ON "Appointment"("patientUserId", "scheduledStart" DESC);

-- CreateIndex
CREATE INDEX "Appointment_providerUserId_scheduledStart_idx" ON "Appointment"("providerUserId", "scheduledStart");

-- CreateIndex
CREATE UNIQUE INDEX "SavedEntity_userId_professionalId_organizationId_key" ON "SavedEntity"("userId", "professionalId", "organizationId");

-- CreateIndex
CREATE INDEX "Review_professionalId_rating_idx" ON "Review"("professionalId", "rating");

-- CreateIndex
CREATE INDEX "Review_organizationId_rating_idx" ON "Review"("organizationId", "rating");

-- CreateIndex
CREATE UNIQUE INDEX "SpotlightPlan_code_key" ON "SpotlightPlan"("code");

-- CreateIndex
CREATE INDEX "SpotlightCampaign_status_geoLevel_geoCode_idx" ON "SpotlightCampaign"("status", "geoLevel", "geoCode");

-- CreateIndex
CREATE INDEX "Notification_userId_createdAt_idx" ON "Notification"("userId", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "AmbulanceVehicle_registrationNumber_key" ON "AmbulanceVehicle"("registrationNumber");

-- CreateIndex
CREATE INDEX "AmbulanceVehicle_organizationId_status_idx" ON "AmbulanceVehicle"("organizationId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "AmbulanceCrew_userId_key" ON "AmbulanceCrew"("userId");

-- CreateIndex
CREATE INDEX "CrewAssignment_crewId_active_idx" ON "CrewAssignment"("crewId", "active");

-- CreateIndex
CREATE INDEX "CrewAssignment_vehicleId_active_idx" ON "CrewAssignment"("vehicleId", "active");

-- CreateIndex
CREATE INDEX "AmbulanceRequest_organizationId_status_idx" ON "AmbulanceRequest"("organizationId", "status");

-- AddForeignKey
ALTER TABLE "PatientProfile" ADD CONSTRAINT "PatientProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProfessionalProfile" ADD CONSTRAINT "ProfessionalProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganizationMembership" ADD CONSTRAINT "OrganizationMembership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganizationMembership" ADD CONSTRAINT "OrganizationMembership_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Department" ADD CONSTRAINT "Department_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DoctorAffiliation" ADD CONSTRAINT "DoctorAffiliation_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "ProfessionalProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DoctorAffiliation" ADD CONSTRAINT "DoctorAffiliation_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DoctorAffiliation" ADD CONSTRAINT "DoctorAffiliation_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AvailabilitySlot" ADD CONSTRAINT "AvailabilitySlot_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "ProfessionalProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Media" ADD CONSTRAINT "Media_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "ProfessionalProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Media" ADD CONSTRAINT "Media_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Thought" ADD CONSTRAINT "Thought_authorUserId_fkey" FOREIGN KEY ("authorUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Thought" ADD CONSTRAINT "Thought_authorOrganizationId_fkey" FOREIGN KEY ("authorOrganizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtMedia" ADD CONSTRAINT "ThoughtMedia_thoughtId_fkey" FOREIGN KEY ("thoughtId") REFERENCES "Thought"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtPulse" ADD CONSTRAINT "ThoughtPulse_thoughtId_fkey" FOREIGN KEY ("thoughtId") REFERENCES "Thought"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtPulse" ADD CONSTRAINT "ThoughtPulse_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtComment" ADD CONSTRAINT "ThoughtComment_thoughtId_fkey" FOREIGN KEY ("thoughtId") REFERENCES "Thought"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtComment" ADD CONSTRAINT "ThoughtComment_authorUserId_fkey" FOREIGN KEY ("authorUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ThoughtComment" ADD CONSTRAINT "ThoughtComment_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "ThoughtComment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KeptThought" ADD CONSTRAINT "KeptThought_thoughtId_fkey" FOREIGN KEY ("thoughtId") REFERENCES "Thought"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KeptThought" ADD CONSTRAINT "KeptThought_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Follow" ADD CONSTRAINT "Follow_followerUserId_fkey" FOREIGN KEY ("followerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Follow" ADD CONSTRAINT "Follow_targetUserId_fkey" FOREIGN KEY ("targetUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_patientUserId_fkey" FOREIGN KEY ("patientUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_providerUserId_fkey" FOREIGN KEY ("providerUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedEntity" ADD CONSTRAINT "SavedEntity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedEntity" ADD CONSTRAINT "SavedEntity_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "ProfessionalProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedEntity" ADD CONSTRAINT "SavedEntity_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_authorUserId_fkey" FOREIGN KEY ("authorUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_professionalId_fkey" FOREIGN KEY ("professionalId") REFERENCES "ProfessionalProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpotlightCampaign" ADD CONSTRAINT "SpotlightCampaign_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpotlightCampaign" ADD CONSTRAINT "SpotlightCampaign_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpotlightCampaign" ADD CONSTRAINT "SpotlightCampaign_planId_fkey" FOREIGN KEY ("planId") REFERENCES "SpotlightPlan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "AmbulanceVehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Enquiry" ADD CONSTRAINT "Enquiry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Enquiry" ADD CONSTRAINT "Enquiry_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceVehicle" ADD CONSTRAINT "AmbulanceVehicle_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceCrew" ADD CONSTRAINT "AmbulanceCrew_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CrewAssignment" ADD CONSTRAINT "CrewAssignment_crewId_fkey" FOREIGN KEY ("crewId") REFERENCES "AmbulanceCrew"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CrewAssignment" ADD CONSTRAINT "CrewAssignment_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "AmbulanceVehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceCoverage" ADD CONSTRAINT "AmbulanceCoverage_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceRequest" ADD CONSTRAINT "AmbulanceRequest_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceRequest" ADD CONSTRAINT "AmbulanceRequest_patientUserId_fkey" FOREIGN KEY ("patientUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AmbulanceRequest" ADD CONSTRAINT "AmbulanceRequest_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "AmbulanceVehicle"("id") ON DELETE SET NULL ON UPDATE CASCADE;

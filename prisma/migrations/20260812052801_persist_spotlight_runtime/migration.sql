-- CreateEnum
CREATE TYPE "SpotlightPaymentStatus" AS ENUM ('CREATED', 'PENDING', 'PAID', 'FAILED', 'REFUNDED');

-- CreateEnum
CREATE TYPE "SpotlightEventType" AS ENUM ('IMPRESSION', 'CLICK', 'PROFILE_VISIT');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "CampaignStatus" ADD VALUE 'AWAITING_PAYMENT';
ALTER TYPE "CampaignStatus" ADD VALUE 'PAID';
ALTER TYPE "CampaignStatus" ADD VALUE 'PAUSED';
ALTER TYPE "CampaignStatus" ADD VALUE 'PAYMENT_FAILED';
ALTER TYPE "CampaignStatus" ADD VALUE 'REJECTED';

-- AlterTable
ALTER TABLE "SpotlightCampaign" ADD COLUMN     "amountPaise" INTEGER,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'INR',
ADD COLUMN     "paymentStatus" "SpotlightPaymentStatus" NOT NULL DEFAULT 'CREATED',
ADD COLUMN     "profileVisits" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "SpotlightPayment" (
    "id" VARCHAR(90) NOT NULL,
    "campaignId" TEXT NOT NULL,
    "ownerUserId" TEXT NOT NULL,
    "provider" TEXT NOT NULL DEFAULT 'RAZORPAY',
    "amountPaise" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'INR',
    "status" "SpotlightPaymentStatus" NOT NULL,
    "razorpayOrderId" TEXT NOT NULL,
    "razorpayPaymentId" TEXT,
    "receipt" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SpotlightPayment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpotlightEvent" (
    "id" VARCHAR(90) NOT NULL,
    "campaignId" TEXT NOT NULL,
    "type" "SpotlightEventType" NOT NULL,
    "placement" TEXT NOT NULL,
    "broadGeo" JSONB NOT NULL,
    "viewerRole" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dedupeToken" TEXT NOT NULL,

    CONSTRAINT "SpotlightEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpotlightWebhookEvent" (
    "id" VARCHAR(120) NOT NULL,
    "processedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SpotlightWebhookEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SpotlightPayment_razorpayOrderId_key" ON "SpotlightPayment"("razorpayOrderId");

-- CreateIndex
CREATE UNIQUE INDEX "SpotlightPayment_razorpayPaymentId_key" ON "SpotlightPayment"("razorpayPaymentId");

-- CreateIndex
CREATE UNIQUE INDEX "SpotlightPayment_receipt_key" ON "SpotlightPayment"("receipt");

-- CreateIndex
CREATE INDEX "SpotlightPayment_ownerUserId_createdAt_idx" ON "SpotlightPayment"("ownerUserId", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "SpotlightEvent_dedupeToken_key" ON "SpotlightEvent"("dedupeToken");

-- CreateIndex
CREATE INDEX "SpotlightEvent_campaignId_occurredAt_idx" ON "SpotlightEvent"("campaignId", "occurredAt");

-- AddForeignKey
ALTER TABLE "SpotlightPayment" ADD CONSTRAINT "SpotlightPayment_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "SpotlightCampaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpotlightPayment" ADD CONSTRAINT "SpotlightPayment_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpotlightEvent" ADD CONSTRAINT "SpotlightEvent_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "SpotlightCampaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

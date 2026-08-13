-- CreateTable
CREATE TABLE "MedicalRepItem" (
    "id" VARCHAR(100) NOT NULL,
    "ownerUserId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "scheduledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MedicalRepItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MedicalRepItem_ownerUserId_kind_status_idx" ON "MedicalRepItem"("ownerUserId", "kind", "status");

-- AddForeignKey
ALTER TABLE "MedicalRepItem" ADD CONSTRAINT "MedicalRepItem_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

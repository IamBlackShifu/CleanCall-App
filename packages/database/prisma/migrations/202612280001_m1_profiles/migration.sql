-- CleanCall M1: schema only; no real identity data.
CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'CLEANER', 'ADMIN');
CREATE TYPE "VettingStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'NEEDS_INFORMATION');
CREATE TABLE "User" ("id" TEXT NOT NULL, "email" TEXT NOT NULL, "role" "UserRole" NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "User_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE TABLE "CustomerProfile" ("id" TEXT NOT NULL, "userId" TEXT NOT NULL, "firstName" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "CustomerProfile_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "CustomerProfile_userId_key" ON "CustomerProfile"("userId");
CREATE TABLE "CleanerProfile" ("id" TEXT NOT NULL, "userId" TEXT NOT NULL, "displayName" TEXT NOT NULL, "hourlyRatePence" INTEGER NOT NULL, "vettingStatus" "VettingStatus" NOT NULL DEFAULT 'PENDING', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "CleanerProfile_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "CleanerProfile_userId_key" ON "CleanerProfile"("userId");
CREATE INDEX "CleanerProfile_vettingStatus_idx" ON "CleanerProfile"("vettingStatus");
CREATE TABLE "ServiceArea" ("id" TEXT NOT NULL, "cleanerProfileId" TEXT NOT NULL, "outwardCode" TEXT NOT NULL, CONSTRAINT "ServiceArea_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "ServiceArea_cleanerProfileId_outwardCode_key" ON "ServiceArea"("cleanerProfileId", "outwardCode");
CREATE INDEX "ServiceArea_outwardCode_idx" ON "ServiceArea"("outwardCode");
ALTER TABLE "CustomerProfile" ADD CONSTRAINT "CustomerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CleanerProfile" ADD CONSTRAINT "CleanerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ServiceArea" ADD CONSTRAINT "ServiceArea_cleanerProfileId_fkey" FOREIGN KEY ("cleanerProfileId") REFERENCES "CleanerProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

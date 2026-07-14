-- CreateEnum
CREATE TYPE "JobSearchStatus" AS ENUM ('ACTIVELY_LOOKING', 'CASUALLY_LOOKING', 'OPEN_TO_BETTER_OFFERS', 'NOT_LOOKING_NOW');

-- CreateEnum
CREATE TYPE "Availability" AS ENUM ('IMMEDIATE', 'DAYS_15', 'DAYS_30', 'DAYS_60', 'DAYS_90', 'CUSTOM');

-- CreateEnum
CREATE TYPE "PreferredJobType" AS ENUM ('FULL_TIME', 'CONTRACT', 'INTERNSHIP', 'FREELANCE', 'PART_TIME');

-- CreateEnum
CREATE TYPE "ExperienceLevel" AS ENUM ('FRESHER', 'JUNIOR', 'MID_LEVEL', 'SENIOR', 'LEAD', 'MANAGER');

-- CreateEnum
CREATE TYPE "CareerSwitchIntent" AS ENUM ('SAME_FIELD', 'SWITCHING_ROLE', 'SWITCHING_INDUSTRY');

-- CreateEnum
CREATE TYPE "RelocationPreference" AS ENUM ('YES', 'NO', 'MAYBE');

-- CreateEnum
CREATE TYPE "VisaSponsorshipNeed" AS ENUM ('YES', 'NO', 'NOT_SURE');

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "inferredExperienceLevel" "ExperienceLevel";

-- CreateTable
CREATE TABLE "JobPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "targetJobTitle" TEXT,
    "suggestedJobTitles" TEXT[],
    "targetExperienceLevel" "ExperienceLevel",
    "jobSearchStatus" "JobSearchStatus",
    "availability" "Availability",
    "customAvailabilityDays" INTEGER,
    "preferredWorkModes" "WorkMode"[],
    "preferredJobTypes" "PreferredJobType"[],
    "careerSwitchIntent" "CareerSwitchIntent",
    "relocationPreference" "RelocationPreference",
    "visaSponsorshipNeed" "VisaSponsorshipNeed",
    "preferredIndustries" TEXT[],
    "preferredLanguages" TEXT[],
    "expectedSalaryText" TEXT,
    "isSalaryPrivate" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JobPreference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PreferredLocation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "countryCode" TEXT,
    "countryName" TEXT,
    "stateCode" TEXT,
    "stateName" TEXT,
    "cityName" TEXT,
    "remoteScope" TEXT,
    "workMode" "WorkMode" NOT NULL DEFAULT 'UNKNOWN',
    "priority" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PreferredLocation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobPreference_userId_key" ON "JobPreference"("userId");

-- CreateIndex
CREATE INDEX "PreferredLocation_userId_idx" ON "PreferredLocation"("userId");

-- CreateIndex
CREATE INDEX "PreferredLocation_countryCode_idx" ON "PreferredLocation"("countryCode");

-- CreateIndex
CREATE INDEX "PreferredLocation_cityName_idx" ON "PreferredLocation"("cityName");

-- AddForeignKey
ALTER TABLE "JobPreference" ADD CONSTRAINT "JobPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PreferredLocation" ADD CONSTRAINT "PreferredLocation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

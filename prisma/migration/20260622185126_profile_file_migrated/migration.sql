/*
  Warnings:

  - You are about to drop the column `cloudDevOps` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `databases` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `frameworks` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `secondarySkills` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "cloudDevOps",
DROP COLUMN "databases",
DROP COLUMN "frameworks",
DROP COLUMN "secondarySkills",
ADD COLUMN     "certifications" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "domainSkills" TEXT[] DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "primarySkills" SET DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "tools" SET DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "languages" SET DEFAULT ARRAY[]::TEXT[];

/*
  Warnings:

  - You are about to drop the column `targetCities` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `targetCountries` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `targetRoles` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "targetCities",
DROP COLUMN "targetCountries",
DROP COLUMN "targetRoles";

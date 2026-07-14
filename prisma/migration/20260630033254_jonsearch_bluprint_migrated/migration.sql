-- CreateTable
CREATE TABLE "JobSearchBlueprint" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "summery" TEXT,
    "readinessScore" INTEGER NOT NULL DEFAULT 0,
    "recommendedRoles" JSONB,
    "searchKeywords" JSONB,
    "avoidRoles" JSONB,
    "strongestSkills" JSONB,
    "skillGaps" JSONB,
    "locationStrategy" JSONB,
    "actionPlan" JSONB,
    "warnings" JSONB,
    "aiModel" TEXT,
    "aiVersion" TEXT,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JobSearchBlueprint_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobSearchBlueprint_userId_key" ON "JobSearchBlueprint"("userId");

-- CreateIndex
CREATE INDEX "JobSearchBlueprint_userId_idx" ON "JobSearchBlueprint"("userId");

-- CreateIndex
CREATE INDEX "JobSearchBlueprint_readinessScore_idx" ON "JobSearchBlueprint"("readinessScore");

-- AddForeignKey
ALTER TABLE "JobSearchBlueprint" ADD CONSTRAINT "JobSearchBlueprint_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

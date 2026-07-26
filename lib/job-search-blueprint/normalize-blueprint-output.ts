import type { JobSearchBlueprintOutput } from "@/lib/validations/job-search-blueprint";

function clampScore(score: number) {
  return Math.max(0, Math.min(100, score));
}

function cleanText(value: string) {
  return value.trim();
}

function cleanStringArray(input: string[]) {
  const seen = new Set<string>();

  return input
    .map((item) => cleanText(item))
    .filter((item) => {
      if (!item) return false;

      const key = item.toLowerCase();

      if (seen.has(key)) return false;

      seen.add(key);

      return true;
    });
}

function normalizeRecommendedRoles(
  roles: JobSearchBlueprintOutput["recommendedRoles"]
) {
  const roleMap = new Map<
    string,
    JobSearchBlueprintOutput["recommendedRoles"][number]
  >();

  for (const role of roles) {

    const cleanedRole = {
      ...role,
      roleTitle: cleanText(role.roleTitle),
      reason: cleanText(role.reason),
      fitScore: clampScore(role.fitScore),
      matchingSkills: cleanStringArray(role.matchingSkills),
      missingSkills: cleanStringArray(role.missingSkills),
      searchKeywords: cleanStringArray(role.searchKeywords),
    
    };

    if (!cleanedRole.roleTitle) continue;

    const key = cleanedRole.roleTitle.toLowerCase();
    const existingRole = roleMap.get(key);

    if (!existingRole || cleanedRole.fitScore > existingRole.fitScore) {    
      roleMap.set(key, cleanedRole);
    }
  }

  return Array.from(roleMap.values()).sort(
    (a, b) => b.fitScore - a.fitScore
  );
}



function normalizeAvoidRoles(
  roles: JobSearchBlueprintOutput["avoidRoles"]
) {
  const roleMap = new Map<
    string,
    JobSearchBlueprintOutput["avoidRoles"][number]
  >();

  for (const role of roles) {
    const cleanedRole = {
      ...role,
      roleTitle: cleanText(role.roleTitle),
      reason: cleanText(role.reason),
    };

    if (!cleanedRole.roleTitle) continue;

    const key = cleanedRole.roleTitle.toLowerCase();

    if (!roleMap.has(key)) {
      roleMap.set(key, cleanedRole);
    }
  }

  return Array.from(roleMap.values());
}

function normalizeSkillGaps(
  gaps: JobSearchBlueprintOutput["skillGaps"]
) {


    const importanceRank: Record<
  JobSearchBlueprintOutput["skillGaps"][number]["importance"],
  number
> = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};
  const gapMap = new Map<   
    string,
    JobSearchBlueprintOutput["skillGaps"][number]
  >();

  for (const gap of gaps) {
    const cleanedGap = {
      ...gap,
      skill: cleanText(gap.skill),
      reason: cleanText(gap.reason),
    };

    if (!cleanedGap.skill) continue;

    const key = cleanedGap.skill.toLowerCase();
    const existingGap = gapMap.get(key);

    if (
      !existingGap ||
      importanceRank[cleanedGap.importance] >
        importanceRank[existingGap.importance]
    ) {
      gapMap.set(key, cleanedGap);
    }
  }

  return Array.from(gapMap.values());
}

function normalizeLocationStrategy(
  locationStrategy: JobSearchBlueprintOutput["locationStrategy"]
) {
  return {
    bestWorkModes: cleanStringArray(locationStrategy.bestWorkModes),
    bestLocations: cleanStringArray(locationStrategy.bestLocations),
    remoteAdvice: cleanText(locationStrategy.remoteAdvice),
  };
}

export function normalizeJobSearchBlueprintOutput(blueprintOutput: JobSearchBlueprintOutput): JobSearchBlueprintOutput {

  return {
    summary: cleanText(blueprintOutput.summary),

    readinessScore: clampScore(blueprintOutput.readinessScore),

    recommendedRoles: normalizeRecommendedRoles(blueprintOutput.recommendedRoles ),

    searchKeywords: cleanStringArray(blueprintOutput.searchKeywords),

    avoidRoles: normalizeAvoidRoles(blueprintOutput.avoidRoles),

    strongestSkills: cleanStringArray(blueprintOutput.strongestSkills),

    skillGaps: normalizeSkillGaps(blueprintOutput.skillGaps),

    locationStrategy: normalizeLocationStrategy(blueprintOutput.locationStrategy),

    actionPlan: cleanStringArray(blueprintOutput.actionPlan),

    warnings: cleanStringArray(blueprintOutput.warnings),
  };

}
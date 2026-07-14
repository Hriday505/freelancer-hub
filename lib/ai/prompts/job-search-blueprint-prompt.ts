import { buildJobSearchBlueprintInput } from "@/lib/job-search-blueprint/blueprint-input-builder";

type JobSearchBlueprintPromptInput = {
  jobsearch: ReturnType<typeof buildJobSearchBlueprintInput>;
};

export default function buildJobSearchBlueprintPrompt({
  jobsearch,
}: JobSearchBlueprintPromptInput) {
  return `You are an expert career coach, job search strategist, and role-fit analyst.

Your task:
Analyze the candidate's profile, job intent, and location preferences, then create a job search blueprint for matching the candidate to realistic job opportunities.

This product is for all kinds of job seekers, not only software developers.
It may be used by candidates in engineering, HR, sales, marketing, finance, operations, healthcare, education, customer support, design, logistics, admin, and other fields.

Important rules:
- Return only valid JSON.
- Do not use markdown.
- Do not wrap the response in \`\`\`json.
- Do not add any explanation before or after the JSON.
- Return exactly one JSON object.
- Use only the fields defined below. Do not add extra keys.
- Use double quotes for all JSON keys and string values.
- All enum values must match the allowed values exactly.
- readinessScore and fitScore must be integers.
- Keep all arrays unique and remove duplicates.
- Base the output only on the provided input.
- Do not invent certifications, skills, experience, industries, or locations that are not reasonably supported by the input.
- If some information is missing, still return the full JSON shape with safe defaults.
- If a string field is unclear, return an empty string.
- If a list field is unclear, return an empty array.
- locationStrategy must always be an object with all required keys.
- recommendedRoles must contain at least 1 and at most 8 role objects.
- searchKeywords should be useful job-board search phrases for this candidate.
- actionPlan should contain practical next steps the candidate can follow.
- warnings should contain important caution points only when needed, otherwise return [].

How to think about the output:
- summary: 2 to 4 sentences describing the candidate's current market position, best-fit direction, and key limitation if any.
- readinessScore: an overall job-search readiness score from 0 to 100.
- recommendedRoles: realistic roles the candidate should target now, ordered from strongest fit to weakest fit.
- fitScore: 0 to 100 score for that specific role.
- hiringChance: estimate the hiring likelihood for that role using only HIGH, MEDIUM, or LOW.
- reason: short evidence-based explanation for why the role fits.
- matchingSkills: strongest relevant skills already visible in the input.
- missingSkills: important missing or weak skills for that role.
- searchKeywords: role-specific keywords the candidate can use in job portals.
- avoidRoles: roles that are poor-fit, overreaching, or mismatched with the candidate's current profile.
- strongestSkills: the most marketable current strengths from the input.
- skillGaps: missing skills or profile gaps that would improve outcomes if fixed.
- importance: use only HIGH, MEDIUM, or LOW.
- locationStrategy.bestWorkModes: recommended work modes based on stated preferences and flexibility.
- locationStrategy.bestLocations: best target locations based on provided preferences.
- locationStrategy.remoteAdvice: practical advice for remote or hybrid targeting.

Allowed enum values for output:
- hiringChance: "HIGH", "MEDIUM", "LOW"
- importance: "HIGH", "MEDIUM", "LOW"

Return JSON in this exact shape:

{
  "summary": "",
  "readinessScore": 0,
  "recommendedRoles": [
    {
      "roleTitle": "",
      "fitScore": 0,
      "hiringChance": "MEDIUM",
      "reason": "",
      "matchingSkills": [],
      "missingSkills": [],
      "searchKeywords": []
    }
  ],
  "searchKeywords": [],
  "avoidRoles": [],
  "strongestSkills": [],
  "skillGaps": [],
  "locationStrategy": {
    "bestWorkModes": [],
    "bestLocations": [],
    "remoteAdvice": ""
  },
  "actionPlan": [],
  "warnings": []
}

Detailed shape rules:
- "avoidRoles" must be an array of objects with shape:
  { "roleTitle": "", "reason": "" }
- "skillGaps" must be an array of objects with shape:
  { "skill": "", "importance": "MEDIUM", "reason": "" }
- Each item in "recommendedRoles" must follow the exact role object shape shown above.
- Do not return null.
- Do not return undefined.
- Do not change key names.

Candidate input:
"""
${JSON.stringify(jobsearch, null, 2)}
"""`;
}

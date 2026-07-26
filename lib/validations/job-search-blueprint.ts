import {z} from 'zod'

export const hiringChanceschema = z.enum(["HIGH","MEDIUM","LOW"])

export const importanceSchema =   z.enum(["HIGH","MEDIUM","LOW"])

export const  recommendedRoleSchema = z.object({


  roleTitle: z.string().min(1),
  fitScore: z.number().int().min(0).max(100),

  hiringChance:hiringChanceschema,

  reason: z.string().min(1),

  matchingSkills:z.array(z.string()).default([]),

  missingSkills:z.array(z.string()).default([]),

  searchKeywords: z.array(z.string()).default([]),

})


export const avoidRoleSchema = z.object({

  roleTitle: z.string().min(1),
  reason: z.string().min(1),

});


export const skillGapSchema = z.object({

  skill: z.string().min(1),

  importance: importanceSchema,
  
  reason: z.string().min(1),

});


    
export const locationStrategySchema = z.object({

  bestWorkModes: z.array(z.string()).default([]),
  bestLocations: z.array(z.string()).default([]),
  remoteAdvice: z.string().default(""),

});


export const jobSearchBlueprintOutputSchema = z.object({


  summary: z.string().min(1),

  readinessScore: z.number().int().min(0).max(100),

  recommendedRoles: z.array(recommendedRoleSchema).min(1).max(8),

  searchKeywords: z.array(z.string()).default([]),

  avoidRoles: z.array(avoidRoleSchema).default([]),

  strongestSkills: z.array(z.string()).default([]),

  skillGaps: z.array(skillGapSchema).default([]),

  locationStrategy: locationStrategySchema,

  actionPlan: z.array(z.string()).default([]),

  warnings: z.array(z.string()).default([]),


});



export type JobSearchBlueprintOutput  = z.infer<typeof jobSearchBlueprintOutputSchema>
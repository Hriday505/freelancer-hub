import { z} from 'zod'
export const experienceLevelSchema = z.enum([
  "FRESHER",
  "JUNIOR",
  "MID_LEVEL",
  "SENIOR",
  "LEAD",
  "MANAGER",
]);



export  const resumeDraftInputSchema = z.object({

    resumeText:z.string().min(100,'min length must be 100').max(20000,'max length must be 20000')

})


 export type ResumeDraft = z.infer<typeof resumeDraftInputSchema>



 export const profileDraftOutputSchema = z.object({

 
  fullName: z.string().min(1, "Full name is required"),

  professionalTitle: z.string().min(1, "Professional title is required"),

  totalExperienceYears: z.number().min(0, "Experience cannot be negative"),


  currentCompany: z.string().optional(),

  currentRole: z.string().optional(),

  currentLocation: z.string().optional(),
  

  inferredExperienceLevel: experienceLevelSchema.optional().nullable(),

  portfolioUrl: z.string().trim().optional().transform((val)=> val == "" ? undefined : val )
,
  linkedinUrl: z .string().trim().optional().transform((val)=> val == "" ? undefined : val ),


  githubUrl: z.string().trim().optional().transform((val)=> val == "" ? undefined : val ),

  resumeText: z.string().min(1, "Resume text is required"),

  primarySkills: z.array(z.string()).default([]),


  tools: z.array(z.string()).default([]),

  languages: z.array(z.string()).default([]),

  domainskills: z.array(z.string()).default([]),


  certification: z.array(z.string()).default([]),

  eaducation: z.string().optional(),

  careerGoal: z.string().optional(),
  
})

export type ProfileDraftOutput = z.infer<typeof profileDraftOutputSchema>



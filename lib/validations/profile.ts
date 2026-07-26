import { z } from "zod"
import { ExperienceLevel } from "@/generated/prisma/enums"
import { JobSearchStatus } from "@/generated/prisma/enums";
import { Availability } from "@/generated/prisma/enums";
import { WorkMode } from "@/generated/prisma/enums";
import { PreferredJobType } from "@/generated/prisma/enums";
import {CareerSwitchIntent, RelocationPreference, VisaSponsorshipNeed,} from '@/generated/prisma/enums';


export const profileSchema = z.object({

  
  fullName: z.string().min(1, "Full name is required"),

  professionalTitle: z.string().min(1, "Professional title is required"),

  phone:z.string().optional(),

  totalExperienceYears: z.coerce.number().min(0).max(50),

  inferredExperienceLevel: z.enum(ExperienceLevel).optional(),

  currentCompany: z.string().optional(),

  currentRole: z.string().optional(),

  currentLocation: z.string().optional(),
  
  portfolioUrl: z.string().trim().optional(),

  linkedinUrl: z.string().trim().optional(),

  githubUrl: z.string().trim().optional(),
  resumeText: z.string().min(1, "Resume text is required"),

  primarySkills: z.array(z.string()).default([]),

  tools: z.array(z.string()).default([]),

  education: z.array(z.string()).default([]),

  languages:z.array(z.string()).default([]),

  domainSkills: z.array(z.string()).default([]),

  certifications:z.array(z.string()).default([]),

  careerGoal: z.string().optional(),


})

const optionalNumberFromForm = z.preprocess(
  (value) => {
    if (value === "" || value === undefined || value === null) {
      return undefined;
    }

    return Number(value);
  },
  z.number().int().min(1).max(365).optional()
);


export const jobPreferenceSchema = z
  .object({
    targetJobTitle: z
      .string()
      .trim()
      .min(1, "Target job title is required"),

    suggestedJobTitles:  z.array(z.string()).default([]),

    targetExperienceLevel: z.enum(ExperienceLevel).optional(),

    jobSearchStatus: z.enum(JobSearchStatus).optional(),

    availability: z.enum(Availability).optional(),

    customAvailabilityDays: optionalNumberFromForm,
    preferredWorkModes: z
      .array(z.enum(WorkMode))
      .min(1, "Select at least one preferred work mode")
      .default([]),

    preferredJobTypes: z
      .array(z.enum(PreferredJobType))
      .min(1, "Select at least one preferred job type")
      .default([]),

    careerSwitchIntent: z.enum(CareerSwitchIntent).optional(),

    relocationPreference: z.enum(RelocationPreference).optional(),

    visaSponsorshipNeed: z.enum(VisaSponsorshipNeed).optional(),

    preferredIndustries:  z.array(z.string()).default([]),

    preferredLanguages:  z.array(z.string()).default([]),

   expectedSalaryText: z.string().optional(),

    isSalaryPrivate: z.boolean().default(true),
  })

  
  .superRefine((data, ctx) => {
    if (data.availability === "CUSTOM" && !data.customAvailabilityDays) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customAvailabilityDays"],
        message: "Custom availability days is required",
      });
    }

    if (data.availability !== "CUSTOM" && data.customAvailabilityDays) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customAvailabilityDays"],
        message:
          "Custom availability days should only be used when availability is custom",
      });
    }
  });


 export const preferredLocationSchema = z
  .object({
    countryCode: z.string().optional(),
    countryName: z.string().optional(),

    stateCode:  z.string().optional(),
    stateName: z.string().optional(),

    cityName: z.string().optional(),

    workMode: z.enum(WorkMode),

    remoteScope:  z.string().optional(),

    priority: z.coerce.number().int().min(1).default(1),
  })
  .superRefine((data, ctx) => {
    if (data.workMode === "REMOTE") {
      if (!data.remoteScope) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["remoteScope"],
          message: "Remote scope is required for remote work",
        });
      }
    }

    if (data.workMode === "HYBRID" || data.workMode === "ONSITE") {
      if (!data.countryName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["countryName"],
          message: "Country is required for hybrid or onsite work",
        });
      }

      if (!data.cityName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cityName"],
          message: "City is required for hybrid or onsite work",
        });
      }
    }
  });

export const preferredLocationsSchema = z
  .array(preferredLocationSchema)
  .min(1, "Add at least one preferred location");

  export const profileFormSchema = z.object({
   
    profile:profileSchema,
    jobPreference:jobPreferenceSchema,
    preferredLocations:preferredLocationsSchema

  })


export type ProfileInput = z.infer<typeof profileFormSchema>
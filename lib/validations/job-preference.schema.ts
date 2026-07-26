import {z} from 'zod'

import { JobSearchStatus } from '@/generated/prisma/enums' 
import { Availability } from '@/generated/prisma/enums'
import { PreferredJobType } from '@/generated/prisma/enums'
import { ExperienceLevel } from '@/generated/prisma/enums'
import {CareerSwitchIntent} from '@/generated/prisma/enums'
import {RelocationPreference} from '@/generated/prisma/enums'
import {VisaSponsorshipNeed} from '@/generated/prisma/enums'
import {WorkMode} from '@/generated/prisma/enums'


const stringArrayField = z.array(z.string().trim()).default([])


export const   jobPreferenceSchema  = z.object({



      targetJobTitle: z.string().trim().min(1, "Target job title is required"),

      suggestedJobTitles: stringArrayField,

      targetExperienceLevel:  z.enum(ExperienceLevel).nullable().optional(),

      jobSearchStatus:z.enum(JobSearchStatus).nullable().optional(),

      availability: z.enum(Availability).optional().nullable(),
      customAvailabilityDays: z.coerce.number().int().min(1).max(365).optional().nullable(),

      preferredWorkModes: z.enum(WorkMode)
,
      preferredJobTypes: z.enum(PreferredJobType),

      careerSwitchIntent: z.enum(CareerSwitchIntent).nullable().optional(),

      relocationPreference: z.enum(RelocationPreference).nullable().optional(),

      visaSponsorshipNeed: z.enum(VisaSponsorshipNeed).optional().nullable(),
      preferredIndustries: stringArrayField,
      preferredLanguages: stringArrayField,

      expectedSalaryText: z.string().trim().optional().default(""),
      isSalaryPrivate: z.boolean().default(true),

  })


  .superRefine((data, ctx) => {

    if (data.availability === "CUSTOM" && !data.customAvailabilityDays) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customAvailabilityDays"],
        message: "Custom availability days is required when availability is custom",
      });
    }

    if (data.availability !== "CUSTOM" && data.customAvailabilityDays) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customAvailabilityDays"],
        message: "Custom availability days should only be used when availability is custom",
      });
    }

    if (data.preferredWorkModes.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredWorkModes"],
        message: "Select at least one preferred work mode",
      });
    }

    if (data.preferredJobTypes.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["preferredJobTypes"],
        message: "Select at least one preferred job type",
      });
    }



})

export type JobPreferenceInput = z.infer<typeof jobPreferenceSchema>;
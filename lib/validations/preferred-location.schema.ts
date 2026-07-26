import { z } from "zod";
import { WorkMode } from "@/generated/prisma/enums";


export const preferredLocationSchema = z
  .object({
    countryCode: z.string().trim().optional().default(""),
    countryName: z.string().trim().optional().default(""),

    stateCode: z.string().trim().optional().default(""),
    stateName: z.string().trim().optional().default(""),

    cityName: z.string().trim().optional().default(""),

    workMode: z.enum(WorkMode),

    remoteScope: z.string().trim().optional().default(""),

    priority: z.coerce.number().int().min(1).default(1),
  })


  .superRefine((data, ctx) => {
    if (data.workMode === "REMOTE") {
      if (!data.remoteScope) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["remoteScope"],
          message: "Remote scope is required for remote work preference",
        });
      }
    }

    if (data.workMode === "ONSITE" || data.workMode === "HYBRID") {
      if (!data.countryName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["countryName"],
          message: "Country is required for onsite or hybrid location",
        });
      }

      if (!data.cityName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cityName"],
          message: "City is required for onsite or hybrid location",
        });
      }
    }
  });

export const preferredLocationsSchema = z
  .array(preferredLocationSchema)
  .min(1, "Add at least one preferred location");

export type PreferredLocationInput = z.infer<typeof preferredLocationSchema>;
export type PreferredLocationsInput = z.infer<typeof preferredLocationsSchema>;
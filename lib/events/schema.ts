import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(1, "Title is Required"),
  description: z.string().optional(),
  startTime: z.string(),
  endTime: z.string(),
  location: z.string().optional(),
});

export const UpdateEventSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is Required"),
  description: z.string().optional(),
  startTime: z.string(),
  endTime: z.string(),
  location: z.string().optional(),
});

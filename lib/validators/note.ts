import { z } from "zod";

{
  /*notes schema for input filed data validity for integrity of data */
}

{
  /*schema mould  for  create notes */
}

export const CreateNotesSchema = z.object({
  title: z.string().max(120).optional().nullable(),
  content: z.string().min(1, "content is required"),
  isPinned: z.boolean().optional(),
  tags: z.string().optional().nullable(),
});

{
  /*schema mould  for  update notes */
}
export const UpdateNotesSchema = z.object({
  id: z.string().min(1),
  title: z.string().max(120).optional().nullable(),
  content: z.string().min(1, "content is required"),
  isPinned: z.boolean().optional(),
  tags: z.string().optional().nullable(),
});

{
  /*schema mould  for  query a note */
}
export const ListNotesQuerySchema = z.object({
  search: z.string().optional(),
  tag: z.string().optional(),
  pinned: z.enum(["all", "true", "false"]).optional(),
  sort: z.enum(["updated_desc", "created_desc"]).optional(),
});

import { z } from "zod"
export const noteSchema = z.object({
  title: z.string().nonempty("Title is required"),
  content: z.string().nonempty("Content is required"),
})
export type NoteSchemaType = z.infer<typeof noteSchema>

import {z} from 'zod'

export const createSubjectSchema = z.object({
    name: z.string().trim().min(1, "Subject name must be at least 1 character.").max(20, "Subject name must not exceed 20 character."),
    description: z.string().trim().max(200, "Description must not exceed 200 character.").optional()
})

export const editSubjectSchema = z.object({
    name: z.string().trim().max(20, "Subject name must not exceed 20 character.").optional(),
    description: z.string().max(200, "Description must not exceed 200 character.").optional()
})

export type CreateSubjectPayload = z.infer<typeof createSubjectSchema>
export type EditSubjectPayload = z.infer<typeof editSubjectSchema>
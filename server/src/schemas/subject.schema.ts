import { z } from 'zod'

export const createSubjectSchema = z.object({
    body: z.object({
        name: z.string().min(1).max(255),
        decription: z.string().max(200).optional()
    })
})

export const editSubjectSchema = z.object({
    params: z.object({
        subjectId: z.string().trim().min(10).max(200)
    }),
    body: z.object({
        name: z.string().trim().max(20, "Subject name must not exceed 20 character.").optional(),
        description: z.string().trim().max(200, "Description must not exceed 200 character.").optional()
    })
})
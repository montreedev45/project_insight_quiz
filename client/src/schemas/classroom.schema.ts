import {z} from 'zod'

export const createClassroomSchema = z.object({
    name: z.string().trim().min(1, "Classroom name must be at least 1 character.").max(20, "Subject name must not exceed 20 character."),
    subjectId: z.string().trim().min(1, "Please select a subject.")
})

export type CreateClassroomPayload = z.infer<typeof createClassroomSchema>
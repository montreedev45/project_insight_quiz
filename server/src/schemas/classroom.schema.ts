import { z } from 'zod'

export const createClassroomSchema = z.object({
    body: z.object({
        name: z.string().min(1).max(100),
        subjectId: z.string().trim().min(1, "Please select a subject")
    })
})

export const classroomEnrollment = z.object({
    body: z.object({
        classroomId: z.string().min(6).max(100)
    })
})
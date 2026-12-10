import type { Prisma } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export const createSubject = async (subjectName: string, subjectDescription: string, teacherId: string) => {
    const existingSubject = await prisma.subject.findFirst({ where: { name: subjectName, teacher_id: teacherId } })
    if (existingSubject) throw new Error("Subject name already exists")

    const subject = await prisma.subject.create({
        data: { name: subjectName, description: subjectDescription, teacher_id: teacherId },
        include: {
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true
                }
            }
        }
    })
    if (!subject) throw new Error("Create subject failed")

    const { created_at: _created_at, teacher_id: _teacher_id, teacher, ...baseSubject } = subject
    const safeSubject = {
        ...baseSubject,
        teacher: {
            id: teacher.id,
            first_name: teacher.first_name,
            last_name: teacher.last_name,
        }
    }

    return { subject: safeSubject };
}


export const getAllSubjects = async (teacherId: string) => {
    const subjects = await prisma.subject.findMany({
        where: { teacher_id: teacherId },
        select: {
            id: true,
            name: true,
            description: true,
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true
                }
            }
        }

    })

    if (!subjects) throw new Error("Get subjects failed")
    return { subjects };
}


type EditSubjectInput = {
    name?: string | undefined;
    description?: string | undefined;
};

export const editSubject = async (subjectId: string, input: EditSubjectInput) => {
    const updateData: Prisma.SubjectUpdateInput = {};

    if (input.name !== undefined) {
        const trimmedName = input.name.trim();
        if (!trimmedName) {
            throw new Error("Subject name cannot be empty.");
        }
        updateData.name = trimmedName;
    }

    if (input.description !== undefined) {
        updateData.description = input.description.trim();
    }

    const subject = await prisma.subject.update({
        where: { id: subjectId },
        data: updateData,
        select: {
            id: true,
            name: true,
            description: true,
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                },
            },
        },
    });

    return { subject };
};
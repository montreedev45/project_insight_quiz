import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js"

export const createClassroom = async (subjectId: string, teacherId: string, classroomName: string, code: string) => {
    const existingSubject = await prisma.subject.findUnique({
        where: { id: subjectId },
    });
    if (!existingSubject) throw new Error("Subject not found");

    const existingClassroom = await prisma.classroom.findFirst({
        where: { subject_id: subjectId, name: classroomName }
    });
    if (existingClassroom) throw new Error("Classroom name already exits");

    const classroom = await prisma.classroom.create({
        data: {
            subject_id: subjectId,
            teacher_id: teacherId,
            name: classroomName,
            code: code
        },
        include: {
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true
                }
            }
        }
    });
    if (!classroom) throw new Error("Add classroom failed");

    return { classroom };
}

export const getAllClassrooms = async (teacherId: string) => {
    const classrooms = await prisma.classroom.findMany({
        where: { teacher_id: teacherId },
        select: {
            id: true,
            name: true,
            code: true,
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true
                }
            }
        }
    })

    if (!classrooms) throw new Error("Get all classrooms failed")
    return { classrooms }
}

export const classroomEnrollment = async (classroomId: string, studentId: string) => {
    const existingClassroom = await prisma.classroom.findUnique({ where: { id: classroomId } })
    if (!existingClassroom) throw new Error("Classroom not found")

    const existingStudent = await prisma.user.findUnique({ where: { id: studentId } })
    if (!existingStudent) throw new Error("Student not found")

    const enrollment = await prisma.classroomEnrollment.create({ data: { classroom_id: classroomId, student_id: studentId } })
    if (!enrollment) throw new Error("Enrollment failed")

    return enrollment
}

type EditSubjectInput = {
    name?: string | undefined;
};

export const editClassroom = async (classroomId: string, input: EditSubjectInput) => {
    const updateData: Prisma.ClassroomUpdateInput = {}

    if (input.name !== undefined) {
        const trimmedName = input.name.trim();
        if (!trimmedName) {
            throw new Error("Classroom name cannot be empty.");
        }
        updateData.name = trimmedName;
    }

    const classroom = await prisma.classroom.update({
        where: { id: classroomId },
        data: updateData,
        select: {
            id: true,
            name: true,
            code: true,
            teacher: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                },
            },
        },
    })

    return { classroom }
}
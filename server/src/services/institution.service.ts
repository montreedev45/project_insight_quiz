import { prisma } from "../lib/prisma.js"

export const getInstitutions = async () => {
    const institutions = await prisma.institution.findMany({
        select: { id: true, name: true }
    });

    return { institutions };
}
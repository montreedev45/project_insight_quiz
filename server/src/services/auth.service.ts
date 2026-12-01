import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'
import { Role } from '@prisma/client'

export const login = async (email: string, password: string) => {
    const user = await prisma.user.findUnique({
        where: { email },
        include: {
            Institution: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });

    if (!user) {
        throw new Error("Incorrect email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
        throw new Error("Incorrect email or password");
    }

    const {
        password_hash: _passwordHash,
        created_at: _createdAt,
        institution_id: _institution_id,
        Institution,
        ...baseUser
    } = user;

    const safeUser = {
        ...baseUser,
        institution: Institution
            ? { id: Institution.id, name: Institution.name }
            : null,
    };

    const token = jwt.sign(
        { userId: safeUser.id, role: safeUser.role },
        process.env.JWT_SECRET as string,
        { expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as any }
    );

    return { user: safeUser, token };
};

export const register = async (email: string, role: Role, password: string, firstName: string, lastName: string, institution_id: string) => {
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) throw new Error("Email already exists")

    //hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);


    const user = await prisma.user.create({
        data: {
            email,
            role,
            password_hash: password_hash,
            first_name: firstName,
            last_name: lastName,
            institution_id
        },
        include: {
            Institution: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })

    if (!user) {
        throw new Error("Register failed")
    }

    const {
        password_hash: _passwordHash,
        created_at: _created_at,
        institution_id: _institution_id,
        Institution,
        ...baseUser
    } = user;

    const safeUser = {
        ...baseUser,
        institution: Institution
            ? { id: Institution.id, name: Institution.name }
            : null
    }

    const token = jwt.sign(
        { userId: safeUser.id, role: safeUser.role },
        process.env.JWT_SECRET as string,
        { expiresIn: (process.env.JWT_EXPIRES_IN || '1d') as any }
    )

    return { user: safeUser, token };
}

export const checkAuth = async (userId: string) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            Institution: {
                select: {
                    id: true,
                    name: true,
                }
            }
        }
    })

    if (!user) {
        throw new Error("Unauthorized: User information not found")
    }

    const { password_hash: _passwordHash, created_at: _created_at, institution_id: _institution_id, Institution, ...baseUser } = user;
    const safeUser = { ...baseUser, institution: Institution ? { id: Institution.id, name: Institution.name } : null }

    return { user: safeUser };
}
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import type { Response } from "express";
import * as classroomService from '../services/classroom.service.js'


export const createClassroom = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, subjectId } = req.body
        const teacherId = req.user?.userId
        if (!teacherId) {
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" })
            return
        }

        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        const data = await classroomService.createClassroom(subjectId, teacherId, name, code)
        res.status(200).json({ success: true, data, message: "Create classroom successfully." })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getAllClassrooms = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const teacherId = req.user?.userId
        if (!teacherId) {
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" })
            return
        }

        const data = await classroomService.getAllClassrooms(teacherId)
        res.status(200).json({ success: true, data, message: "Get all classrooms successfully." })
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message })
    }
}

export const editClassroom = async (req: AuthRequest, res: Response): Promise<void> => {
    try {

        const { classroomId } = req.params
        const { name } = req.body

        if (!classroomId || typeof classroomId !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid classroom ID.",
            });
            return;
        }

        if (name !== undefined && typeof name !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid classroom name.",
            });
            return;
        }

        const payload: {
            name?: string | undefined
        } = {}

        if (name !== undefined) {
            payload.name = name
        }

        const data = await classroomService.editClassroom(classroomId, payload)
        res.status(200).json({ success: true, data, message: "Edit classroom successfully." })
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message })
    }
}

export const classroomEnrollment = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const studentId = req.user?.userId
        const { classroomId } = req.body

        if (!studentId) {
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" });
            return;
        }

        const data = await classroomService.classroomEnrollment(classroomId, studentId)
        res.status(200).json({ success: true, data })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}
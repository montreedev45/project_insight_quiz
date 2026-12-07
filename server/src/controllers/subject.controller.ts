import type { Response } from "express"
import type { AuthRequest } from "../middlewares/auth.middleware.js"
import * as subjectService from '../services/subject.service.js'

export const createSubject = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const teacherId = req.user?.userId
        const { name, description } = req.body

        if (!teacherId) {
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" });
            return;
        }

        const data = await subjectService.createSubject(name, description, teacherId)
        res.status(200).json({ success: true, data, message: "Create subject successfully" })
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getAllSubjects = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const teacherId = req.user?.userId

        if (!teacherId) { 
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" }) 
            return;
        }

        const data = await subjectService.getAllSubjects(teacherId)
        
        res.status(200).json({success: true, data, message: "Get all subjects successfully"})
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message })
    }
}
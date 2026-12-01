import type { Request, Response } from 'express';
import * as authService from '../services/auth.service.js'
import type { AuthRequest } from '../middlewares/auth.middleware.js';

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        const data = await authService.login(email, password)
        res.status(200).json({ success: true, data, message: "Login successfully" })
    } catch (error: any) {
        res.status(401).json({ success: false, message: error.message })
    }
}

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, role, password, firstName, lastName, institution_id } = req.body

        const data = await authService.register(email, role, password, firstName, lastName, institution_id)
        res.status(200).json({ success: true, data, message: "Register successfully" })
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message })
    }
}

export const checkAuth = async(req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user?.userId
        if (!userId) {
            res.status(401).json({ success: false, message: "Unauthorized: User information not found" });
            return;
        }

        const data = await authService.checkAuth(userId)
        res.status(200).json({ success: true, data})
    } catch (error: any) {
        res.status(401).json({ success: false, message: error.message })
    }
}
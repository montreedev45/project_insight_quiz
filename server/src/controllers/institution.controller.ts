import type { Request, Response } from 'express';
import * as institutionService from '../services/institution.service.js'

export const getInstitutions = async (req: Request, res: Response) => {
    try {
        const data = await institutionService.getInstitutions();
        res.status(200).json({ success: true, data, message: "Fetch institutions successfully" })
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message })
    }
}
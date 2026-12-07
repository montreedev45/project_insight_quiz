import { Router } from "express";
import * as institutionController from '../controllers/institution.controller.js'
const router = Router()

router.get('/', institutionController.getInstitutions)

export default router;
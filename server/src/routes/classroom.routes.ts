import { Router } from "express";
import { validate } from "../middlewares/validate.middleware.js";
import * as classroomValidate from '../schemas/classroom.schema.js'
import * as classroomController from '../controllers/classroom.controller.js'
import { verifyToken, verifyTeacher } from "../middlewares/auth.middleware.js";
const router = Router()

router.post('/', verifyToken, verifyTeacher, validate(classroomValidate.createClassroomSchema), classroomController.createClassroom)
router.get('/', verifyToken, verifyTeacher, classroomController.getAllClassrooms)
router.patch('/:classroomId', verifyToken, verifyTeacher, validate(classroomValidate.editClassroomSchema), classroomController.editClassroom)
router.post('/enrollment', verifyToken, validate(classroomValidate.classroomEnrollment), classroomController.classroomEnrollment )

export default router;
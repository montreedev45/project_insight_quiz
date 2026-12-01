import { Router } from "express";
import { validate } from "../middlewares/validate.middleware.js";
import * as authController from "../controllers/auth.controller.js"
import * as authValidate from "../schemas/auth.schema.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router()

router.post("/login", validate(authValidate.loginSchema), authController.login)
router.post("/register", validate(authValidate.registerSchema), authController.register)
router.get("/me", verifyToken, authController.checkAuth)
export default router;
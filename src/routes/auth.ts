import { Router } from "express";
import { login, signUp } from "../controllers/auth";
import { signUpSchema, loginSchema } from "../validations/auth";
import { validate } from '../middlewares/validation'

const router = Router()

router.post('/login', validate(loginSchema), login)
router.post('/signUp', validate(signUpSchema), signUp)

export default router
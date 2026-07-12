import { Router } from "express";
import { create, list } from "../controllers/workspace";
import { validate } from '../middlewares/validation'
import { createWorkspaceSchema } from "../validations/workspace";

const router = Router()

router.post('/', validate(createWorkspaceSchema), create)
router.get('/', list)

export default router
import { Router } from "express";
import authRoutes from './auth'
import workspaceRoutes from './workspace'
import workflowRoutes from './workflow'

const router = Router()

router.use('/auth', authRoutes)
router.use('/workspace', workspaceRoutes)
router.use('/workflow', workflowRoutes)
export default router
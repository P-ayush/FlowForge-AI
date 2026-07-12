import { Router } from "express";
import { create, list, get, update, deleteWorkflow, graph, listGraph } from "../controllers/workflow";
import { validate } from '../middlewares/validation'
import { createWorkflowSchema, updateWorkflowSchema } from "../validations/workflow";

const router = Router()

router.post('/', validate(createWorkflowSchema), create)
router.get('/:workflowId', get)
router.get('/', list)
router.put('/:workflowId', validate(updateWorkflowSchema), update)
router.delete('/:workflowId', deleteWorkflow)
router.post('/:workflowId/graph', graph)
router.get('/:workflowId/graph', listGraph)

export default router
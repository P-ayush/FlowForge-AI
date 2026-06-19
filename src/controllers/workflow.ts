import { Request, Response } from "express";
import { Workflow, Workspace, WorkflowNode, WorkflowEdge } from "../models";

export const create = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id
        let { name, description, workspaceId } = req.body
        name = name.trim()
        const workspace = await Workspace.findOne({
            where: {
                id: workspaceId,
                ownerId: userId
            }
        });

        if (!workspace) {
            return res.status(404).json({
                status: false,
                message: "Workspace not found"
            });
        }

        const existingWorkflow = await Workflow.findOne({ where: { workspaceId, name } })
        if (existingWorkflow) {
            return res.status(400).json({
                status: false,
                message: "Workflow with this name exists"
            })
        }
        const workflow = await Workflow.create({ name, createdBy: userId, description, workspaceId })

        return res.status(201).json({
            status: true,
            message: "Workflow created successfully",
            data: workflow
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}
export const list = async (req: Request, res: Response) => {
    try {
        const limit = Math.max(Number(req.query.limit) || 10, 1)
        const offset = Math.max(Number(req.query.offset) || 0, 0);
        const { rows, count } = await Workflow.findAndCountAll({
            where: { createdBy: req.user!.id },
            limit,
            offset,
            order: [["createdAt", "DESC"]]
        });
        return res.status(200).json({
            status: true,
            message: "Workflow listed successfully",
            data: rows,
            pagination: {
                limit,
                offset,
                total: count
            }
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}
export const get = async (req: Request, res: Response) => {
    try {
        const { workflowId } = req.params
        const workflow = await Workflow.findOne({
            where: { createdBy: req.user!.id, id: workflowId }
        });
        if (!workflow) {
            return res.status(404).json({
                status: false,
                message: "Workflow not found"
            });
        }
        return res.status(200).json({
            status: true,
            message: "Workflow fetched successfully",
            data: workflow,
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}

export const update = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id
        let { name, description } = req.body
        const { workflowId } = req.params
        const existingWorkflow = await Workflow.findOne({ where: { id: workflowId, createdBy: userId } })
        if (!existingWorkflow) {
            return res.status(400).json({
                status: false,
                message: "Workflow does not exists"
            })
        }
        if (name) {
            existingWorkflow.name = name
        }
        if (description) {
            existingWorkflow.description = description
        }
        await existingWorkflow.save()

        return res.status(200).json({
            status: true,
            message: "Workflow updated successfully",
            data: existingWorkflow
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}

export const deleteWorkflow = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id
        let { workflowId } = req.params
        const existingWorkflow = await Workflow.findOne({ where: { id: workflowId, createdBy: userId } })
        if (!existingWorkflow) {
            return res.status(400).json({
                status: false,
                message: "Workflow does not exists"
            })
        }
        await Workflow.destroy({ where: { id: workflowId, createdBy: userId } })

        return res.status(200).json({
            status: true,
            message: "Workflow deleted successfully",
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}

export const graph = async (req: Request, res: Response) => {
    try {
        const { nodes = [], edges = [] } = req.body
        const { workflowId } = req.params
        const userId = req.user!.id
        const existingWorkflow = await Workflow.findOne({ where: { id: workflowId, createdBy: userId } })
        if (!existingWorkflow) {
            return res.status(404).json({
                success: false,
                message: "workflow not found"
            })
        }
        await WorkflowNode.destroy({
            where: { workflowId }
        });

        await WorkflowEdge.destroy({
            where: { workflowId }
        });
        if (nodes.length > 0) {
            await WorkflowNode.bulkCreate(
                nodes.map((node: any) => ({
                    id: node.id,
                    workflowId,
                    type: node.type,
                    name: node.name,
                    config: node.config ?? {},
                    positionX: node.positionX,
                    positionY: node.positionY
                }))
            );
        }

        if (edges.length > 0) {
            await WorkflowEdge.bulkCreate(
                edges.map((edge: any) => ({
                    id: edge.id,
                    workflowId,
                    sourceNodeId: edge.sourceNodeId,
                    targetNodeId: edge.targetNodeId
                }))
            );
        }

        return res.status(200).json({
            status: true,
            message: "Workflow graph saved successfully"
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}

export const listGraph = async (req: Request, res: Response) => {
    try {
        const { workflowId } = req.params
        const userId = req.user!.id
        const existingWorkflow = await Workflow.findOne({ where: { id: workflowId, createdBy: userId } })
        if (!existingWorkflow) {
            return res.status(404).json({
                success: false,
                message: "workflow not found"
            })
        }
        const [nodes, edges] = await Promise.all([
            WorkflowNode.findAll({ where: { workflowId } }),
            WorkflowEdge.findAll({ where: { workflowId } })
        ]);

        return res.status(200).json({
            status: true,
            message: "Workflow graph fetched successfully",
            data: {
                nodes,
                edges
            }
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}
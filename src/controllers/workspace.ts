import { Request, Response } from "express";
import { Workspace } from "../models";

export const create = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.id
        const { name } = req.body
        const sanitizedName = name.trim()
        const existingWorkspace = await Workspace.findOne({ where: { ownerId: userId, name: sanitizedName } })
        if (existingWorkspace) {
            return res.status(400).json({
                status: false,
                message: "Workspace with this name exists"
            })
        }
        const workspace = await Workspace.create({ name: sanitizedName, ownerId: userId })

        return res.status(201).json({
            status: true,
            message: "Workspace created successfully",
            data: workspace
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
        const userId = req.user!.id
        const { rows, count } = await Workspace.findAndCountAll({
            where: { ownerId: userId },
            limit,
            offset,
            order: [["createdAt", "DESC"]]
        });
        return res.status(200).json({
            status: true,
            message: "Workspace listed successfully",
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
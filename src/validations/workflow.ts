import Joi from "joi";

export const createWorkflowSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required(),
    description: Joi.string().trim().min(3).max(100).required(),
    workspaceId: Joi.string().required()
});

export const updateWorkflowSchema = Joi.object({
    name: Joi.string().trim().min(3).max(30).required(),
    description: Joi.string().trim().min(3).max(100).required(),
});


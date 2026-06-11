import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class WorkflowExecution extends Model {
    declare id: string;
    declare workflowId: string;
    declare triggeredBy: string;
    declare status: string;
    declare startedAt: Date;
    declare completedAt: Date;
}

WorkflowExecution.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        workflowId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        triggeredBy: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM(
                "PENDING",
                "RUNNING",
                "SUCCESS",
                "FAILED"
            ),
            defaultValue: "PENDING",
        },
        startedAt: {
            type: DataTypes.DATE,
        },
        completedAt: {
            type: DataTypes.DATE,
        },
    },
    {
        sequelize,
        tableName: "workflow_executions",
        timestamps: true,
        underscored: true,
    }
);

export default WorkflowExecution;
import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class WorkflowNode extends Model {
    declare id: string;
    declare workflowId: string;
    declare type: string;
    declare name: string;
    declare config: object;
    declare positionX: number;
    declare positionY: number;
}

WorkflowNode.init(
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
        type: {
            type: DataTypes.ENUM(
                "TRIGGER",
                "AI",
                "HTTP",
                "EMAIL",
                "DELAY"
            ),
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        config: {
            type: DataTypes.JSONB,
            defaultValue: {},
        },
        positionX: {
            type: DataTypes.FLOAT,
            defaultValue: 0,
        },
        positionY: {
            type: DataTypes.FLOAT,
            defaultValue: 0,
        },
    },
    {
        sequelize,
        tableName: "workflow_nodes",
        timestamps: true,
        underscored: true,
    }
);

export default WorkflowNode;
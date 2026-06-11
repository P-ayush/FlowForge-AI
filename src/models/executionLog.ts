import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class ExecutionLog extends Model {
    declare id: string;
    declare executionId: string;
    declare nodeId: string;
    declare status: string;
    declare input: object;
    declare output: object;
    declare error: string;
}

ExecutionLog.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        executionId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        nodeId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        input: {
            type: DataTypes.JSONB,
        },
        output: {
            type: DataTypes.JSONB,
        },
        error: {
            type: DataTypes.TEXT,
        },
    },
    {
        sequelize,
        tableName: "execution_logs",
        timestamps: true,
        underscored: true,
    }
);

export default ExecutionLog;
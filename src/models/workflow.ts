import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Workflow extends Model {
    declare id: string;
    declare workspaceId: string;
    declare name: string;
    declare description: string;
    declare status: string;
    declare createdBy: string;
}

Workflow.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        workspaceId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        status: {
            type: DataTypes.ENUM(
                "DRAFT",
                "ACTIVE",
                "PAUSED"
            ),
            defaultValue: "DRAFT",
        },
        createdBy: {
            type: DataTypes.UUID,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "workflows",
        timestamps: true,
        underscored: true,
    }
);

export default Workflow;
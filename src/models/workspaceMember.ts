import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class WorkspaceMember extends Model {
    declare id: string;
    declare workspaceId: string;
    declare userId: string;
    declare role: string;
}

WorkspaceMember.init(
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
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM(
                "OWNER",
                "ADMIN",
                "EDITOR",
                "VIEWER"
            ),
            defaultValue: "VIEWER",
        },
    },
    {
        sequelize,
        tableName: "workspace_members",
        timestamps: true,
        underscored: true,
    }
);

export default WorkspaceMember;
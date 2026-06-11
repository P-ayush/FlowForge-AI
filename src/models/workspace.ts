import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Workspace extends Model {
    declare id: string;
    declare name: string;
    declare ownerId: string;
}

Workspace.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        ownerId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: "workspaces",
        timestamps: true,
        underscored: true,
    }
);

export default Workspace;
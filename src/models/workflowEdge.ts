import { Model, DataTypes } from "sequelize";
import sequelize from '../config/database'

class WorkFlowEdge extends Model {
    declare id: string
    declare workflowId: string;
    declare targetNodeId: string;
    declare sourceNodeId: string
}
WorkFlowEdge.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    workflowId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    targetNodeId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    sourceNodeId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
},
    {
        sequelize,
        tableName: "workflow_edges",
        timestamps: true,
        underscored: true,
    }

)

export default WorkFlowEdge
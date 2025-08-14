import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const ActivityLog = sequelize.define("ActivityLog", {
    log_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    action: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    log_time: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: "activity_logs",
    timestamps: false
});

export default ActivityLog;

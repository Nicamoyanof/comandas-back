import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const RestaurantTable = sequelize.define("RestaurantTable", {
    table_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    table_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    status: {
        type: DataTypes.ENUM("free", "occupied", "reserved", "waiting_payment"),
        defaultValue: "free"
    },
    section: {
        type: DataTypes.STRING(50),
        allowNull: true
    }
}, {
    tableName: "restaurant_tables",
    timestamps: false
});

export default RestaurantTable;

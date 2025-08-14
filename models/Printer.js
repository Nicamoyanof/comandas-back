import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Printer = sequelize.define("Printer", {
    printer_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    location: {
        type: DataTypes.ENUM("kitchen", "cashier"),
        allowNull: false
    },
    ip_address: {
        type: DataTypes.STRING(15),
        allowNull: false
    }
}, {
    tableName: "printers",
    timestamps: false
});

export default Printer;

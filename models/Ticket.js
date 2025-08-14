import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Ticket = sequelize.define("Ticket", {
    ticket_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    payment_method: {
        type: DataTypes.ENUM("cash", "card", "qr", "account_credit"),
        allowNull: false
    },
    issued_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: "tickets",
    timestamps: false
});

export default Ticket;

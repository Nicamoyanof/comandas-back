import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const OrderDetail = sequelize.define("OrderDetail", {
    order_detail_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    modifiers: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: "order_details",
    timestamps: false
});

export default OrderDetail;

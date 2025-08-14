import OrderDetail from "../models/OrderDetail.js";

// Get all order details
export const getOrderDetails = async (req, res) => {
    try {
        const orderDetails = await OrderDetail.findAll();
        res.json(orderDetails);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get order detail by ID
export const getOrderDetailById = async (req, res) => {
    try {
        const orderDetail = await OrderDetail.findByPk(req.params.id);
        if (!orderDetail) return res.status(404).json({ message: "Order detail not found" });
        res.json(orderDetail);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create order detail
export const createOrderDetail = async (req, res) => {
    try {
        const { order_id, product_id, quantity, modifiers } = req.body;

        if (!order_id || !product_id || !quantity) {
            return res.status(400).json({ message: "Order ID, Product ID and Quantity are required" });
        }

        const newOrderDetail = await OrderDetail.create({ order_id, product_id, quantity, modifiers });
        res.status(201).json(newOrderDetail);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update order detail
export const updateOrderDetail = async (req, res) => {
    try {
        const { order_id, product_id, quantity, modifiers } = req.body;

        const orderDetail = await OrderDetail.findByPk(req.params.id);
        if (!orderDetail) return res.status(404).json({ message: "Order detail not found" });

        await orderDetail.update({ order_id, product_id, quantity, modifiers });
        res.json({ message: "Order detail updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete order detail
export const deleteOrderDetail = async (req, res) => {
    try {
        const orderDetail = await OrderDetail.findByPk(req.params.id);
        if (!orderDetail) return res.status(404).json({ message: "Order detail not found" });

        await orderDetail.destroy();
        res.json({ message: "Order detail deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

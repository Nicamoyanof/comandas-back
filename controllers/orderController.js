import Order from "../models/Order.js";

// Get all orders
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.findAll();
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get order by ID
export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create order
export const createOrder = async (req, res) => {
    try {
        const { table_id, user_id, status, notes } = req.body;

        if (!user_id) {
            return res.status(400).json({ message: "User ID is required" });
        }

        const newOrder = await Order.create({ table_id, user_id, status, notes });
        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update order
export const updateOrder = async (req, res) => {
    try {
        const { table_id, user_id, status, notes } = req.body;

        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        await order.update({ table_id, user_id, status, notes });
        res.json({ message: "Order updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete order
export const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        await order.destroy();
        res.json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

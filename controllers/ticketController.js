import Ticket from "../models/Ticket.js";

// Get all tickets
export const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.findAll();
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get ticket by ID
export const getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create ticket
export const createTicket = async (req, res) => {
    try {
        const { order_id, total, payment_method } = req.body;

        if (!order_id || !total || !payment_method) {
            return res.status(400).json({ message: "Order ID, Total and Payment Method are required" });
        }

        const newTicket = await Ticket.create({ order_id, total, payment_method });
        res.status(201).json(newTicket);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update ticket
export const updateTicket = async (req, res) => {
    try {
        const { order_id, total, payment_method } = req.body;

        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });

        await ticket.update({ order_id, total, payment_method });
        res.json({ message: "Ticket updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete ticket
export const deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });

        await ticket.destroy();
        res.json({ message: "Ticket deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

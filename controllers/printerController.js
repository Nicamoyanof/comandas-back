import Printer from "../models/Printer.js";

// Get all printers
export const getPrinters = async (req, res) => {
    try {
        const printers = await Printer.findAll();
        res.json(printers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get printer by ID
export const getPrinterById = async (req, res) => {
    try {
        const printer = await Printer.findByPk(req.params.id);
        if (!printer) return res.status(404).json({ message: "Printer not found" });
        res.json(printer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create printer
export const createPrinter = async (req, res) => {
    try {
        const { name, location, ip_address } = req.body;

        if (!name || !location || !ip_address) {
            return res.status(400).json({ message: "Name, Location, and IP Address are required" });
        }

        const newPrinter = await Printer.create({ name, location, ip_address });
        res.status(201).json(newPrinter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update printer
export const updatePrinter = async (req, res) => {
    try {
        const { name, location, ip_address } = req.body;

        const printer = await Printer.findByPk(req.params.id);
        if (!printer) return res.status(404).json({ message: "Printer not found" });

        await printer.update({ name, location, ip_address });
        res.json({ message: "Printer updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete printer
export const deletePrinter = async (req, res) => {
    try {
        const printer = await Printer.findByPk(req.params.id);
        if (!printer) return res.status(404).json({ message: "Printer not found" });

        await printer.destroy();
        res.json({ message: "Printer deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

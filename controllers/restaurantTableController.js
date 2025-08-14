import RestaurantTable from "../models/RestaurantTable.js";

// Get all tables
export const getTables = async (req, res) => {
    try {
        const tables = await RestaurantTable.findAll();
        res.json(tables);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get table by ID
export const getTableById = async (req, res) => {
    try {
        const table = await RestaurantTable.findByPk(req.params.id);
        if (!table) return res.status(404).json({ message: "Table not found" });
        res.json(table);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create table
export const createTable = async (req, res) => {
    try {
        const { table_number, status, section } = req.body;

        if (!table_number) {
            return res.status(400).json({ message: "Table number is required" });
        }

        const newTable = await RestaurantTable.create({
            table_number,
            status: status || "free",
            section
        });

        res.status(201).json(newTable);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update table
export const updateTable = async (req, res) => {
    try {
        const { table_number, status, section } = req.body;

        const table = await RestaurantTable.findByPk(req.params.id);
        if (!table) return res.status(404).json({ message: "Table not found" });

        await table.update({
            table_number,
            status,
            section
        });

        res.json({ message: "Table updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete table
export const deleteTable = async (req, res) => {
    try {
        const table = await RestaurantTable.findByPk(req.params.id);
        if (!table) return res.status(404).json({ message: "Table not found" });

        await table.destroy();
        res.json({ message: "Table deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

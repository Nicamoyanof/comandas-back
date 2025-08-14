import pool from "../db.js";

// Get all roles
export const getRoles = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM roles");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get role by ID
export const getRoleById = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM roles WHERE role_id = ?", [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: "Role not found" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create new role
export const createRole = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ message: "Name is required" });
        const [result] = await pool.query("INSERT INTO roles (name) VALUES (?)", [name]);
        res.status(201).json({ id: result.insertId, name });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update role
export const updateRole = async (req, res) => {
    try {
        const { name } = req.body;
        const [result] = await pool.query("UPDATE roles SET name = ? WHERE role_id = ?", [name, req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: "Role not found" });
        res.json({ message: "Role updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete role
export const deleteRole = async (req, res) => {
    try {
        const [result] = await pool.query("DELETE FROM roles WHERE role_id = ?", [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: "Role not found" });
        res.json({ message: "Role deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

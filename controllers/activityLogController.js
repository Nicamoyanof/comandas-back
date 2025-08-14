import ActivityLog from "../models/ActivityLog.js";

// Get all activity logs
export const getActivityLogs = async (req, res) => {
    try {
        const logs = await ActivityLog.findAll();
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get activity log by ID
export const getActivityLogById = async (req, res) => {
    try {
        const log = await ActivityLog.findByPk(req.params.id);
        if (!log) return res.status(404).json({ message: "Activity log not found" });
        res.json(log);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create activity log
export const createActivityLog = async (req, res) => {
    try {
        const { user_id, action } = req.body;

        if (!user_id || !action) {
            return res.status(400).json({ message: "User ID and Action are required" });
        }

        const newLog = await ActivityLog.create({ user_id, action });
        res.status(201).json(newLog);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update activity log
export const updateActivityLog = async (req, res) => {
    try {
        const { user_id, action } = req.body;

        const log = await ActivityLog.findByPk(req.params.id);
        if (!log) return res.status(404).json({ message: "Activity log not found" });

        await log.update({ user_id, action });
        res.json({ message: "Activity log updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete activity log
export const deleteActivityLog = async (req, res) => {
    try {
        const log = await ActivityLog.findByPk(req.params.id);
        if (!log) return res.status(404).json({ message: "Activity log not found" });

        await log.destroy();
        res.json({ message: "Activity log deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

import { Router } from "express";
import {
    getActivityLogs,
    getActivityLogById,
    createActivityLog,
    updateActivityLog,
    deleteActivityLog
} from "../controllers/activityLogController.js";

const router = Router();

router.get("/", getActivityLogs);
router.get("/:id", getActivityLogById);
router.post("/", createActivityLog);
router.put("/:id", updateActivityLog);
router.delete("/:id", deleteActivityLog);

export default router;

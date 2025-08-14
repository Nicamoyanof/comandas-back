import { Router } from "express";
import {
    getPrinters,
    getPrinterById,
    createPrinter,
    updatePrinter,
    deletePrinter
} from "../controllers/printerController.js";

const router = Router();

router.get("/", getPrinters);
router.get("/:id", getPrinterById);
router.post("/", createPrinter);
router.put("/:id", updatePrinter);
router.delete("/:id", deletePrinter);

export default router;

import express from "express";
import { getPendingDues } from "../../controllers/superAdmin/pendingDuesController.js";

const router = express.Router();

router.get("/", getPendingDues);

export default router;

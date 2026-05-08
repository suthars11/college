import express from "express";
import { createFeeStructure, getFeeStructures } from "../../controllers/superAdmin/feeStructureController.js";

const router = express.Router();

router.route("/")
    .get(getFeeStructures)
    .post(createFeeStructure);

export default router;

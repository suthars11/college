import express from "express";
import { createWaiverPolicy, getAllWaiverPolicies } from "../../controllers/superAdmin/feeWaiverController.js";

const router = express.Router();

router.route("/")
    .get(getAllWaiverPolicies)
    .post(createWaiverPolicy);

export default router;

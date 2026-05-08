import express from "express";
const router = express.Router();

import {
    loginAccountant,
    logoutAccountant,
    getAccountant
} from "../../controllers/auth/accountantAuth.js";
import { protect, authorize } from "../../middleware/authMiddleware.js";

router.post('/login', loginAccountant);
router.post('/logout', logoutAccountant);
router.get('/me', protect, authorize("accountant"), getAccountant);

export default router;
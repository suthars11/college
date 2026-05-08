import {
    getSchoolRequests,
    acceptSchoolRequest,
    rejectSchoolRequest,
    updateSuperAdminProfile,
    getDashboardAnalytics
} from "../../controllers/superAdmin/superAdminController.js";
import express from "express";
import upload from "../../middleware/upload.js";
import { protect, authorize } from "../../middleware/authMiddleware.js";
const router = express.Router();

router.get(
    "/requests",
    protect,
    authorize("superadmin"),
    getSchoolRequests
);

router.post(
    "/requests/:id/accept",
    protect,
    authorize("superadmin"),
    acceptSchoolRequest
);

router.post(
    "/requests/:id/reject",
    protect,
    authorize("superadmin"),
    rejectSchoolRequest
);

router.patch(
    "/profile",
    protect,
    authorize("superadmin"),
    upload.single('photo'),
    updateSuperAdminProfile
);

router.get(
    "/dashboard",
    protect,
    authorize("superadmin"),
    getDashboardAnalytics
);

export default router;
// routes/principal/principalRoutes.js
import express from "express";
import { 
    createAdmin,
    getRegisteredOrganizations,
    getOrganizationBranches,
    getAdmissionRequests,
    getAdmissionRequestById,
    approveAdmissionRequest,
    rejectAdmissionRequest,
    getAdmissionStatistics,
    bulkUpdateAdmissionStatus
} from "../../controllers/principal/principalController.js";
import { protect, authorize } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Public routes (no authentication for admission form submission)
router.get("/organizations", getRegisteredOrganizations);
router.get("/organizations/:organizationName/branches", getOrganizationBranches);
// Protected routes - require authentication and principal role
router.use(protect);
router.use(authorize("principal"));

// Admin management
router.post("/add-admin", createAdmin);

// Admission request management
router.get("/admission-requests", getAdmissionRequests);
router.get("/admission-requests/:id", getAdmissionRequestById);
router.get("/admission-statistics", getAdmissionStatistics);
router.put("/admission-requests/:id/approve", approveAdmissionRequest);
router.put("/admission-requests/:id/reject", rejectAdmissionRequest);
router.put("/admission-requests/bulk-update", bulkUpdateAdmissionStatus);

export default router;
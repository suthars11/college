import express from "express";
import {
    registerSchoolRequest,
    getAllOrganizations,
    getBranchesByOrganization,
    getOrganizationAddress,
    submitAdmissionApplication
} from "../../controllers/school/schoolController.js";
import upload from "../../middleware/upload.js";

const router = express.Router();

router.post("/register", registerSchoolRequest);
router.get('/organizations', getAllOrganizations);
router.get('/organizations/:organizationId/branches', getBranchesByOrganization);
router.post("/submit-admission", upload.any(), submitAdmissionApplication);
router.get("/organizations/:organizationId/branches/:branchId", getOrganizationAddress);

export default router;
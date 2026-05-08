import express from "express"
const router = express.Router();
import {
    getDashboardStats,
    addStudent,
    addSubject,
    addStaff,
    updatePreviousStats,
    updateAdminProfile,
    changeAdminPassword,
    getAdminSettings,
    updateAdminSettings,
    getAllTeachers,
    createTeacher,
    assignTeacher,
    updateTeacher,
    deleteTeacher,
    addAccountant
} from "../../controllers/admin/adminController.js"
import { protect, authorize } from "../../middleware/authMiddleware.js"
import upload from "../../middleware/upload.js";

router.use(protect, authorize("admin"));

router.get("/teacher", getAllTeachers);
router.post("/teacher/", createTeacher);
router.patch("/teacher/:id/assign", assignTeacher);
router.patch("/teacher/:id", updateTeacher);
router.delete("/teacher/:id", deleteTeacher);

router.get("/dashboard-stats", getDashboardStats);
router.post("/students", addStudent);
router.post("/subjects", addSubject);
router.post("/staff", addStaff);
router.put("/previous-stats", updatePreviousStats);

router.put("/profile/update", upload.single("avatar"), updateAdminProfile);
router.put("/change-password", changeAdminPassword);

router.get("/settings", getAdminSettings);
router.put("/settings/update", updateAdminSettings);

router.post("/add-accountant", upload.single("photo"), addAccountant);

export default router;
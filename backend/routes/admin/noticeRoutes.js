import express from "express";
import {
  createNotice,
  getAllNotices,
  updateNotice,
  deleteNotice,
} from "../../controllers/admin/noticeController.js";
import { protect } from "../../middleware/authMiddleware.js";

const router = express.Router();

// All notice routes are protected and for admins only
router.use(protect);

router.post("/", createNotice);
router.get("/", getAllNotices);
router.put("/:id", updateNotice);
router.delete("/:id", deleteNotice);

export default router;

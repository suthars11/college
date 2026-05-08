import express from "express"
import {
  createExam,
  getAllExams,
  updateExam,
  deleteExam,
} from "../../controllers/admin/examController.js"
import { protect, authorize } from "../../middleware/authMiddleware.js"

const router = express.Router();

router.use(protect, authorize('admin'));

router.post('/create', createExam);
router.get('/all', getAllExams);
router.put('/update/:id', updateExam);
router.delete('/delete/:id', deleteExam);

export default router;
// backend/routes/admin/subjectRoutes.js

import express from 'express';
const router = express.Router();

import {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
  getSubjectsByClassOrGrade,
  getSubjectsByClassId
} from '../../controllers/subject/subjectController.js';

import { protect, authorize } from '../../middleware/authMiddleware.js';

// All routes require authentication and admin authorization
router.use(protect, authorize('admin'));

// @route   POST /api/admin/subjects
// @desc    Create a new subject
// @access  Private (Admin)
router.post('/', createSubject);

// @route   GET /api/admin/subjects
// @desc    Get all subjects with optional filtering
// @access  Private (Admin)
router.get('/', getAllSubjects);

// @route   GET /api/admin/subjects/by-class/:classId
// @desc    Get subjects by class ID
// @access  Private (Admin)
router.get('/by-class/:classId', getSubjectsByClassOrGrade);

// @route   GET /api/admin/subjects/by-grade/:gradeLevel
// @desc    Get subjects by grade level
// @access  Private (Admin)
router.get('/by-grade/:gradeLevel', getSubjectsByClassOrGrade);

// @route   GET /api/admin/subjects/:id
// @desc    Get a single subject by ID
// @access  Private (Admin)
router.get('/:id', getSubjectById);

// @route   PUT /api/admin/subjects/:id
// @desc    Update subject information
// @access  Private (Admin)
router.put('/:id', updateSubject);

// @route   DELETE /api/admin/subjects/:id
// @desc    Delete a subject
// @access  Private (Admin)
router.delete('/:id', deleteSubject);

// @route   GET /api/admin/classes/:classId/subjects
// @desc    Get subjects associated with a specific class
// @access  Private (Admin)
router.get('/class/:classId', getSubjectsByClassId);

export default router;

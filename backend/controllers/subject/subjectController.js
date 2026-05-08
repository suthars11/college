// backend/controllers/subject/subjectController.js

import Subject from '../../models/modules/Subject.js';
import Class from '../../models/modules/Period.js';

// @desc    Create a new subject
// @route   POST /api/admin/subjects
// @access  Private (Admin)
export const createSubject = async (req, res) => {
  try {
    const { subjectName, subjectCode, description, gradeLevel, classId, credits } = req.body;

    // Get school ID from authenticated admin
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    // Check if subject with same code already exists in this school
    const existingSubject = await Subject.findOne({
      schoolId,
      subjectCode: subjectCode.toUpperCase()
    });

    if (existingSubject) {
      return res.status(400).json({
        success: false,
        message: 'Subject with this code already exists'
      });
    }

    // If classId is provided, verify it exists and belongs to this school
    if (classId) {
      const classExists = await Class.findOne({
        _id: classId,
        schoolId
      });

      if (!classExists) {
        return res.status(404).json({
          success: false,
          message: 'Class not found'
        });
      }
    }

    const subject = await Subject.create({
      subjectName,
      subjectCode: subjectCode.toUpperCase(),
      description,
      gradeLevel,
      classId,
      credits: credits || 0,
      schoolId
    });

    res.status(201).json({
      success: true,
      message: 'Subject created successfully',
      data: subject
    });
  } catch (error) {
    console.error('Error creating subject:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create subject'
    });
  }
};

// @desc    Get all subjects with optional filtering
// @route   GET /api/admin/subjects
// @access  Private (Admin)
export const getAllSubjects = async (req, res) => {
  try {
    const { gradeLevel, classId, status, search, page = 1, limit = 50 } = req.query;

    // Get school ID from authenticated admin
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    // Build query
    const query = { schoolId };

    if (gradeLevel) {
      query.gradeLevel = gradeLevel;
    }

    if (classId) {
      query.classId = classId;
    }

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { subjectName: { $regex: search, $options: 'i' } },
        { subjectCode: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const subjects = await Subject.find(query)
      .populate('classId', 'className gradeLevel section')
      .sort({ subjectName: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Subject.countDocuments(query);

    res.status(200).json({
      success: true,
      data: subjects,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subjects'
    });
  }
};

// @desc    Get a single subject by ID
// @route   GET /api/admin/subjects/:id
// @access  Private (Admin)
export const getSubjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    const subject = await Subject.findOne({
      _id: id,
      schoolId
    }).populate('classId', 'className gradeLevel section academicYear');

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    res.status(200).json({
      success: true,
      data: subject
    });
  } catch (error) {
    console.error('Error fetching subject:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subject'
    });
  }
};

// @desc    Update subject information
// @route   PUT /api/admin/subjects/:id
// @access  Private (Admin)
export const updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const { subjectName, subjectCode, description, gradeLevel, classId, credits, status } = req.body;
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    const subject = await Subject.findOne({
      _id: id,
      schoolId
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    // Check if subjectCode is being changed and if it already exists
    if (subjectCode && subjectCode.toUpperCase() !== subject.subjectCode) {
      const existingSubject = await Subject.findOne({
        schoolId,
        subjectCode: subjectCode.toUpperCase(),
        _id: { $ne: id }
      });

      if (existingSubject) {
        return res.status(400).json({
          success: false,
          message: 'Subject with this code already exists'
        });
      }
      subject.subjectCode = subjectCode.toUpperCase();
    }

    // If classId is provided, verify it exists and belongs to this school
    if (classId) {
      const classExists = await Class.findOne({
        _id: classId,
        schoolId
      });

      if (!classExists) {
        return res.status(404).json({
          success: false,
          message: 'Class not found'
        });
      }
      subject.classId = classId;
    }

    // Update other fields
    if (subjectName) subject.subjectName = subjectName;
    if (description !== undefined) subject.description = description;
    if (gradeLevel !== undefined) subject.gradeLevel = gradeLevel;
    if (credits !== undefined) subject.credits = credits;
    if (status) subject.status = status;

    await subject.save();

    res.status(200).json({
      success: true,
      message: 'Subject updated successfully',
      data: subject
    });
  } catch (error) {
    console.error('Error updating subject:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update subject'
    });
  }
};

// @desc    Delete a subject
// @route   DELETE /api/admin/subjects/:id
// @access  Private (Admin)
export const deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    const subject = await Subject.findOneAndDelete({
      _id: id,
      schoolId
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    // Remove subject from any classes that have it associated
    await Class.updateMany(
      { schoolId, subjects: id },
      { $pull: { subjects: id } }
    );

    res.status(200).json({
      success: true,
      message: 'Subject deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting subject:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete subject'
    });
  }
};

// @desc    Get subjects by class or grade level
// @route   GET /api/admin/subjects/by-class/:classId
// @route   GET /api/admin/subjects/by-grade/:gradeLevel
// @access  Private (Admin)
export const getSubjectsByClassOrGrade = async (req, res) => {
  try {
    const { classId, gradeLevel } = req.params;
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    const query = { schoolId, status: 'active' };

    if (classId) {
      query.classId = classId;
    }

    if (gradeLevel) {
      query.gradeLevel = gradeLevel;
    }

    const subjects = await Subject.find(query)
      .populate('classId', 'className gradeLevel section')
      .sort({ subjectName: 1 });

    res.status(200).json({
      success: true,
      data: subjects,
      count: subjects.length
    });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subjects'
    });
  }
};

// @desc    Get subjects by class ID (alternative route)
// @route   GET /api/admin/classes/:classId/subjects
// @access  Private (Admin)
export const getSubjectsByClassId = async (req, res) => {
  try {
    const { classId } = req.params;
    const schoolId = req.admin?._id || req.school?._id;

    if (!schoolId) {
      return res.status(401).json({
        success: false,
        message: 'School not identified. Authentication required.'
      });
    }

    // First verify the class exists
    const classExists = await Class.findOne({
      _id: classId,
      schoolId
    });

    if (!classExists) {
      return res.status(404).json({
        success: false,
        message: 'Class not found'
      });
    }

    // Get subjects either directly associated with the class or with matching grade level
    const subjects = await Subject.find({
      schoolId,
      status: 'active',
      $or: [
        { classId: classId },
        { gradeLevel: classExists.gradeLevel }
      ]
    }).sort({ subjectName: 1 });

    res.status(200).json({
      success: true,
      data: subjects,
      count: subjects.length
    });
  } catch (error) {
    console.error('Error fetching subjects by class:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch subjects'
    });
  }
};

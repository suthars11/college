// backend/models/Subject.js

import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  subjectName: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true,
    maxlength: [100, 'Subject name cannot exceed 100 characters']
  },
  subjectCode: {
    type: String,
    required: [true, 'Subject code is required'],
    trim: true,
    uppercase: true,
    maxlength: [20, 'Subject code cannot exceed 20 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  gradeLevel: {
    type: String,
    trim: true,
    // Can be a specific grade like "Grade 9" or "9th Grade"
  },
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    // Associates subject with a specific class
  },
  credits: {
    type: Number,
    default: 0,
    min: [0, 'Credits cannot be negative'],
    max: [10, 'Credits cannot exceed 10']
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  // School reference - each subject belongs to a school
  schoolId: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, 'School ID is required'],
    index: true
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Compound index to ensure subject code is unique within a school
subjectSchema.index({ schoolId: 1, subjectCode: 1 }, { unique: true });

// Index for filtering subjects
subjectSchema.index({ schoolId: 1, gradeLevel: 1 });
subjectSchema.index({ schoolId: 1, classId: 1 });
subjectSchema.index({ schoolId: 1, status: 1 });

export default mongoose.model('Subject', subjectSchema);

// backend/models/period.js

import mongoose from 'mongoose';

const periodSchema = new mongoose.Schema({
  periodName: {
    type: String,
    required: [true, 'period name is required'],
    trim: true,
    maxlength: [100, 'period name cannot exceed 100 characters']
  },
  gradeLevel: {
    type: String,
    required: [true, 'Grade level is required'],
    trim: true,
    // Examples: "Grade 9", "9th Grade", "period 10"
  },
  section: {
    type: String,
    trim: true,
    // Examples: "A", "B", "Section A"
  },
  academicYear: {
    type: String,
    required: [true, 'Academic year is required'],
    trim: true,
    // Examples: "2024-2025", "2025"
  },
  homeroomTeacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  },
  subjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  }],
  maxCapacity: {
    type: Number,
    default: 40,
    min: [1, 'Maximum capacity must be at least 1'],
    max: [200, 'Maximum capacity cannot exceed 200']
  },
  currentStrength: {
    type: Number,
    default: 0,
    min: [0, 'Current strength cannot be negative']
  },
  roomNumber: {
    type: String,
    trim: true,
    maxlength: [20, 'Room number cannot exceed 20 characters']
  },
  schedule: {
    type: String,
    trim: true,
    // Can store schedule information as JSON string or plain text
    // Example: "Mon-Fri: 8:00 AM - 3:00 PM"
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'archived'],
    default: 'active'
  },
  // School reference - each period belongs to a school
  schoolId: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, 'School ID is required'],
    index: true
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Compound index to ensure period is unique within a school for a specific academic year
periodSchema.index({ schoolId: 1, gradeLevel: 1, section: 1, academicYear: 1 }, { unique: true });

// Indexes for filtering
periodSchema.index({ schoolId: 1, gradeLevel: 1 });
periodSchema.index({ schoolId: 1, academicYear: 1 });
periodSchema.index({ schoolId: 1, status: 1 });
periodSchema.index({ schoolId: 1, homeroomTeacher: 1 });

const Period = mongoose.model('Period', periodSchema);
export default Period;
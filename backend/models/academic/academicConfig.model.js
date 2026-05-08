import mongoose from "mongoose";

const gradingRuleSchema = new mongoose.Schema(
  {
    grade: { type: String, required: true, trim: true },
    minMarks: { type: Number, required: true },
    maxMarks: { type: Number, required: true },
    gradePoint: { type: Number, required: true },
    remark: { type: String, trim: true },
  },
  { _id: false }
);

const academicEventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    eventDate: { type: Date, required: true },
    eventType: {
      type: String,
      enum: ["holiday", "exam", "ptm", "activity", "other"],
      default: "other",
    },
    applicableTo: {
      type: String,
      enum: ["all", "selected_classes"],
      default: "all",
    },
    classes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Classes" }],
  },
  { _id: true }
);

const academicConfigSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    school: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      default: null,
      index: true,
    },
    academicYear: {
      type: String,
      required: true,
    },
    sessionStartMonth: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    sessionEndMonth: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    gradingSystem: {
      type: String,
      enum: ["percentage", "cgpa", "grade_only"],
      default: "percentage",
    },
    gradingRules: {
      type: [gradingRuleSchema],
      default: [],
    },
    passingMarksPercentage: {
      type: Number,
      default: 33,
      min: 0,
      max: 100,
    },
    workingDaysPerWeek: {
      type: Number,
      default: 6,
      min: 1,
      max: 7,
    },
    periodsPerDay: {
      type: Number,
      default: 8,
      min: 1,
    },
    periodDurationMinutes: {
      type: Number,
      default: 45,
      min: 10,
    },
    attendanceRequiredPercentage: {
      type: Number,
      default: 75,
      min: 0,
      max: 100,
    },
    syllabusTemplateUrl: {
      type: String,
      trim: true,
    },
    academicCalendar: {
      type: [academicEventSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

academicConfigSchema.index(
  { organization: 1, school: 1, academicYear: 1 },
  { unique: true }
);

const AcademicConfig = mongoose.model("AcademicConfig", academicConfigSchema);
export default AcademicConfig;

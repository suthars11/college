import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    school: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['emergency', 'policy', 'general'],
      default: 'general',
    },
    visibleToParents: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: String, // Can store the admin's name or ID for reference
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster searching by school and type
noticeSchema.index({ school: 1, type: 1 });

export default mongoose.model('Notice', noticeSchema);

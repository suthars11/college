import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema({
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true
  },

  schoolName: {
    type: String,
    required: true
  },

  officialEmail: {
    type: String,
    required: true
  },

  officialPhone: {
    type: String
  },

  address: {
    type: String
  },

  board: {
    type: String
  },

  principalName: {
    type: String
  },

  branchId: {
    type: String,
    unique: true,
    sparse: true
  },

  isActive: {
    type: Boolean,
    default: true
  },

  requestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SchoolRequest"
  }

}, { timestamps: true });

export default mongoose.model("School", schoolSchema);
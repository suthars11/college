import mongoose from "mongoose";

const feeLineSchema = new mongoose.Schema(
  {
    feeHeadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FeeHead",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    dueDate: {
      type: Date,
    },

    overrideReason: {
      type: String,
      trim: true,
    },
  },
  { _id: false },
);

const feeStructureSchema = new mongoose.Schema(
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

    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Classes",
      required: true,
    },

    feeLines: {
      type: [feeLineSchema],
      validate: {
        validator: (v) => v.length > 0,
        message: "At least one fee line is required",
      },
    },

    totalAmount: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SuperAdmin",
      required: true,
    },

    lastModifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SuperAdmin",
    },
  },
  {
    timestamps: true,
  },
);

feeStructureSchema.pre("save", function (next) {
  this.totalAmount = this.feeLines.reduce((sum, line) => sum + line.amount, 0);
  next();
});

feeStructureSchema.index(
  { organizationId: 1, branchId: 1, classId: 1, academicYear: 1 },
  { unique: true },
);

const FeeStructure = mongoose.model("FeeStructure", feeStructureSchema);
export default FeeStructure;

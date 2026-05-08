import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    rollNo: {
        type: String,
        required: true,
    },
    enrollmentNo: {
        type: String,
        unique: true,
        sparse: true
    },

    class: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Class",
        // required: true
    },
    section: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section"
    },
    academicYear: {
        type: String,
        required: true
    },

    dateOfBirth: Date,

    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },
    photo: String,
    bloodGroup: String,

    // Parent linkage
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Parent",
        required: true
    },

    // Admission
    admissionDate: {
        type: Date,
        default: Date.now
    },
    admissionFeeStatus: {
        type: String,
        enum: ["pending", "paid"],
        default: "pending"
    },

    // Documents uploaded by admin
    documents: {
        aadharCard: String,
        previousMarksheet: String,
        transferCertificate: String,
        bonafideCertificate: String,
        characterCertificate: String,
    },

    // Student status
    status: {
        type: String,
        enum: ["active", "inactive", "transferred", "dropped", "tc_issued"],
        default: "active"
    },

    // Bus / transport
    transport: {
        enrolled: { type: Boolean, default: false },
        routeId: { type: mongoose.Schema.Types.ObjectId, ref: "BusRoute" }
    },

    // Health (from Student profile section in doc)
    health: {
        notes: String,           // nurse updates
        checkupHistory: [
            {
                date: Date,
                remark: String
            }
        ]
    },

    // Previous school info (for transfer cases)
    previousSchool: {
        name: String,
        tcNumber: String,
        tcDate: Date
    },

    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true
    }

}, { timestamps: true });

// Compound unique: one roll number per class per academic year per school
studentSchema.index({ rollNo: 1, class: 1, academicYear: 1, school: 1 }, { unique: true });

const Student = mongoose.model("Student", studentSchema);
export default Student;
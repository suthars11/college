import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    photo: String,

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        default: "male"
    },

    dateOfBirth: Date,

    qualification: String,

    experience: {
        type: Number,
        default: 0
    },

    joiningDate: Date,

    salary: {
        type: Number,
        default: 0
    },

    assignedClasses: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Class"
        }
    ],

    subjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject"
        }
    ],

    address: {
        street: String,
        city: String,
        state: String,
        pincode: String
    },

    emergencyContact: String,

    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },

    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true,
        index: true
    }

}, { timestamps: true });

teacherSchema.index({ teacherId: 1, school: 1 }, { unique: true });

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;
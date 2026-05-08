import mongoose from "mongoose";

const accountantSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "School",
        required: true
    },

    // ── Personal ──
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"]
    },

    dob: {
        type: Date
    },

    address: {
        type: String
    },

    photo: {
        type: String       // URL / path after upload
    },

    // ── Professional ──
    qualification: {
        type: String,
    },

    experience: {
        type: Number,
        min: 0             // years
    },

    joiningDate: {
        type: Date
    },

    salary: {
        type: Number,
        min: 0             // monthly, in ₹
    }

}, { timestamps: true });

const AccountantProfile = mongoose.model("Accountant", accountantSchema);
export default AccountantProfile;
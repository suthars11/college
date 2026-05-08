import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
    
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true,
        index: true
    },

    name: {
        type: String,
        required: [true, "Class name is required"],
        trim: true,
        maxlength: 50
    },
    

    numericLevel: {
        type: Number,
        required: true,
        index: true
    },

    // ─── OPTIONAL CONFIG ────────────────────────
    description: {
        type: String,
        trim: true,
        maxlength: 200
    },

    // ─── SYSTEM FLAGS ───────────────────────────
    isActive: {
        type: Boolean,
        default: true
    },

}, { timestamps: true });


// 🔥 Prevent duplicate classes per org
classSchema.index({ organization: 1, numericLevel: 1 }, { unique: true });

const Class = mongoose.model("Class", classSchema);
export default Class;
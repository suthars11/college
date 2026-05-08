import mongoose from 'mongoose';


const admissionRequestSchema = new mongoose.Schema({


    // ─── Step 1: Institution Selection ───────────────────────────────────────────
    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
        required: [true, 'Organization is required']
    },

    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'School',
        required: [true, 'Branch is required']
    },

    organizationName: {
        type: String,
        required: true
    },

    branchName: {
        type: String,
        required: true
    },

    // ─── Step 2: Parent / Guardian Details ───────────────────────────────────────
    parent: {
        fullName: {
            type: String,
            required: [true, 'Parent full name is required'],
            trim: true
        },

        email: {
            type: String,
            required: [true, 'Parent email is required'],
            trim: true,
            lowercase: true
        },

        primaryContact: {
            type: String,
            required: [true, 'Primary contact is required'],
            trim: true
        },

        alternateContact: {
            type: String,
            trim: true,
            default: null
        },

        fatherName: {
            type: String,
            trim: true,
            default: null
        },

        motherName: {
            type: String,
            trim: true,
            default: null
        },

        relation: {
            type: String,
            enum: ['Father', 'Mother', 'Guardian'],
            required: [true, 'Relation is required']
        },

        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other', null],
            default: null
        },

        address: {
            street: { type: String, trim: true },
            city: { type: String, trim: true, required: [true, 'City is required'] },
            state: { type: String, trim: true, required: [true, 'State is required'] },
            pincode: { type: String, trim: true, required: [true, 'Pincode is required'] }
        },

        aadharNumber: {
            type: String,
            trim: true,
            default: null
        },

        notifications: {
            sms: { type: Boolean, default: false },
            email: { type: Boolean, default: false },
            push: { type: Boolean, default: false }
        }
    },

    // ─── Step 3: Student Profiles (Dynamic Array) ────────────────────────────────
    students: [
        {
            fullName: {
                type: String,
                required: [true, 'Student full name is required'],
                trim: true
            },

            gender: {
                type: String,
                enum: ['Male', 'Female', 'Other', null],
                default: null
            },

            dob: {
                type: Date,
                required: [true, 'Date of birth is required']
            },

            bloodGroup: {
                type: String,
                trim: true,
                default: null
            },

            class: {
                type: String,
                required: [true, 'Class is required']
            },

            section: {
                type: String,
                trim: true,
                default: null
            },

            academicYear: {
                type: String,
                default: '2024-25'
            },

            rollNumber: {
                type: String,
                trim: true,
                default: null
            },

            enrollmentNumber: {
                type: String,
                default: 'PENDING'
            },

            admissionDate: {
                type: Date,
                default: Date.now
            },

            transport: {
                required: {
                    type: Boolean,
                    default: false
                },
                busRoute: {
                    type: String,
                    trim: true,
                    default: null
                }
            },

            healthNotes: {
                type: String,
                trim: true,
                default: null
            },

            previousSchool: {
                type: String,
                trim: true,
                default: null
            },

            tc: {
                tcNumber: { type: String, default: null },
                tcDate: { type: Date, default: null }
            },

            // Stored as file paths / URLs after upload (e.g. S3 or local)
            photo: String,
            documents: {
                aadhar: String,
                marksheet: String,
                tc: String,
                character: String
            }
        }
    ],

    // ─── Application Meta ─────────────────────────────────────────────────────────
    status: {
        type: String,
        enum: ['pending', 'under_review', 'approved', 'rejected', 'cancelled'],
        default: 'pending'
    },

    applicationNumber: {
        type: String,
        unique: true,
        sparse: true   // generated after submission
    },

    submittedAt: {
        type: Date,
        default: null
    },

    reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SuperAdmin',
        default: null
    },

    reviewedAt: {
        type: Date,
        default: null
    },

    remarks: {
        type: String,
        default: null
    },

    // Consent checkbox from Step 4
    declarationAccepted: {
        type: Boolean,
        required: [true, 'Declaration must be accepted'],
        default: false
    }

}, { timestamps: true });

// ─── Auto-generate application number before saving ───────────────────────────
admissionRequestSchema.pre('save', async function (next) {
    if (this.applicationNumber) return next();

    const count = await mongoose.model('AdmissionRequest').countDocuments();
    const year = new Date().getFullYear();
    this.applicationNumber = `ADM-${year}-${String(count + 1).padStart(5, '0')}`;
    // e.g. ADM-2025-00001

    next();
});

// ─── Indexes ──────────────────────────────────────────────────────────────────
admissionRequestSchema.index({ organization: 1 });
admissionRequestSchema.index({ branch: 1 });
admissionRequestSchema.index({ status: 1 });
admissionRequestSchema.index({ applicationNumber: 1 });
admissionRequestSchema.index({ 'parent.email': 1 });
admissionRequestSchema.index({ 'parent.primaryContact': 1 });

export default mongoose.model('AdmissionRequest', admissionRequestSchema);
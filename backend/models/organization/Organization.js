import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const organizationSchema = new mongoose.Schema({
    organizationName: {
        type: String,
        required: [true, 'Organization name is required'],
        trim: true
    },

    organizationId: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },

    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
        select: false
    },

    organizationType: {
        type: String,
        enum: ['Single School', 'Multi-Branch'],
        required: [true, 'Organization type is required']
    },

    numberOfBranches: {
        type: String,
        enum: ['1', '2-5', '5-10', '10+'],
        required: [true, 'Number of branches is required']
    },

    organizationAcademic: {
        organizationBoard: {
            type: String,
            required: true
        },
        organizationSections: {
            type: Number,
            required: true
        }
    },

    yearEstablished: {
        type: String,
        trim: true
    },

    organizationLogo: {
        type: String,
        default: null
    },

    // ─── Head Office (HQ) Details ─────────────────────────────────────────────
    address: {
        line1: String,
        line2: String,
        city: String,
        state: String,
        country: {
            type: String,
            default: 'India'
        },
        pincode: String
    },

    officialEmail: {
        type: String,
        required: [true, 'Official email is required'],
    },

    contactNumber: {
        type: String,
        required: [true, 'Contact number is required'],
        trim: true
    },

    status: {
        type: String,
        enum: ['active', 'suspended', 'deactivated'],
        default: 'active'
    },

    requestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'OrganizationRequest',
        default: null
    },

    branchCreationId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    passwordChangedAt: {
        type: Date
    },
    
    // ─── Subscription Management ──────────────────────────────────────────────
    subscriptionPlan: {
        type: String,
        enum: ['Premium', 'Standard', 'Basic'],
        default: 'Standard'
    },
    subscriptionStatus: {
        type: String,
        enum: ['active', 'expiring_soon', 'expired'],
        default: 'active'
    },
    subscriptionExpiryDate: {
        type: Date,
        default: () => new Date(+new Date() + 365 * 24 * 60 * 60 * 1000) // 1 year from now by default
    },
    autoRenew: {
        type: Boolean,
        default: true
    },

    superAdminProfile: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SuperAdmin',
        required: true
    }
}, { timestamps: true }
);

// ─── Hash password before saving ──────────────────────────────────────────────
organizationSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);

        if (!this.isNew) {
            this.passwordChangedAt = Date.now() - 1000;
        }

        next();
    } catch (error) {
        next(error);
    }
});

// ─── Compare password ─────────────────────────────────────────────────────────
organizationSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// ─── Check if password changed after JWT was issued ───────────────────────────
organizationSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
    if (this.passwordChangedAt) {
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
};

// ─── Strip sensitive fields from JSON output ──────────────────────────────────
organizationSchema.set('toJSON', {
    transform: function (doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
    }
});

// ─── Indexes ──────────────────────────────────────────────────────────────────
organizationSchema.index({ organizationId: 1 });
organizationSchema.index({ officialEmail: 1 });
organizationSchema.index({ status: 1 });

export default mongoose.model('Organization', organizationSchema);
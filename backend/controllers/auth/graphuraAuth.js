import jwt from "jsonwebtoken";
import GraphuraAdmin from "../../models/graphura/GraphuraAdmin.js";

// Replace generateRefreshToken + sendTokens with this:
const generateToken = (id) =>
    jwt.sign({ id, role: "graphura_admin" }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || "7d",
    });

const sendToken = (res, admin, statusCode) => {
    const token = generateToken(admin._id);

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(statusCode).json({
        success: true,
        token,
        admin: {
            id: admin._id,
            email: admin.email,
            fullName: admin.fullName,
            role: admin.role,
            avatarUrl: admin.avatarUrl,
        },
    });
};

// ── Controllers ────────────────────────────────────────────────────────────────

export const loginGraphuraAdmin = async (req, res) => {
    try {
        const { email, password, graphuraKey } = req.body;

        // 1. Basic validation
        if (!email || !password || !graphuraKey) {
            return res.status(400).json({
                success: false,
                message: "Email, password and Graphura key are required.",
            });
        }

        // 2. Match against .env credentials first (fast-fail before DB hit)
        if (
            email !== process.env.GRAPHURA_ADMIN_EMAIL ||
            password !== process.env.GRAPHURA_ADMIN_PASSWORD ||
            graphuraKey !== process.env.GRAPHURA_ADMIN_KEY
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials.",
            });
        }

        // 3. Fetch admin document (include hidden fields)
        const admin = await GraphuraAdmin.findOne({ email }).select(
            "+password +graphuraKey"
        );

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Graphura Admin not found. Run the seeder first.",
            });
        }

        // 4. Check if account is active
        if (!admin.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is deactivated.",
            });
        }

        // 5. Check lockout
        if (admin.isLocked()) {
            const minutesLeft = Math.ceil(
                (admin.lockedUntil - Date.now()) / 60000
            );
            return res.status(429).json({
                success: false,
                message: `Account locked. Try again in ${minutesLeft} minute(s).`,
            });
        }

        // 6. Verify password hash
        const isPasswordValid = await admin.comparePassword(password);
        if (!isPasswordValid) {
            await admin.incrementLoginAttempts();
            return res.status(401).json({
                success: false,
                message: "Invalid credentials.",
            });
        }

        // 7. Verify graphuraKey hash
        const isKeyValid = await admin.compareAdminKey(graphuraKey);
        if (!isKeyValid) {
            await admin.incrementLoginAttempts();
            return res.status(401).json({
                success: false,
                message: "Invalid credentials.",
            });
        }

        // 8. Successful login — reset attempts + update last login
        await admin.resetLoginAttempts();

        // 9. Log action
        admin.recentActions.push({
            action: "LOGIN",
            description: `Login from IP: ${req.ip}`,
        });
        await admin.save();

        return sendToken(res, admin, 200);
    } catch (error) {
        console.error("loginGraphuraAdmin error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

export const logoutGraphuraAdmin = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully.",
        });
    } catch (error) {
        console.error("logoutGraphuraAdmin error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};


export const getGraphuraAdminProfile = async (req, res) => {
    try {
        if (!req?.user) {
            return res.status(404).json({
                success: false,
                message: "Graphura admin not found.",
            });
        }

        return res.status(200).json({
            success: true,
            admin: req?.user
        });
    } catch (error) {
        console.error("getGraphuraAdminProfile error:", error);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

/**
 * @desc    Update Graphura Admin Profile
 * @route   PUT /api/auth/graphura/update-profile
 * @access  Private/GraphuraAdmin
 */
export const updateGraphuraProfile = async (req, res) => {
    try {
        const { fullName, email } = req.body;
        const admin = await GraphuraAdmin.findById(req.user._id);

        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        // Update fields
        if (fullName) admin.fullName = fullName;
        if (email) admin.email = email;
        
        // Handle avatar if uploaded via cloudinary
        if (req.file) {
            admin.avatarUrl = req.file.path; 
        }

        // Log action
        admin.recentActions.push({
            action: "UPDATE_PROFILE",
            description: `Profile details updated from IP: ${req.ip}`,
        });

        await admin.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            admin: {
                id: admin._id,
                email: admin.email,
                fullName: admin.fullName,
                role: admin.role,
                avatarUrl: admin.avatarUrl
            }
        });
    } catch (error) {
        console.error("updateGraphuraProfile error:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};

/**
 * @desc    Update Graphura Admin Password
 * @route   PUT /api/auth/graphura/update-password
 * @access  Private/GraphuraAdmin
 */
export const updateGraphuraPassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        
        // Fetch admin with password
        const admin = await GraphuraAdmin.findById(req.user._id).select("+password");

        if (!admin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        // Verify current password
        const isMatch = await admin.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid current password" });
        }

        // Set new password (will be hashed by pre-save hook)
        admin.password = newPassword;

        // Log action
        admin.recentActions.push({
            action: "UPDATE_PASSWORD",
            description: "Password changed successfully",
        });

        await admin.save();

        return res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });
    } catch (error) {
        console.error("updateGraphuraPassword error:", error);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};
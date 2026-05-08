import WaiverPolicy from "../../models/finance/FeeWavier.policy.js";
import Organization from "../../models/organization/Organization.js";

// =======================
// WAIVER POLICIES
// =======================

export const createWaiverPolicy = async (req, res) => {
    try {
        const { organizationId, name, category, discountType, maxDiscountValue, approvalRequiredFrom } = req.body;

        // Strict validation
        const orgExists = await Organization.findById(organizationId);
        if (!orgExists) {
            return res.status(404).json({ success: false, message: "Organization mismatch. ID not found." });
        }

        // Duplicate Check 
        const existingPolicy = await WaiverPolicy.findOne({ organizationId, name });
        if (existingPolicy) {
             return res.status(400).json({ success: false, message: "A Waiver policy with this name already exists in the organization." });
        }

        const waiverPolicy = new WaiverPolicy({
            ...req.body,
            createdBy: req.user._id
        });

        await waiverPolicy.save();
        res.status(201).json({ success: true, data: waiverPolicy });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getAllWaiverPolicies = async (req, res) => {
    try {
        const policies = await WaiverPolicy.find()
            .populate("organizationId", "name")
            .populate("applicableFeeHeads", "name")
            .populate("applicableClasses", "className");
        
        res.status(200).json({ success: true, data: policies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

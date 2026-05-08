import FeeStructure from "../../models/finance/FeeStructure.model.js";
import Organization from "../../models/organization/Organization.js";
import Classes from "../../models/organization/Classes.js";

// =======================
// MASTER FEE STRUCTURES
// =======================

export const createFeeStructure = async (req, res) => {
    try {
        const { organization, classId, feeLines, academicYear } = req.body;

        // 1. Strict Validation
        const orgExists = await Organization.findById(organization);
        if (!orgExists) {
            return res.status(404).json({ success: false, message: "Organization ID is invalid or does not exist." });
        }

        const classExists = await Classes.findById(classId);
        if (!classExists) {
            return res.status(404).json({ success: false, message: "Class ID is invalid or does not exist." });
        }

        if (!feeLines || feeLines.length === 0) {
            return res.status(400).json({ success: false, message: "At least one fee line must be provided." });
        }

        // 2. Creation
        const feeStructure = new FeeStructure({
            ...req.body,
            createdBy: req.user._id,
            academicYear: academicYear || new Date().getFullYear().toString()
        });

        await feeStructure.save();
        res.status(201).json({ success: true, data: feeStructure });

    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getFeeStructures = async (req, res) => {
    try {
        const structures = await FeeStructure.find()
            .populate("organization", "name")
            .populate("classId", "className section")
            .populate("feeLines.feeHeadId", "name isInstallmentable feeType");
        
        res.status(200).json({ success: true, data: structures });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

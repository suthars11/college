import SchoolRequest from "../../models/superAdmin/SchoolRequest.js";
import Organization from "../../models/organization/Organization.js";
import School from "../../models/school/School.js";
import { sendAdmissionRequestReceivedEmail } from "../../services/emailService.js";
import AdmissionRequest from "../../models/school/admissionRequest.js";
import {mongoose } from "mongoose";
// Register School Request
export const registerSchoolRequest = async (req, res) => {
    try {
        const {
            schoolName,
            officialEmail,
            officialPhone,
            address,
            organization,
            branchCreationId,
        } = req.body;

        if (!schoolName || !officialEmail || !officialPhone || !address || !organization || !branchCreationId) {
            return res.status(400).json({
                success: false,
                message: "Required fields missing",
            });
        }

        const newRequest = await SchoolRequest.create(req.body);

        res.status(201).json({
            success: true,
            message: "Application submitted. Super Admin will review shortly.",
            requestId: newRequest._id,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

// ─── Get All Organizations ────────────────────────────────────────────────────
export const getAllOrganizations = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            status,
            search
        } = req.query;

        const filter = {};

        // Filter by status if provided
        if (status) {
            filter.status = status;
        }

        // Search by name or organizationId
        if (search) {
            filter.$or = [
                { organizationName: { $regex: search, $options: 'i' } },
                { organizationId: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const [organizations, total] = await Promise.all([
            Organization.find(filter)
                .select('-password -__v')
                .populate('superAdminProfile', 'name email')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit))
                .lean(),
            Organization.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            message: 'Organizations fetched successfully',
            data: {
                organizations,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit))
                }
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch organizations',
            error: error.message
        });
    }
};

// ─── Get All Branches (Schools) by Organization ───────────────────────────────
export const getBranchesByOrganization = async (req, res) => {
    try {
        const { organizationId } = req.params;
        const {
            page = 1,
            limit = 10,
            isActive,
            search
        } = req.query;

        // Verify the organization exists
        const organization = await Organization.findById(organizationId)
            .select('organizationName organizationId status')
            .lean();

        if (!organization) {
            return res.status(404).json({
                success: false,
                message: 'Organization not found'
            });
        }

        const filter = { organization: organizationId };

        // Filter by active status if provided
        if (isActive !== undefined) {
            filter.isActive = isActive === 'true';
        }

        // Search by school name or branchId
        if (search) {
            filter.$or = [
                { schoolName: { $regex: search, $options: 'i' } },
                { branchId: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const [branches, total] = await Promise.all([
            School.find(filter)
                .select('-__v')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit))
                .lean(),
            School.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            message: 'Branches fetched successfully',
            data: {
                organization,
                branches,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit))
                }
            }
        });

    } catch (error) {
        // Handle invalid MongoDB ObjectId
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid organization ID format'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to fetch branches',
            error: error.message
        });
    }
};

// ==================== SUBMIT ADMISSION APPLICATION ====================
export const submitAdmissionApplication = async (req, res) => {
    try {
        const {
            organizationId,
            branchId,
            organizationAddress,
            parentFullName, parentEmail, parentPhone, parentAlternatePhone, parentRelation,
            parentAddress, parentAadhar, parentNotifications,
            declarationAccepted,
        } = req.body;

        // ── Validate IDs ──────────────────────────────────────────────────────
        if (!mongoose.Types.ObjectId.isValid(organizationId) || !mongoose.Types.ObjectId.isValid(branchId)) {
            return res.status(400).json({ success: false, message: "Invalid organization or branch ID" });
        }

        // ── Verify organization & branch ──────────────────────────────────────
        const organization = await Organization.findById(organizationId);
        if (!organization) {
            return res.status(404).json({ success: false, message: "Organization not found" });
        }

        const school = await School.findOne({ _id: branchId, organization: organizationId });
        if (!school) {
            return res.status(404).json({ success: false, message: "Branch not found" });
        }

        // ── Parse JSON string fields ──────────────────────────────────────────
        const parsedParentAddress = typeof parentAddress === 'string'
            ? JSON.parse(parentAddress) : parentAddress;

        const parsedParentNotifications = typeof parentNotifications === 'string'
            ? JSON.parse(parentNotifications) : parentNotifications;

        // ── Build parent object ───────────────────────────────────────────────
        const parentData = {
            fullName: parentFullName,
            email: parentEmail,
            primaryContact: parentPhone,
            alternateContact: parentAlternatePhone || null,
            relation: parentRelation,
            address: parsedParentAddress,
            aadharNumber: parentAadhar || null,
            notifications: parsedParentNotifications
        };

        // ── Build students array ──────────────────────────────────────────────
        const files = req.files || [];
        const rawStudents = req.body.students;
        const studentsArray = Array.isArray(rawStudents) ? rawStudents : [rawStudents];

        const studentsData = studentsArray.map((student, i) => {
            const studentData = {
                fullName: student.fullName,
                gender: student.gender || null,          // ✅ null not undefined
                dob: student.dob ? new Date(student.dob) : null,
                bloodGroup: student.bloodGroup || null,
                class: student.class,
                section: student.section || null,
                academicYear: student.academicYear || '2024-25',
                rollNumber: student.rollNumber || null,
                enrollmentNumber: 'PENDING',
                admissionDate: new Date(),
                transport: {
                    required: student.transportRequired === 'Yes',
                    busRoute: student.busRoute || null
                },
                healthNotes: student.healthNotes || null,
                previousSchool: student.previousSchool || null,
                tc: { tcNumber: null, tcDate: null },
                photo: null,                             // ✅ String or null
                documents: {                             // ✅ Strings or null
                    aadhar: null,
                    marksheet: null,
                    tc: null,
                    character: null
                }
            };

            // ✅ Save file.path directly — model expects String not Object
            const photo = files.find(f => f.fieldname === `students[${i}][photo]`);
            if (photo) studentData.photo = photo.path;

            for (const docType of ['aadhar', 'marksheet', 'tc', 'character']) {
                const doc = files.find(f => f.fieldname === `students[${i}][documents][${docType}]`);
                if (doc) studentData.documents[docType] = doc.path;
            }

            return studentData;
        });

        // ── Create admission request ──────────────────────────────────────────
        const admissionRequest = await AdmissionRequest.create({
            organization: organizationId,
            branch: branchId,
            organizationName: organization.organizationName,
            branchName: school.schoolName,
            parent: parentData,
            students: studentsData,
            declarationAccepted: declarationAccepted === 'true' || declarationAccepted === true,
            status: 'pending',
            submittedAt: new Date()
            // ✅ Don't pass applicationNumber — the pre('save') hook generates it automatically
        });

        // ── Send acknowledgment email (non-critical) ──────────────────────────
        sendAdmissionRequestReceivedEmail(admissionRequest)
            .catch(err => console.error("Email failed:", err.message));

        return res.status(201).json({
            success: true,
            message: "Admission application submitted successfully",
            applicationId: admissionRequest.applicationNumber, // ✅ correct field name
            data: admissionRequest
        });

    } catch (error) {
        console.error("Error submitting admission application:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const getOrganizationAddress = async (req, res) => {
    try {
        const { organizationId, branchId } = req.params;

        const school = await School.findOne({
            _id: branchId,
            organization: organizationId,
        }).select('address schoolName');

        if (!school) {
            return res.status(404).json({
                success: false,
                message: 'Branch not found'
            });
        }

        res.status(200).json({
            success: true,
            data: {
                address: school.address
            }
        });

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid organization or branch ID'
            });
        }
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
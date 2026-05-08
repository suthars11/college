import SchoolRequest from '../../models/superAdmin/SchoolRequest.js';
import { sendRejectionEmail, sendPrincipalCredentialsEmail } from '../../services/emailService.js';
import { generateCredentials, generatePrincipalCredentials } from '../../utils/generateCredentials.js';
import School from '../../models/school/School.js';
import SuperAdmin from '../../models/superAdmin/SuperAdmin.js';
import { generateBranchId } from '../../utils/generateBranchId.js';
import User from '../../models/users/user.model.js';
import Principal from '../../models/users/principal.model.js';
import Organization from '../../models/organization/Organization.js';
import Student from '../../models/users/student.model.js';
import Ticket from '../../models/common/Ticket.js';
import FeePayment from '../../models/finance/Feepayment.model.js';

export const getSchoolRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'all' ? { status } : {};
    const requests = await SchoolRequest.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const acceptSchoolRequest = async (req, res) => {
  try {
    const request = await SchoolRequest.findById(req.params.id).populate("organization");

    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    if (request.status !== 'pending') return res.status(400).json({ success: false, message: 'Already processed' });

    if (request?.organization?.branchCreationId !== request?.branchCreationId) {
      return res.status(404).json({ success: false, message: 'Branch Creation Id is Invalid!' });
    }

    // ── Duplicate branch check ─────────────────────────────────────────────
    const existingSchool = await School.findOne({
      schoolName: request.schoolName,
      organization: request.organization._id
    });
    if (existingSchool) {
      return res.status(409).json({
        success: false,
        message: `Branch "${request.schoolName}" already exists for this organization`
      });
    }

    // ── Duplicate principal email check ────────────────────────────────────
    const existingUser = await User.findOne({ email: request.principalEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: `A user with email "${request.principalEmail}" already exists`
      });
    }
    // ──────────────────────────────────────────────────────────────────────

    const { loginId, plainPassword } = generateCredentials(request.schoolName);

    const existingBranchIds = await School.distinct("branchId");
    const branchId = await generateBranchId(request.schoolName, existingBranchIds);

    const school = await School.create({
      schoolName: request.schoolName,
      officialEmail: request.officialEmail,
      officialPhone: request.officialPhone,
      address: request.address,
      board: request.board,
      principalName: request.principalName,
      requestId: request._id,
      branchId,
      organization: request?.organization,
    });

    const { loginId: principalLoginId, plainPassword: principalPassword } = generatePrincipalCredentials(request.principalName);

    const principalUser = await User.create({
      name: request.principalName,
      loginId: principalLoginId,
      email: request.principalEmail,
      password: principalPassword,
      role: "principal",
      school: school._id,
    });

    await Principal.create({
      user: principalUser._id,
      school: school._id,
      phone: request.principalPhone ?? null,
      joiningDate: new Date(),
    });

    request.status = 'accepted';
    request.loginId = loginId;
    await request.save();

    await sendPrincipalCredentialsEmail(request, principalLoginId, principalPassword);

    res.status(200).json({
      success: true,
      message: `Accepted. Credentials sent to ${request.officialEmail}`,
      loginId,
      branchId,
      principalLoginId,
    });

  } catch (error) {
    console.error('acceptSchoolRequest error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const rejectSchoolRequest = async (req, res) => {
  try {
    const request = await SchoolRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    if (request.status !== 'pending') return res.status(400).json({ success: false, message: 'Already processed' });

    request.status = 'rejected';
    request.rejectionReason = req.body.reason || '';
    await request.save();

    await sendRejectionEmail(request, req.body.reason);

    res.status(200).json({ success: true, message: 'Rejected. Admin notified.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Dashboard Analytics
export const getDashboardAnalytics = async (req, res) => {
  try {
    const organizationId = req.user.id;

    // Get all schools under this organization
    const schools = await School.find({ organization: organizationId });
    const schoolIds = schools.map(s => s._id);

    // Total schools count
    const totalSchools = schools.length;
    const activeSchools = schools.filter(s => s.isActive !== false).length;
    const inactiveSchools = totalSchools - activeSchools;

    // Total students count
    const totalStudents = await Student.countDocuments({ school: { $in: schoolIds } });
    const activeStudents = await Student.countDocuments({ school: { $in: schoolIds }, status: 'active' });
    const inactiveStudents = totalStudents - activeStudents;

    // Support tickets count
    const totalTickets = await Ticket.countDocuments({ organization: organizationId });
    const openTickets = await Ticket.countDocuments({ organization: organizationId, status: { $in: ['open', 'in_progress'] } });
    const resolvedTickets = await Ticket.countDocuments({ organization: organizationId, status: { $in: ['resolved', 'closed'] } });

    // Monthly revenue (current month)
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const monthlyPayments = await FeePayment.aggregate([
      {
        $match: {
          organization: organizationId,
          paymentDate: { $gte: startOfMonth, $lte: endOfMonth },
          paymentStatus: 'success'
        }
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$totalCollected' },
          count: { $sum: 1 }
        }
      }
    ]);

    const monthlyRevenue = monthlyPayments.length > 0 ? monthlyPayments[0].totalAmount : 0;
    const paidCount = monthlyPayments.length > 0 ? monthlyPayments[0].count : 0;
    const pendingCount = await FeePayment.countDocuments({
      organization: organizationId,
      paymentStatus: 'pending'
    });

    // School growth data (last 6 months)
    const schoolGrowthData = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthStart = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
      const monthEnd = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0, 23, 59, 59);
      const monthName = monthDate.toLocaleString('en-US', { month: 'short' });

      const count = await School.countDocuments({
        organization: organizationId,
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });

      schoolGrowthData.push({ month: monthName, schools: count });
    }

    // Revenue data (last 6 months)
    const revenueData = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthStart = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
      const monthEnd = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0, 23, 59, 59);
      const monthName = monthDate.toLocaleString('en-US', { month: 'short' });

      const payments = await FeePayment.aggregate([
        {
          $match: {
            organization: organizationId,
            paymentDate: { $gte: monthStart, $lte: monthEnd },
            paymentStatus: 'success'
          }
        },
        {
          $group: {
            _id: null,
            totalAmount: { $sum: '$totalCollected' }
          }
        }
      ]);

      revenueData.push({ month: monthName, revenue: payments.length > 0 ? payments[0].totalAmount : 0 });
    }

    // Recent schools
    const recentSchools = await School.find({ organization: organizationId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Get student counts for each recent school
    const recentSchoolsWithData = await Promise.all(
      recentSchools.map(async (school) => {
        const studentCount = await Student.countDocuments({ school: school._id });
        return {
          _id: school._id,
          name: school.schoolName,
          students: studentCount,
          status: school.isActive !== false ? 'active' : 'inactive',
          email: school.officialEmail,
          createdAt: school.createdAt
        };
      })
    );

    res.status(200).json({
      success: true,
      data: {
        kpi: {
          totalSchools,
          activeSchools,
          inactiveSchools,
          totalStudents,
          activeStudents,
          inactiveStudents,
          monthlyRevenue,
          paidCount,
          pendingCount,
          totalTickets,
          openTickets,
          resolvedTickets
        },
        schoolGrowthData,
        revenueData,
        recentSchools: recentSchoolsWithData
      }
    });

  } catch (error) {
    console.error('getDashboardAnalytics error:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSuperAdminProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const photo = req.file?.path;

    const updates = {};
    if (name) updates.name = name;
    if (photo) updates.photo = photo;

    if (Object.keys(updates).length === 0)
      return res.status(400).json({ success: false, message: 'Nothing to update' });

    const updated = await SuperAdmin.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
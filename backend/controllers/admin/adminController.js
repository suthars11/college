import School from "../../models/school/School.js";
import User from "../../models/users/user.model.js";
import Teacher from "../../models/users/teacher.model.js"
import { sendTeacherCredentialsEmail, sendAccountantCredentialsEmail } from "../../services/emailService.js";
import { generateTeacherCredentials, generateAccountantCredentials } from "../../utils/generateCredentials.js";
import AccountantProfile from "../../models/users/accountant.model.js";

export const getDashboardStats = async (req, res) => {
  try {
    // Get school ID from the authenticated admin
    const schoolId = req.admin.school || req.admin._id;

    // Get school data with students, subjects, staff
    const school = await School.findById(schoolId);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    // Calculate student statistics
    const totalStudents = school.students.length;
    const activeStudents = school.students.filter(s => s.status === 'active').length;
    const inactiveStudents = school.students.filter(s => s.status === 'inactive').length;

    // Calculate subject statistics
    const totalSubjects = school.subjects.length;
    const activeSubjects = school.subjects.filter(s => s.status === 'active').length;
    const inactiveSubjects = school.subjects.filter(s => s.status === 'inactive').length;

    // Calculate staff statistics
    const totalStaff = school.staff.length;
    const activeStaff = school.staff.filter(s => s.status === 'active').length;
    const inactiveStaff = school.staff.filter(s => s.status === 'inactive').length;

    // Get teacher statistics from Teacher model
    const teachers = await Teacher.find({});
    const totalTeachers = teachers.length;
    const activeTeachers = teachers.filter(t => t.status === 'active').length;
    const inactiveTeachers = teachers.filter(t => t.status === 'inactive').length;

    // Get previous stats
    const previousStats = school.previousStats || {
      students: 0,
      teachers: 0,
      staff: 0,
      subjects: 0
    };

    // Calculate trends based on previous stats
    const calculateTrend = (current, previous) => {
      if (previous === 0) return '+0%'; // No previous data, show 0%
      const change = ((current - previous) / previous) * 100;
      return (change >= 0 ? '+' : '') + change.toFixed(1) + '%';
    };

    // Update previous stats if it's been more than a day since last update
    const lastUpdated = school.previousStats?.updatedAt ? new Date(school.previousStats.updatedAt) : null;
    const shouldUpdatePrevious = !lastUpdated || (new Date() - lastUpdated) > 24 * 60 * 60 * 1000; // More than 24 hours

    if (shouldUpdatePrevious && (totalStudents > 0 || totalTeachers > 0 || totalStaff > 0 || totalSubjects > 0)) {
      school.previousStats = {
        students: totalStudents,
        teachers: totalTeachers,
        staff: totalStaff,
        subjects: totalSubjects,
        updatedAt: new Date()
      };
      await school.save();
    }

    res.status(200).json({
      success: true,
      data: {
        students: {
          total: totalStudents,
          active: activeStudents,
          inactive: inactiveStudents,
          trend: calculateTrend(totalStudents, previousStats.students),
          previous: previousStats.students
        },
        teachers: {
          total: totalTeachers,
          active: activeTeachers,
          inactive: inactiveTeachers,
          trend: calculateTrend(totalTeachers, previousStats.teachers),
          previous: previousStats.teachers
        },
        staff: {
          total: totalStaff,
          active: activeStaff,
          inactive: inactiveStaff,
          trend: calculateTrend(totalStaff, previousStats.staff),
          previous: previousStats.staff
        },
        subjects: {
          total: totalSubjects,
          active: activeSubjects,
          inactive: inactiveSubjects,
          trend: calculateTrend(totalSubjects, previousStats.subjects),
          previous: previousStats.subjects
        }
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add a student
export const addStudent = async (req, res) => {
  try {
    const schoolId = req.admin.school || req.admin._id;
    const { studentId, name, email, phone, class: studentClass } = req.body;

    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({ success: false, message: "School not found" });
    }

    // Check if student ID already exists
    const existingStudent = school.students.find(s => s.studentId === studentId);
    if (existingStudent) {
      return res.status(400).json({ success: false, message: "Student ID already exists" });
    }

    school.students.push({
      studentId,
      name,
      email,
      phone,
      class: studentClass,
      status: 'active'
    });

    await school.save();

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: school.students[school.students.length - 1]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add a subject
export const addSubject = async (req, res) => {
  try {
    const schoolId = req.admin.school || req.admin._id;
    const { subjectCode, subjectName, class: subjectClass } = req.body;

    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({ success: false, message: "School not found" });
    }

    // Check if subject code already exists
    const existingSubject = school.subjects.find(s => s.subjectCode === subjectCode);
    if (existingSubject) {
      return res.status(400).json({ success: false, message: "Subject code already exists" });
    }

    school.subjects.push({
      subjectCode,
      subjectName,
      class: subjectClass,
      status: 'active'
    });

    await school.save();

    res.status(201).json({
      success: true,
      message: "Subject added successfully",
      data: school.subjects[school.subjects.length - 1]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add a staff member
export const addStaff = async (req, res) => {
  try {
    const schoolId = req.admin.school || req.admin._id;
    const { staffId, name, email, phone, department, position } = req.body;

    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({ success: false, message: "School not found" });
    }

    // Check if staff ID already exists
    const existingStaff = school.staff.find(s => s.staffId === staffId);
    if (existingStaff) {
      return res.status(400).json({ success: false, message: "Staff ID already exists" });
    }

    school.staff.push({
      staffId,
      name,
      email,
      phone,
      department,
      position,
      status: 'active'
    });

    await school.save();

    res.status(201).json({
      success: true,
      message: "Staff added successfully",
      data: school.staff[school.staff.length - 1]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update previous stats for trend calculation
export const updatePreviousStats = async (req, res) => {
  try {
    const schoolId = req.admin.school || req.admin._id;
    const { students, teachers, subjects, staff } = req.body;

    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({ success: false, message: "School not found" });
    }

    school.previousStats = {
      students: students || school.students.length,
      teachers: teachers || 0, // Teachers are stored in separate collection
      subjects: subjects || school.subjects.length,
      staff: staff || school.staff.length,
      updatedAt: new Date()
    };

    await school.save();

    res.status(200).json({
      success: true,
      message: "Previous stats updated successfully",
      data: school.previousStats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAdminProfile = async (req, res) => {
  try {
    const schoolId = req.admin.school || req.admin._id;
    const { name, email, phone } = req.body;

    // Update User model
    const admin = await User.findById(adminId);
    if (!admin || admin.role !== "admin") {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    // Update admin user record
    if (name) admin.name = name;
    if (email) admin.email = email;

    await admin.save();

    // Also update school profile if needed
    const school = await School.findById(admin.school);
    if (school && name) {
      school.principalName = name;
    }
    if (school && email) {
      school.officialEmail = email;
    }
    if (school && phone) {
      school.officialPhone = phone;
    }
    if (school && req.file) {
      school.adminProfile = {
        ...school.adminProfile,
        avatarUrl: req.file.path
      };
    }
    if (school) await school.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        avatarUrl: school?.adminProfile?.avatarUrl || "",
        name: admin.name || "Admin",
        email: admin.email || "",
        phone: phone || "",
        role: "Admin",
        schoolName: school?.schoolName || "",
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const changeAdminPassword = async (req, res) => {
  try {
    const adminId = req.user?._id;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'All password fields are required',
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match',
      });
    }

    const admin = await User.findById(adminId).select('+password');
    if (!admin || admin.role !== "admin") {
      return res.status(404).json({
        success: false,
        message: 'Admin not found',
      });
    }

    // Use model method to compare password
    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    // Use model method to change password
    await admin.changePassword(newPassword);

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAdminSettings = async (req, res) => {
  try {
    const schoolId = req.user.school;
    const school = await School.findById(schoolId);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: 'School not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        school: {
          schoolName: school.settings?.school?.schoolName || school.schoolName || '',
          address: school.settings?.school?.address || school.address || '',
          contactNumber: school.settings?.school?.contactNumber || school.officialPhone || '',
          logoUrl: school.settings?.school?.logoUrl || '',
        },
        notifications: {
          emailNotifications: school.settings?.notifications?.emailNotifications ?? true,
          smsAlerts: school.settings?.notifications?.smsAlerts ?? false,
          appNotifications: school.settings?.notifications?.appNotifications ?? true,
        },
        uiPreferences: {
          darkMode: school.settings?.uiPreferences?.darkMode ?? false,
          language: school.settings?.uiPreferences?.language || 'en',
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateAdminSettings = async (req, res) => {
  try {
    const schoolId = req.user.school;
    const { school: schoolSettings = {}, notifications = {}, uiPreferences = {} } = req.body;

    const school = await School.findById(schoolId);
    if (!school) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found',
      });
    }

    school.settings = {
      ...school.settings,
      school: {
        ...school.settings?.school,
        ...schoolSettings,
      },
      notifications: {
        ...school.settings?.notifications,
        ...notifications,
      },
      uiPreferences: {
        ...school.settings?.uiPreferences,
        ...uiPreferences,
      },
    };

    if (schoolSettings.schoolName !== undefined) {
      school.schoolName = schoolSettings.schoolName;
    }
    if (schoolSettings.address !== undefined) {
      school.address = schoolSettings.address;
    }
    if (schoolSettings.contactNumber !== undefined) {
      school.officialPhone = schoolSettings.contactNumber;
    }

    await school.save();

    return res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: {
        school: {
          schoolName: school.settings?.school?.schoolName || school.schoolName || '',
          address: school.settings?.school?.address || school.address || '',
          contactNumber: school.settings?.school?.contactNumber || school.officialPhone || '',
          logoUrl: school.settings?.school?.logoUrl || '',
        },
        notifications: {
          emailNotifications: school.settings?.notifications?.emailNotifications ?? true,
          smsAlerts: school.settings?.notifications?.smsAlerts ?? false,
          appNotifications: school.settings?.notifications?.appNotifications ?? true,
        },
        uiPreferences: {
          darkMode: school.settings?.uiPreferences?.darkMode ?? false,
          language: school.settings?.uiPreferences?.language || 'en',
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllTeachers = async (req, res) => {
  try {
    const schoolId = req.user.school;

    const teachers = await Teacher.find({ school: schoolId })
      .populate("user")
      .populate("assignedClasses")
      .populate("subjects")
      .populate("school")
      .sort({ createdAt: -1 });

    res.json({ success: true, teachers });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createTeacher = async (req, res) => {
  try {
    const schoolId = req.user.school;
    const schoolName = req.user.school.schoolName || "SCH";

    const {
      name,
      email,
      phone,
      gender,
      qualification,
      experience,
      joiningDate,
      salary
    } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone are required"
      });
    }

    const existingTeacherUser = await User.findOne({
      email,
      role: "teacher"
    });

    if (existingTeacherUser) {
      return res.status(400).json({
        success: false,
        message: "Teacher with this email already exists"
      });
    }

    const { loginId, plainPassword } = await generateTeacherCredentials(schoolName);

    const user = await User.create({
      name,
      loginId,
      email,
      password: plainPassword,
      role: "teacher",
      school: schoolId
    });

    const teacher = await Teacher.create({
      user: user._id,
      phone,
      gender: gender || "Male",
      qualification,
      experience: experience || 0,
      joiningDate,
      salary,
      school: schoolId
    });

    // 🔗 Link profile
    await user.updateProfileLink(teacher._id, "Teacher");

    // 📧 Send credentials
    try {
      await await sendTeacherCredentialsEmail(
        user,
        loginId,
        plainPassword,
        schoolName
      );
    } catch (err) {
      console.error("Mail error:", err.message);
    }

    res.status(201).json({
      success: true,
      message: "Teacher created successfully",
      credentials: { loginId, password: plainPassword },
      teacher
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const assignTeacher = async (req, res) => {
  try {
    const { assignedClasses, subjects } = req.body;

    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      {
        assignedClasses: assignedClasses || [],
        subjects: subjects || []
      },
      { new: true }
    )
      .populate("assignedClasses", "name")
      .populate("subjects", "name");

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found"
      });
    }

    res.json({
      success: true,
      message: "Assignment updated",
      teacher
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateTeacher = async (req, res) => {
  try {
    const allowedUpdates = [
      "phone",
      "gender",
      "qualification",
      "experience",
      "joiningDate",
      "salary",
      "status"
    ];

    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found"
      });
    }

    res.json({
      success: true,
      message: "Teacher updated",
      teacher
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found"
      });
    }

    // Delete linked user
    await User.findByIdAndDelete(teacher.user);

    // Delete teacher profile
    await teacher.deleteOne();

    res.json({
      success: true,
      message: "Teacher deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const addAccountant = async (req, res) => {
  try {
    const {
      name, email, phone, gender, dob,
      address, qualification, experience, joiningDate, salary,
    } = req.body;

    const schoolId = req.user.school;

    // ── 1. Validation ─────────────────────────────────────────────────────
    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required.",
      });
    }

    // ── 2. Duplicate email check ──────────────────────────────────────────
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // ── 3. Generate credentials ───────────────────────────────────────────
    const { loginId, plainPassword } = await generateAccountantCredentials(name);

    // ── 4. Photo ──────────────────────────────────────────────────────────
    const photoUrl = req.file ? req.file.path : null;

    // ── 5. Create User ────────────────────────────────────────────────────
    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      loginId,
      password: plainPassword,
      role: "accountant",
      school: schoolId,
      status: "active",
    });

    // ── 6. Create Accountant profile ──────────────────────────────────────
    const accountantProfile = await AccountantProfile.create({
      user: newUser._id,
      school: schoolId,
      gender: gender || undefined,
      dob: dob || undefined,
      address: address?.trim() || undefined,
      photo: photoUrl,
      qualification: qualification || undefined,
      experience: experience !== "" ? Number(experience) : undefined,
      joiningDate: joiningDate || undefined,
      salary: salary !== "" ? Number(salary) : undefined,
    });

    // ── 7. Link profile to User ───────────────────────────────────────────
    await User.findByIdAndUpdate(newUser._id, {
      profileId: accountantProfile._id,
      profileModel: "Accountant",
    });

    // ── 8. Send credentials email ─────────────────────────────────────────
    try {
      await sendAccountantCredentialsEmail(
        { name: name.trim(), email: email.toLowerCase().trim() },
        loginId,
        plainPassword,
        req.user.schoolName
      );
    } catch (mailErr) {
      console.error("Accountant credentials email failed:", mailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: "Accountant added successfully. Credentials sent to their email.",
      data: {
        userId: newUser._id,
        loginId: newUser.loginId,
        name: newUser.name,
        email: newUser.email,
        profileId: accountantProfile._id,
      },
    });

  } catch (error) {
    console.error("addAccountant error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to add accountant. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
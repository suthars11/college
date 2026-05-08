import Exam from "../../models/modules/Exam.js"
import School from "../../models/school/School.js"

const parsePagination = (req) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
  return { page, limit, skip: (page - 1) * limit };
};

export const createExam = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { examName, className, subject, examDate, startTime, endTime } = req.body;

    if (!examName || !className || !subject || !examDate || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    const schoolExists = await School.exists({ _id: schoolId });
    if (!schoolExists) {
      return res.status(404).json({
        success: false,
        message: 'School not found',
      });
    }

    const exam = await Exam.create({
      school: schoolId,
      examName,
      className,
      subject,
      examDate,
      startTime,
      endTime,
    });

    return res.status(201).json({
      success: true,
      message: 'Exam created successfully',
      data: exam,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllExams = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { search = '', className = '' } = req.query;
    const { page, limit, skip } = parsePagination(req);

    const query = {
      school: schoolId,
      ...(className ? { className } : {}),
      ...(search
        ? {
          $or: [
            { examName: { $regex: search, $options: 'i' } },
            { subject: { $regex: search, $options: 'i' } },
          ],
        }
        : {}),
    };

    const [exams, total, school] = await Promise.all([
      Exam.find(query).sort({ examDate: 1, startTime: 1 }).skip(skip).limit(limit),
      Exam.countDocuments(query),
      School.findById(schoolId).select('students subjects'),
    ]);

    const classSet = new Set();
    const subjectSet = new Set();

    (school?.students || []).forEach((student) => {
      if (student.class) {
        classSet.add(student.class);
      }
    });

    (school?.subjects || []).forEach((subject) => {
      if (subject.class) {
        classSet.add(subject.class);
      }
      if (subject.subjectName) {
        subjectSet.add(subject.subjectName);
      }
    });

    return res.status(200).json({
      success: true,
      data: exams,
      options: {
        classes: Array.from(classSet),
        subjects: Array.from(subjectSet),
      },
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateExam = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { id } = req.params;

    const exam = await Exam.findOneAndUpdate(
      { _id: id, school: schoolId },
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: 'Exam not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Exam updated successfully',
      data: exam,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteExam = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { id } = req.params;

    const exam = await Exam.findOneAndDelete({ _id: id, school: schoolId });

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: 'Exam not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Exam deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
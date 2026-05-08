import Notice from "../../models/common/Notice.js";

const parsePagination = (req) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
  return { page, limit, skip: (page - 1) * limit };
};

export const createNotice = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { title, content, type, visibleToParents } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required',
      });
    }

    const notice = await Notice.create({
      school: schoolId,
      title,
      content,
      type: type || 'general',
      visibleToParents: visibleToParents || false,
      createdBy: req.admin?.name || 'Admin',
    });

    return res.status(201).json({
      success: true,
      message: 'Notice created successfully',
      data: notice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllNotices = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { type, search } = req.query;
    const { page, limit, skip } = parsePagination(req);

    const query = { school: schoolId };
    if (type && type !== 'all') query.type = type;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const [notices, total] = await Promise.all([
      Notice.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Notice.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      data: notices,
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

export const updateNotice = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { id } = req.params;

    const notice = await Notice.findOneAndUpdate(
      { _id: id, school: schoolId },
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Notice updated successfully',
      data: notice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteNotice = async (req, res) => {
  try {
    const schoolId = req.admin?._id;
    const { id } = req.params;

    const notice = await Notice.findOneAndDelete({ _id: id, school: schoolId });

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Notice deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

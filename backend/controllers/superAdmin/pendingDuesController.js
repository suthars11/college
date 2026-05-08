import FeeInstallment from "../../models/finance/FeeInstallment.model.js";
import mongoose from "mongoose";

// =======================
// PENDING DUES AGGREGATIONS
// =======================

export const getPendingDues = async (req, res) => {
  try {
    const filter = req.query.school
      ? { school: new mongoose.Types.ObjectId(req.query.school) }
      : {};

    // Find installments where status is active/defaulted and totalDue > 0
    const pendingDues = await FeeInstallment.find({
      ...filter,
      status: { $in: ["active", "defaulted"] },
      totalDue: { $gt: 0 },
    })
      .populate("studentId", "name loginId")
      .populate({
        path: "feeStructureId",
        select: "classId academicYear",
        populate: {
          path: "classId",
          select: "className",
        },
      })
      .sort({ "installments.dueDate": 1 })
      .limit(100); // For overview table limit

    // Map data to match the UI grid
    const formattedData = pendingDues.map((doc) => {
      // Find earliest due date among the installments that are not paid
      const unpaidInstallments = doc.installments.filter(
        (inst) => inst.amountDue > inst.amountPaid,
      );
      const earliestDueDate =
        unpaidInstallments.length > 0 ? unpaidInstallments[0].dueDate : null;

      // Priority Status logic
      let priority = "Low";
      if (earliestDueDate) {
        const daysOverdue =
          (new Date() - earliestDueDate) / (1000 * 60 * 60 * 24);
        if (daysOverdue > 15) priority = "High";
        else if (daysOverdue > 0) priority = "Medium";
      }

      return {
        id: doc.studentId?.loginId || "UNKNOWN",
        name: doc.studentId?.name || "Unknown Student",
        class: doc.feeStructureId?.classId?.className || "Unknown Class",
        totalDue: `₹${doc.totalDue.toLocaleString()}`,
        dueDate: earliestDueDate
          ? new Date(earliestDueDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : "N/A",
        status: priority,
        rawDocId: doc._id,
      };
    });

    res.status(200).json({ success: true, data: formattedData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

import Expense from "../../models/finance/Expense.model.js";
import Feepayment from "../../models/finance/Feepayment.model.js";
import Payroll from "../../models/finance/Payroll.model.js";
import SalarySlip from "../../models/finance/Salaryslip.model.js";
import FeeInstallment from "../../models/finance/FeeInstallment.model.js";
import mongoose from "mongoose";

// =======================
// EXPENSE OVERSIGHT (CRUD)
// =======================

export const createExpense = async (req, res) => {
    try {
        const expense = new Expense({ ...req.body, recordedBy: req.user._id });
        await expense.save();
        res.status(201).json({ success: true, data: expense });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getAllExpenses = async (req, res) => {
    try {
        const filter = req.query.school ? { school: req.query.school } : {};
        const expenses = await Expense.find(filter)
            .populate("school", "name")
            .populate("recordedBy", "name");
        res.status(200).json({ success: true, data: expenses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getExpenseById = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id)
            .populate("school", "name")
            .populate("recordedBy", "name");
        if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });
        res.status(200).json({ success: true, data: expense });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });
        res.status(200).json({ success: true, data: expense });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });
        res.status(200).json({ success: true, message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// =======================
// FEE PAYMENT OVERSIGHT
// =======================

export const getAllFeePayments = async (req, res) => {
    try {
        const filter = req.query.school ? { school: req.query.school } : {};
        const payments = await Feepayment.find(filter)
            .populate("school", "name")
            .populate("studentId", "name rollNumber")
            .populate("collectedBy", "name");
        res.status(200).json({ success: true, data: payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// =======================
// PAYROLL OVERSIGHT (CRUD)
// =======================

export const createPayroll = async (req, res) => {
    try {
        const payroll = new Payroll(req.body);
        await payroll.save();
        res.status(201).json({ success: true, data: payroll });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getAllPayrolls = async (req, res) => {
    try {
        const filter = req.query.school ? { school: req.query.school } : {};
        const payrolls = await Payroll.find(filter).populate("school", "name");
        res.status(200).json({ success: true, data: payrolls });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getPayrollById = async (req, res) => {
    try {
        const payroll = await Payroll.findById(req.params.id).populate("school", "name");
        if (!payroll) return res.status(404).json({ success: false, message: "Payroll not found" });
        res.status(200).json({ success: true, data: payroll });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updatePayroll = async (req, res) => {
    try {
        const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!payroll) return res.status(404).json({ success: false, message: "Payroll not found" });
        res.status(200).json({ success: true, data: payroll });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const deletePayroll = async (req, res) => {
    try {
        const payroll = await Payroll.findByIdAndDelete(req.params.id);
        if (!payroll) return res.status(404).json({ success: false, message: "Payroll not found" });
        res.status(200).json({ success: true, message: "Payroll deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// =======================
// SALARY SLIP OVERSIGHT (CRUD)
// =======================

export const createSalarySlip = async (req, res) => {
    try {
        const salarySlip = new SalarySlip(req.body);
        await salarySlip.save();
        res.status(201).json({ success: true, data: salarySlip });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getAllSalarySlips = async (req, res) => {
    try {
        const filter = req.query.school ? { school: req.query.school } : {};
        const salarySlips = await SalarySlip.find(filter)
            .populate("school", "name")
            .populate("employee", "name employeeId");
        res.status(200).json({ success: true, data: salarySlips });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getSalarySlipById = async (req, res) => {
    try {
        const salarySlip = await SalarySlip.findById(req.params.id)
            .populate("school", "name")
            .populate("employee", "name employeeId");
        if (!salarySlip) return res.status(404).json({ success: false, message: "Salary Slip not found" });
        res.status(200).json({ success: true, data: salarySlip });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateSalarySlip = async (req, res) => {
    try {
        const salarySlip = await SalarySlip.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!salarySlip) return res.status(404).json({ success: false, message: "Salary Slip not found" });
        res.status(200).json({ success: true, data: salarySlip });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const deleteSalarySlip = async (req, res) => {
    try {
        const salarySlip = await SalarySlip.findByIdAndDelete(req.params.id);
        if (!salarySlip) return res.status(404).json({ success: false, message: "Salary Slip not found" });
        res.status(200).json({ success: true, message: "Salary Slip deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// =======================
// SYSTEM FULL FINANCE ANALYTICS
// =======================

export const getFinanceAnalytics = async (req, res) => {
    try {
        const filter = req.query.school ? { school: new mongoose.Types.ObjectId(req.query.school) } : {};
        
        // 1. Total revenue & expenses
        const [totalExpensesAggr, totalFeePaymentsAggr] = await Promise.all([
            Expense.aggregate([
                { $match: filter },
                { $group: { _id: null, total: { $sum: "$amount" } } }
            ]),
            Feepayment.aggregate([
                { $match: { ...filter, paymentStatus: 'success' } },
                { $group: { _id: null, total: { $sum: "$amountPaid" } } }
            ])
        ]);

        const totalExpense = totalExpensesAggr.length > 0 ? totalExpensesAggr[0].total : 0;
        const totalRevenue = totalFeePaymentsAggr.length > 0 ? totalFeePaymentsAggr[0].total : 0;

        // 2. Monthly Trend (Income vs Expense)
        const incomeByMonth = await Feepayment.aggregate([
            { $match: { ...filter, paymentStatus: 'success' } },
            {
                $group: {
                    _id: { $month: "$paymentDate" },
                    income: { $sum: "$amountPaid" }
                }
            }
        ]);

        const expenseByMonth = await Expense.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: { $month: "$expenseDate" },
                    expense: { $sum: "$amount" }
                }
            }
        ]);

        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthlyData = months.map((month, index) => {
            const inc = incomeByMonth.find(i => i._id === index + 1);
            const exp = expenseByMonth.find(e => e._id === index + 1);
            return {
                name: month,
                income: inc ? inc.income : 0,
                expense: exp ? exp.expense : 0
            };
        });

        // 3. Outstanding Dues (sum of totalDue from active FeeInstallments)
        const totalDuesAggr = await FeeInstallment.aggregate([
            { $match: { ...filter, status: { $in: ['active', 'defaulted'] } } },
            { $group: { _id: null, totalDue: { $sum: "$totalDue" } } }
        ]);
        const outstandingDues = totalDuesAggr.length > 0 ? totalDuesAggr[0].totalDue : 0;

        // 4. Expense Breakdown by Category
        const expenseCategoryAggr = await Expense.aggregate([
            { $match: filter },
            { $group: { _id: "$category", value: { $sum: "$amount" } } }
        ]);
        const expenseBreakdown = expenseCategoryAggr.map(item => ({
            name: item._id,
            amount: item.value
        }));

        // 5. Dynamic Fee Breakdown via Aggregation
        // We calculate the proportion of each FeeHead assigned inside the active FeeStructures and assign the revenue amount to it.
        const dynamicFeeBreakdownAggr = await Feepayment.aggregate([
            { $match: { ...filter, paymentStatus: 'success' } },
            // Join FeeInstallment
            {
                $lookup: {
                    from: "feeinstallments",
                    localField: "feeInstallmentId",
                    foreignField: "_id",
                    as: "installment"
                }
            },
            { $unwind: "$installment" },
            // Join FeeStructure
            {
                $lookup: {
                    from: "feestructures",
                    localField: "installment.feeStructureId",
                    foreignField: "_id",
                    as: "structure"
                }
            },
            { $unwind: "$structure" },
            // Distribute across feeLines
            { $unwind: "$structure.feeLines" },
            // Join FeeHead
            {
                $lookup: {
                    from: "feeheads",
                    localField: "structure.feeLines.feeHeadId",
                    foreignField: "_id",
                    as: "head"
                }
            },
            { $unwind: "$head" },
            // Calculate proportional value
            {
                $project: {
                    headName: "$head.name",
                    amountAllocated: {
                        $cond: [
                            { $gt: ["$structure.totalAmount", 0] },
                            {
                                $multiply: [
                                    "$amountPaid", 
                                    { $divide: ["$structure.feeLines.amount", "$structure.totalAmount"] }
                                ]
                            },
                            0
                        ]
                    }
                }
            },
            // Group and summarize by head name
            {
                $group: {
                    _id: "$headName",
                    value: { $round: [{ $sum: "$amountAllocated" }, 2] }
                }
            }
        ]);

        const standardColors = ['#4F46E5', '#F59E0B', '#10B981', '#6366F1', '#EC4899', '#3B82F6', '#8B5CF6'];
        const feeBreakdown = dynamicFeeBreakdownAggr.map((item, idx) => ({
            name: item._id,
            value: item.value,
            color: standardColors[idx % standardColors.length]
        }));

        res.status(200).json({
            success: true,
            data: {
                totalExpense,
                totalRevenue,
                outstandingDues,
                netProfit: totalRevenue - totalExpense,
                monthlyData,
                expenseBreakdown,
                feeBreakdown
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

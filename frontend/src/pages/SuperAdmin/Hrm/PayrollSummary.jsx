import React, { useMemo, useState } from "react";
import { Banknote, Download, Eye, CheckCircle2, X } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { toast } from "react-hot-toast";

const monthOptions = [
  { label: "January", value: "January" },
  { label: "February", value: "February" },
  { label: "March", value: "March" },
  { label: "April", value: "April" },
  { label: "May", value: "May" },
  { label: "June", value: "June" },
  { label: "July", value: "July" },
  { label: "August", value: "August" },
  { label: "September", value: "September" },
  { label: "October", value: "October" },
  { label: "November", value: "November" },
  { label: "December", value: "December" },
];

const yearOptions = [2025, 2026, 2027];

const initialBranchPayroll = [
  {
    id: "dps-andheri",
    branchName: "DPS Andheri",
    totalStaff: 68,
    totalPayroll: 840000,
    amountDisbursed: 840000,
    status: "Processed",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 38, totalSalary: 510000, status: "Paid" },
      { department: "Admin", staffCount: 8, totalSalary: 98000, status: "Paid" },
      { department: "Accounts", staffCount: 6, totalSalary: 89000, status: "Paid" },
      { department: "Front Office", staffCount: 5, totalSalary: 56000, status: "Paid" },
      { department: "Support", staffCount: 11, totalSalary: 87000, status: "Paid" },
    ],
  },
  {
    id: "dps-borivali",
    branchName: "DPS Borivali",
    totalStaff: 61,
    totalPayroll: 720000,
    amountDisbursed: 720000,
    status: "Processed",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 35, totalSalary: 434000, status: "Paid" },
      { department: "Admin", staffCount: 8, totalSalary: 97000, status: "Paid" },
      { department: "Accounts", staffCount: 5, totalSalary: 76000, status: "Paid" },
      { department: "Front Office", staffCount: 4, totalSalary: 48000, status: "Paid" },
      { department: "Support", staffCount: 9, totalSalary: 65000, status: "Paid" },
    ],
  },
  {
    id: "dps-virar",
    branchName: "DPS Virar",
    totalStaff: 56,
    totalPayroll: 650000,
    amountDisbursed: 410000,
    status: "Partial",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 31, totalSalary: 392000, status: "Partial" },
      { department: "Admin", staffCount: 7, totalSalary: 84000, status: "Partial" },
      { department: "Accounts", staffCount: 5, totalSalary: 67000, status: "Partial" },
      { department: "Front Office", staffCount: 4, totalSalary: 43000, status: "Partial" },
      { department: "Support", staffCount: 9, totalSalary: 64000, status: "Partial" },
    ],
  },
  {
    id: "dps-vasai",
    branchName: "DPS Vasai",
    totalStaff: 49,
    totalPayroll: 590000,
    amountDisbursed: 0,
    status: "Pending",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 29, totalSalary: 360000, status: "Pending" },
      { department: "Admin", staffCount: 6, totalSalary: 73000, status: "Pending" },
      { department: "Accounts", staffCount: 4, totalSalary: 58000, status: "Pending" },
      { department: "Front Office", staffCount: 3, totalSalary: 36000, status: "Pending" },
      { department: "Support", staffCount: 7, totalSalary: 63000, status: "Pending" },
    ],
  },
  {
    id: "dps-nalasopara",
    branchName: "DPS Nalasopara",
    totalStaff: 52,
    totalPayroll: 610000,
    amountDisbursed: 0,
    status: "Not Started",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 30, totalSalary: 375000, status: "Not Started" },
      { department: "Admin", staffCount: 7, totalSalary: 76000, status: "Not Started" },
      { department: "Accounts", staffCount: 4, totalSalary: 61000, status: "Not Started" },
      { department: "Front Office", staffCount: 3, totalSalary: 39000, status: "Not Started" },
      { department: "Support", staffCount: 8, totalSalary: 59000, status: "Not Started" },
    ],
  },
  {
    id: "dps-mira-road",
    branchName: "DPS Mira Road",
    totalStaff: 66,
    totalPayroll: 780000,
    amountDisbursed: 780000,
    status: "Processed",
    departmentBreakdown: [
      { department: "Teaching", staffCount: 39, totalSalary: 485000, status: "Paid" },
      { department: "Admin", staffCount: 7, totalSalary: 95000, status: "Paid" },
      { department: "Accounts", staffCount: 6, totalSalary: 82000, status: "Paid" },
      { department: "Front Office", staffCount: 4, totalSalary: 50000, status: "Paid" },
      { department: "Support", staffCount: 10, totalSalary: 68000, status: "Paid" },
    ],
  },
];

const departmentData = [
  { department: "Teaching", totalStaff: 180, averageSalary: 42000 },
  { department: "Admin", totalStaff: 24, averageSalary: 35000 },
  { department: "Accounts", totalStaff: 18, averageSalary: 38000 },
  { department: "Front Office", totalStaff: 12, averageSalary: 28000 },
  { department: "Support", totalStaff: 30, averageSalary: 22000 },
];

const initialActivity = [
  {
    id: 1,
    action: "DPS Andheri payroll approved",
    amount: 840000,
    timestamp: "Today, 09:42 AM",
    approvedBy: "Super Admin",
  },
  {
    id: 2,
    action: "DPS Borivali payroll approved",
    amount: 720000,
    timestamp: "Today, 09:05 AM",
    approvedBy: "Super Admin",
  },
  {
    id: 3,
    action: "DPS Mira Road payroll approved",
    amount: 780000,
    timestamp: "Yesterday, 06:10 PM",
    approvedBy: "Super Admin",
  },
  {
    id: 4,
    action: "DPS Virar payroll partially disbursed",
    amount: 410000,
    timestamp: "Yesterday, 02:22 PM",
    approvedBy: "Super Admin",
  },
  {
    id: 5,
    action: "DPS Vasai payroll submitted for approval",
    amount: 590000,
    timestamp: "Yesterday, 11:36 AM",
    approvedBy: "Super Admin",
  },
  {
    id: 6,
    action: "DPS Nalasopara payroll cycle initiated",
    amount: 610000,
    timestamp: "2 days ago, 04:14 PM",
    approvedBy: "Super Admin",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getStatusBadgeClass = (status) => {
  if (status === "Processed") return "bg-emerald-100 text-emerald-700";
  if (status === "Partial") return "bg-amber-100 text-amber-700";
  if (status === "Pending") return "bg-rose-100 text-rose-700";
  return "bg-slate-200 text-slate-700";
};

const PayrollSummary = () => {
  const [selectedMonth, setSelectedMonth] = useState("March");
  const [selectedYear, setSelectedYear] = useState(2026);
  const [branchPayrollData, setBranchPayrollData] = useState(initialBranchPayroll);
  const [recentActivity, setRecentActivity] = useState(initialActivity);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [approvalBranch, setApprovalBranch] = useState(null);
  const [remarks, setRemarks] = useState("");

  const totalPayroll = useMemo(
    () => branchPayrollData.reduce((sum, branch) => sum + branch.totalPayroll, 0),
    [branchPayrollData]
  );

  const totalStaffPaid = useMemo(
    () =>
      branchPayrollData
        .filter((branch) => branch.status === "Processed" || branch.status === "Partial")
        .reduce((sum, branch) => sum + branch.totalStaff, 0),
    [branchPayrollData]
  );

  const pendingApprovals = useMemo(
    () => branchPayrollData.filter((branch) => branch.status === "Pending").length,
    [branchPayrollData]
  );

  const processedBranches = useMemo(
    () => branchPayrollData.filter((branch) => branch.status === "Processed").length,
    [branchPayrollData]
  );

  const chartData = useMemo(
    () =>
      branchPayrollData.map((branch) => ({
        branchName: branch.branchName.replace("DPS ", ""),
        totalPayroll: branch.totalPayroll,
        disbursed: branch.amountDisbursed,
      })),
    [branchPayrollData]
  );

  const departmentSummary = useMemo(() => {
    const computed = departmentData.map((dept) => {
      const totalPayout = dept.totalStaff * dept.averageSalary;
      return {
        ...dept,
        totalPayout,
      };
    });

    const totalDepartmentPayout = computed.reduce((sum, dept) => sum + dept.totalPayout, 0);

    return computed.map((dept) => ({
      ...dept,
      sharePercent: (dept.totalPayout / totalDepartmentPayout) * 100,
    }));
  }, []);

  const pieColors = ["#2563eb", "#0ea5e9", "#14b8a6", "#22c55e", "#6366f1"];

  const handlePeriodChange = (month, year) => {
    setSelectedMonth(month);
    setSelectedYear(year);
    // TODO: fetch from /api/superadmin/hrm/payroll?month=&year= on month/year change
  };

  const openApprovalModal = (branch) => {
    setApprovalBranch(branch);
    setRemarks("");
  };

  const closeApprovalModal = () => {
    setApprovalBranch(null);
    setRemarks("");
  };

  const handleApprovePayroll = () => {
    if (!approvalBranch) return;

    // TODO: PATCH /api/superadmin/hrm/payroll/:branchId/approve on Approve confirm
    setBranchPayrollData((prev) =>
      prev.map((branch) =>
        branch.id === approvalBranch.id
          ? {
              ...branch,
              status: "Processed",
              amountDisbursed: branch.totalPayroll,
              departmentBreakdown: branch.departmentBreakdown.map((dept) => ({
                ...dept,
                status: "Paid",
              })),
            }
          : branch
      )
    );

    setRecentActivity((prev) => [
      {
        id: Date.now(),
        action: `${approvalBranch.branchName} payroll approved`,
        amount: approvalBranch.totalPayroll,
        timestamp: "Just now",
        approvedBy: "Super Admin",
      },
      ...prev,
    ]);

    toast.success(`Payroll approved for ${approvalBranch.branchName}`);
    closeApprovalModal();
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4">
            <Banknote className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">Payroll Overview</h1>
            <p className="text-slate-400 text-sm font-bold">
              View and manage payroll across all branches
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedMonth}
            onChange={(event) => handlePeriodChange(event.target.value, selectedYear)}
            className="bg-transparent text-slate-700 font-bold text-sm outline-none"
          >
            {monthOptions.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(event) => handlePeriodChange(selectedMonth, Number(event.target.value))}
            className="bg-transparent text-slate-700 font-bold text-sm outline-none"
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mb-2">
            Total Payroll This Month
          </p>
          <h3 className="text-3xl font-black text-blue-600">{formatCurrency(totalPayroll)}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mb-2">
            Total Staff Paid
          </p>
          <h3 className="text-3xl font-black text-slate-800">{totalStaffPaid}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mb-2">
            Pending Payroll Approvals
          </p>
          <h3 className="text-3xl font-black text-amber-600">{pendingApprovals}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest mb-2">
            Branches with Payroll Processed
          </p>
          <h3 className="text-3xl font-black text-slate-800">
            {processedBranches}/{branchPayrollData.length}
          </h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-black text-slate-800">Branch wise Payroll Summary</h2>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Branch Name
                </th>
                <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Total Staff
                </th>
                <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Total Payroll Amount
                </th>
                <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Amount Disbursed
                </th>
                <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Amount Pending
                </th>
                <th className="text-center pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Payroll Status
                </th>
                <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchPayrollData.map((branch) => {
                const pendingAmount = branch.totalPayroll - branch.amountDisbursed;

                return (
                  <tr key={branch.id} className="hover:bg-slate-50/70 transition-all">
                    <td className="py-5 font-bold text-slate-800">{branch.branchName}</td>
                    <td className="py-5 text-right font-bold text-slate-700">{branch.totalStaff}</td>
                    <td className="py-5 text-right font-bold text-slate-700">
                      {formatCurrency(branch.totalPayroll)}
                    </td>
                    <td className="py-5 text-right font-bold text-emerald-600">
                      {formatCurrency(branch.amountDisbursed)}
                    </td>
                    <td
                      className={`py-5 text-right font-bold ${
                        pendingAmount > 0 ? "text-rose-600" : "text-slate-500"
                      }`}
                    >
                      {formatCurrency(pendingAmount)}
                    </td>
                    <td className="py-5 text-center">
                      <span
                        className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getStatusBadgeClass(
                          branch.status
                        )}`}
                      >
                        {branch.status}
                      </span>
                    </td>
                    <td className="py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedBranch(branch)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all"
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>

                        {branch.status === "Pending" && (
                          <button
                            type="button"
                            onClick={() => openApprovalModal(branch)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Payroll Distribution by Branch</h2>
        <div className="w-full h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="branchName"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                tickFormatter={(value) =>
                  new Intl.NumberFormat("en-IN", {
                    notation: "compact",
                    compactDisplay: "short",
                    maximumFractionDigits: 1,
                  }).format(value)
                }
              />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend verticalAlign="bottom" height={24} />
              <Bar dataKey="totalPayroll" fill="#2563eb" name="Total Payroll" radius={[8, 8, 0, 0]} />
              <Bar dataKey="disbursed" fill="#10b981" name="Disbursed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">
          Department wise Payroll (All Branches)
        </h2>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
          <div className="xl:col-span-3 overflow-x-auto">
            <table className="w-full min-w-[620px]">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                    Department
                  </th>
                  <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                    Total Staff
                  </th>
                  <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                    Average Salary
                  </th>
                  <th className="text-right pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                    Total Payout
                  </th>
                  <th className="text-left pb-4 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                    % of Total Payroll
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {departmentSummary.map((department) => (
                  <tr key={department.department}>
                    <td className="py-5 font-bold text-slate-800">{department.department}</td>
                    <td className="py-5 text-right font-bold text-slate-700">
                      {department.totalStaff}
                    </td>
                    <td className="py-5 text-right font-bold text-slate-700">
                      {formatCurrency(department.averageSalary)}
                    </td>
                    <td className="py-5 text-right font-bold text-slate-700">
                      {formatCurrency(department.totalPayout)}
                    </td>
                    <td className="py-5 w-[180px]">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 rounded-full bg-slate-100 w-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-600"
                            style={{ width: `${department.sharePercent.toFixed(1)}%` }}
                          />
                        </div>
                        <span className="text-xs font-black text-slate-700 min-w-[36px] text-right">
                          {department.sharePercent.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="xl:col-span-2">
            <h3 className="text-lg font-black text-slate-800 mb-4">Payroll by Department</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentSummary}
                    dataKey="totalPayout"
                    nameKey="department"
                    cx="50%"
                    cy="50%"
                    outerRadius={92}
                    innerRadius={48}
                    paddingAngle={2}
                  >
                    {departmentSummary.map((entry, index) => (
                      <Cell key={entry.department} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Legend verticalAlign="bottom" height={24} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Recent Payroll Activity</h2>
        <div className="space-y-0">
          {recentActivity.slice(0, 6).map((activity, index) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="h-3 w-3 rounded-full bg-blue-600 mt-2" />
                {index < Math.min(recentActivity.length, 6) - 1 && (
                  <span className="w-px h-14 bg-slate-200" />
                )}
              </div>
              <div className="pb-6">
                <p className="text-sm font-bold text-slate-800">
                  {activity.action} - {formatCurrency(activity.amount)}
                </p>
                <p className="text-xs text-slate-400 mt-1">{activity.timestamp}</p>
                <p className="text-xs font-bold text-slate-600 mt-1">
                  Approved by: {activity.approvedBy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedBranch && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => setSelectedBranch(null)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl p-6 sm:p-8 overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-3xl font-black text-slate-800">{selectedBranch.branchName}</h3>
                <p className="text-slate-400 font-bold mt-1">
                  {selectedMonth} {selectedYear}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBranch(null)}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left pb-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                      Department
                    </th>
                    <th className="text-right pb-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                      Staff Count
                    </th>
                    <th className="text-right pb-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                      Total Salary
                    </th>
                    <th className="text-center pb-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedBranch.departmentBreakdown.map((item) => (
                    <tr key={item.department}>
                      <td className="py-4 font-bold text-slate-800">{item.department}</td>
                      <td className="py-4 text-right font-bold text-slate-700">{item.staffCount}</td>
                      <td className="py-4 text-right font-bold text-slate-700">
                        {formatCurrency(item.totalSalary)}
                      </td>
                      <td className="py-4 text-center">
                        <span
                          className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getStatusBadgeClass(
                            item.status === "Paid" ? "Processed" : item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200">
                    <td className="pt-4 font-black text-slate-800">Total</td>
                    <td className="pt-4 text-right font-black text-slate-800">
                      {selectedBranch.totalStaff}
                    </td>
                    <td className="pt-4 text-right font-black text-blue-600">
                      {formatCurrency(selectedBranch.totalPayroll)}
                    </td>
                    <td className="pt-4" />
                  </tr>
                </tfoot>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBranch(null)}
              className="mt-8 w-full bg-blue-600 text-white font-bold rounded-2xl py-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
            >
              Close
            </button>
          </aside>
        </div>
      )}

      {approvalBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onClick={closeApprovalModal} />
          <div className="relative w-full max-w-xl bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-800">Approve Payroll</h3>
                <p className="text-slate-400 text-sm font-bold mt-1">
                  Confirm payroll approval for selected branch
                </p>
              </div>
              <button
                type="button"
                onClick={closeApprovalModal}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2">
                  Branch Name
                </label>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-800">
                  {approvalBranch.branchName}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2">
                  Total Amount to Approve
                </label>
                <div className="rounded-2xl border border-slate-200 bg-blue-50 px-4 py-4 text-3xl font-black text-blue-600">
                  {formatCurrency(approvalBranch.totalPayroll)}
                </div>
              </div>

              <div>
                <label
                  htmlFor="approval-remarks"
                  className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2"
                >
                  Remarks (Optional)
                </label>
                <textarea
                  id="approval-remarks"
                  rows={4}
                  value={remarks}
                  onChange={(event) => setRemarks(event.target.value)}
                  placeholder="Add approval remarks..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <button
                type="button"
                onClick={handleApprovePayroll}
                className="w-full bg-blue-600 text-white font-bold rounded-2xl py-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                Approve Payroll
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollSummary;

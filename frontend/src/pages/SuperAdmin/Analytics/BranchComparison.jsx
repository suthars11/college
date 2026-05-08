import React, { useMemo, useState } from "react";
import { AlertCircle, GitBranch, X } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

const branchData = [
  {
    id: "andheri",
    branchName: "DPS Andheri",
    students: 1240,
    staff: 86,
    attendance: 91,
    passPercent: 94,
    feeCollection: 88,
    score: 8.2,
    trend: "up",
    mainIssue: "Minor transport delays",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 89 },
      { month: "Dec", value: 90 },
      { month: "Jan", value: 90 },
      { month: "Feb", value: 91 },
      { month: "Mar", value: 91 },
      { month: "Apr", value: 92 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 82 },
      { month: "Dec", value: 84 },
      { month: "Jan", value: 85 },
      { month: "Feb", value: 86 },
      { month: "Mar", value: 88 },
      { month: "Apr", value: 88 },
    ],
    studentsDetail: {
      total: 1240,
      active: 1218,
      newAdmissions: 146,
      dropouts: 12,
      classStrength: [
        { className: "Class 1-2", strength: 260 },
        { className: "Class 3-5", strength: 380 },
        { className: "Class 6-8", strength: 320 },
        { className: "Class 9-10", strength: 280 },
      ],
    },
    staffDetail: {
      teaching: 58,
      admin: 14,
      accounts: 7,
      support: 7,
      attendanceRate: 95,
      resignationsThisYear: 4,
    },
    financeDetail: {
      feeExpected: 42000000,
      feeCollected: 36960000,
      feePending: 5040000,
      topDueStudents: [
        { name: "Aarav Shah", className: "Class 10", due: 38000 },
        { name: "Mehak Sinha", className: "Class 9", due: 34000 },
        { name: "Zayan Khan", className: "Class 8", due: 31500 },
      ],
    },
  },
  {
    id: "borivali",
    branchName: "DPS Borivali",
    students: 980,
    staff: 72,
    attendance: 88,
    passPercent: 91,
    feeCollection: 85,
    score: 7.8,
    trend: "up",
    mainIssue: "Mid-level teacher attrition",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 85 },
      { month: "Dec", value: 86 },
      { month: "Jan", value: 87 },
      { month: "Feb", value: 87 },
      { month: "Mar", value: 88 },
      { month: "Apr", value: 88 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 80 },
      { month: "Dec", value: 81 },
      { month: "Jan", value: 82 },
      { month: "Feb", value: 84 },
      { month: "Mar", value: 85 },
      { month: "Apr", value: 85 },
    ],
    studentsDetail: {
      total: 980,
      active: 960,
      newAdmissions: 118,
      dropouts: 9,
      classStrength: [
        { className: "Class 1-2", strength: 210 },
        { className: "Class 3-5", strength: 300 },
        { className: "Class 6-8", strength: 250 },
        { className: "Class 9-10", strength: 220 },
      ],
    },
    staffDetail: {
      teaching: 48,
      admin: 11,
      accounts: 6,
      support: 7,
      attendanceRate: 93,
      resignationsThisYear: 5,
    },
    financeDetail: {
      feeExpected: 32500000,
      feeCollected: 27625000,
      feePending: 4875000,
      topDueStudents: [
        { name: "Rudra Patil", className: "Class 9", due: 36500 },
        { name: "Myra Desai", className: "Class 8", due: 34200 },
        { name: "Arjun Rao", className: "Class 10", due: 33000 },
      ],
    },
  },
  {
    id: "virar",
    branchName: "DPS Virar",
    students: 760,
    staff: 58,
    attendance: 84,
    passPercent: 87,
    feeCollection: 79,
    score: 7.5,
    trend: "up",
    mainIssue: "Classroom capacity constraints",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 81 },
      { month: "Dec", value: 82 },
      { month: "Jan", value: 83 },
      { month: "Feb", value: 84 },
      { month: "Mar", value: 84 },
      { month: "Apr", value: 84 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 73 },
      { month: "Dec", value: 74 },
      { month: "Jan", value: 76 },
      { month: "Feb", value: 77 },
      { month: "Mar", value: 79 },
      { month: "Apr", value: 79 },
    ],
    studentsDetail: {
      total: 760,
      active: 744,
      newAdmissions: 96,
      dropouts: 11,
      classStrength: [
        { className: "Class 1-2", strength: 170 },
        { className: "Class 3-5", strength: 220 },
        { className: "Class 6-8", strength: 190 },
        { className: "Class 9-10", strength: 180 },
      ],
    },
    staffDetail: {
      teaching: 39,
      admin: 8,
      accounts: 5,
      support: 6,
      attendanceRate: 91,
      resignationsThisYear: 6,
    },
    financeDetail: {
      feeExpected: 26200000,
      feeCollected: 20698000,
      feePending: 5502000,
      topDueStudents: [
        { name: "Vihaan Shinde", className: "Class 8", due: 31200 },
        { name: "Kaira Thomas", className: "Class 7", due: 30400 },
        { name: "Ayaan Iqbal", className: "Class 10", due: 28700 },
      ],
    },
  },
  {
    id: "vasai",
    branchName: "DPS Vasai",
    students: 640,
    staff: 52,
    attendance: 81,
    passPercent: 83,
    feeCollection: 75,
    score: 7.1,
    trend: "down",
    mainIssue: "Fee collection delays",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 82 },
      { month: "Dec", value: 82 },
      { month: "Jan", value: 81 },
      { month: "Feb", value: 81 },
      { month: "Mar", value: 81 },
      { month: "Apr", value: 81 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 77 },
      { month: "Dec", value: 77 },
      { month: "Jan", value: 76 },
      { month: "Feb", value: 76 },
      { month: "Mar", value: 75 },
      { month: "Apr", value: 75 },
    ],
    studentsDetail: {
      total: 640,
      active: 623,
      newAdmissions: 82,
      dropouts: 14,
      classStrength: [
        { className: "Class 1-2", strength: 140 },
        { className: "Class 3-5", strength: 190 },
        { className: "Class 6-8", strength: 160 },
        { className: "Class 9-10", strength: 150 },
      ],
    },
    staffDetail: {
      teaching: 34,
      admin: 7,
      accounts: 4,
      support: 7,
      attendanceRate: 89,
      resignationsThisYear: 8,
    },
    financeDetail: {
      feeExpected: 22500000,
      feeCollected: 16875000,
      feePending: 5625000,
      topDueStudents: [
        { name: "Reyansh More", className: "Class 10", due: 34600 },
        { name: "Anvi Kulkarni", className: "Class 9", due: 32800 },
        { name: "Kabir Salvi", className: "Class 8", due: 31500 },
      ],
    },
  },
  {
    id: "nalasopara",
    branchName: "DPS Nalasopara",
    students: 580,
    staff: 48,
    attendance: 76,
    passPercent: 78,
    feeCollection: 68,
    score: 6.8,
    trend: "down",
    mainIssue: "Low attendance and pass rates",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 78 },
      { month: "Dec", value: 78 },
      { month: "Jan", value: 77 },
      { month: "Feb", value: 77 },
      { month: "Mar", value: 76 },
      { month: "Apr", value: 76 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 72 },
      { month: "Dec", value: 71 },
      { month: "Jan", value: 70 },
      { month: "Feb", value: 69 },
      { month: "Mar", value: 68 },
      { month: "Apr", value: 68 },
    ],
    studentsDetail: {
      total: 580,
      active: 558,
      newAdmissions: 64,
      dropouts: 17,
      classStrength: [
        { className: "Class 1-2", strength: 120 },
        { className: "Class 3-5", strength: 170 },
        { className: "Class 6-8", strength: 150 },
        { className: "Class 9-10", strength: 140 },
      ],
    },
    staffDetail: {
      teaching: 30,
      admin: 7,
      accounts: 4,
      support: 7,
      attendanceRate: 86,
      resignationsThisYear: 9,
    },
    financeDetail: {
      feeExpected: 19800000,
      feeCollected: 13464000,
      feePending: 6336000,
      topDueStudents: [
        { name: "Aditi Lokhande", className: "Class 9", due: 37200 },
        { name: "Riyan Yadav", className: "Class 10", due: 34900 },
        { name: "Sana Mistry", className: "Class 8", due: 32600 },
      ],
    },
  },
  {
    id: "mira-road",
    branchName: "DPS Mira Road",
    students: 820,
    staff: 63,
    attendance: 86,
    passPercent: 89,
    feeCollection: 82,
    score: 7.3,
    trend: "up",
    mainIssue: "Parent feedback consistency",
    monthlyAttendanceTrend: [
      { month: "Nov", value: 84 },
      { month: "Dec", value: 85 },
      { month: "Jan", value: 85 },
      { month: "Feb", value: 86 },
      { month: "Mar", value: 86 },
      { month: "Apr", value: 86 },
    ],
    feeCollectionTrend: [
      { month: "Nov", value: 79 },
      { month: "Dec", value: 80 },
      { month: "Jan", value: 81 },
      { month: "Feb", value: 82 },
      { month: "Mar", value: 82 },
      { month: "Apr", value: 82 },
    ],
    studentsDetail: {
      total: 820,
      active: 804,
      newAdmissions: 101,
      dropouts: 10,
      classStrength: [
        { className: "Class 1-2", strength: 180 },
        { className: "Class 3-5", strength: 240 },
        { className: "Class 6-8", strength: 200 },
        { className: "Class 9-10", strength: 200 },
      ],
    },
    staffDetail: {
      teaching: 42,
      admin: 9,
      accounts: 5,
      support: 7,
      attendanceRate: 92,
      resignationsThisYear: 5,
    },
    financeDetail: {
      feeExpected: 28400000,
      feeCollected: 23288000,
      feePending: 5112000,
      topDueStudents: [
        { name: "Dev Verma", className: "Class 10", due: 33800 },
        { name: "Mysha Jain", className: "Class 9", due: 32100 },
        { name: "Advik Dutta", className: "Class 8", due: 29900 },
      ],
    },
  },
];

const branchOptions = ["All Branches", ...branchData.map((branch) => branch.branchName)];
const drawerTabs = ["Overview", "Students", "Staff", "Finance"];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getStatusFromScore = (score) => {
  if (score * 10 > 80) return "Active";
  if (score * 10 < 70) return "Underperforming";
  return "Average";
};

const getStatusBadgeClass = (status) => {
  if (status === "Active") return "bg-emerald-100 text-emerald-700";
  if (status === "Underperforming") return "bg-rose-100 text-rose-700";
  return "bg-amber-100 text-amber-700";
};

const getScoreTextClass = (score) => {
  const percent = score * 10;
  if (percent > 80) return "text-emerald-600";
  if (percent < 60) return "text-rose-600";
  return "text-amber-600";
};

const getAttendanceTextClass = (value) => (value >= 85 ? "text-emerald-600" : "text-rose-600");
const getPassTextClass = (value) => (value >= 85 ? "text-emerald-600" : "text-rose-600");

const getScoreBadgeClass = (score) => {
  const percent = score * 10;
  if (percent >= 80) return "bg-emerald-100 text-emerald-700";
  if (percent >= 70) return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
};

const BranchComparison = () => {
  const [selectedBranchFilter, setSelectedBranchFilter] = useState("All Branches");
  const [selectedDrawerBranch, setSelectedDrawerBranch] = useState(null);
  const [drawerTab, setDrawerTab] = useState("Overview");
  const [compareLeftId, setCompareLeftId] = useState("andheri");
  const [compareRightId, setCompareRightId] = useState("borivali");
  const [comparePair, setComparePair] = useState({ leftId: "andheri", rightId: "borivali" });
  const [sortConfig, setSortConfig] = useState({ key: "score", direction: "desc" });

  // TODO: fetch from /api/superadmin/analytics/branches on page load

  const visibleBranches = useMemo(() => {
    if (selectedBranchFilter === "All Branches") return branchData;
    return branchData.filter((branch) => branch.branchName === selectedBranchFilter);
  }, [selectedBranchFilter]);

  const sortedTableData = useMemo(() => {
    const sorted = [...visibleBranches].sort((a, b) => {
      const key = sortConfig.key;
      const directionFactor = sortConfig.direction === "asc" ? 1 : -1;

      const aVal = a[key];
      const bVal = b[key];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * directionFactor;
      }

      return String(aVal).localeCompare(String(bVal)) * directionFactor;
    });

    return sorted;
  }, [visibleBranches, sortConfig]);

  const lowPerformingBranches = useMemo(
    () => branchData.filter((branch) => branch.score * 10 < 70),
    []
  );

  const leftBranch = branchData.find((branch) => branch.id === comparePair.leftId) || branchData[0];
  const rightBranch = branchData.find((branch) => branch.id === comparePair.rightId) || branchData[1];

  const comparisonChartData = [
    { metric: "Students", left: leftBranch.students, right: rightBranch.students },
    { metric: "Attendance", left: leftBranch.attendance, right: rightBranch.attendance },
    { metric: "Pass %", left: leftBranch.passPercent, right: rightBranch.passPercent },
    { metric: "Fee %", left: leftBranch.feeCollection, right: rightBranch.feeCollection },
    { metric: "Staff", left: leftBranch.staff, right: rightBranch.staff },
  ];

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }

      return {
        key,
        direction: "asc",
      };
    });
  };

  const renderCompareMetric = (label, leftValue, rightValue, suffix = "") => {
    const leftIsHigher = leftValue > rightValue;
    const rightIsHigher = rightValue > leftValue;

    const leftIndicator = leftIsHigher ? "↑" : rightIsHigher ? "↓" : "-";
    const rightIndicator = rightIsHigher ? "↑" : leftIsHigher ? "↓" : "-";

    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 items-start sm:items-center py-2 border-b border-slate-100 last:border-b-0" key={label}>
        <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400">{label}</p>
        <p className={`text-sm font-bold ${leftIndicator === "↑" ? "text-emerald-600" : leftIndicator === "↓" ? "text-rose-600" : "text-slate-700"}`}>
          {leftValue}
          {suffix} {leftIndicator}
        </p>
        <p className={`text-sm font-bold sm:text-right ${rightIndicator === "↑" ? "text-emerald-600" : rightIndicator === "↓" ? "text-rose-600" : "text-slate-700"}`}>
          {rightIndicator} {rightValue}
          {suffix}
        </p>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4">
            <GitBranch className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Branch Analytics</h1>
            <p className="text-slate-400 text-sm font-bold">
              Deep dive into each branch's performance and operations
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 w-full sm:w-auto">
          <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 block mb-1">
            Select Branch
          </label>
          <select
            value={selectedBranchFilter}
            onChange={(event) => setSelectedBranchFilter(event.target.value)}
            className="bg-transparent text-slate-700 font-bold text-sm outline-none w-full"
          >
            {branchOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {visibleBranches.map((branch) => {
          const status = getStatusFromScore(branch.score);

          return (
            <div
              key={branch.id}
              className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-black text-slate-800">{branch.branchName}</h3>
                <span
                  className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getStatusBadgeClass(
                    status
                  )}`}
                >
                  {status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Total Students</p>
                  <p className="text-xl font-black text-blue-600">{branch.students}</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Attendance %</p>
                  <p className={`text-xl font-black ${getAttendanceTextClass(branch.attendance)}`}>{branch.attendance}%</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Fee Collection %</p>
                  <p className="text-xl font-black text-blue-600">{branch.feeCollection}%</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Pass %</p>
                  <p className={`text-xl font-black ${getPassTextClass(branch.passPercent)}`}>{branch.passPercent}%</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Overall Score</p>
                  <p className={`text-2xl sm:text-3xl font-black ${getScoreTextClass(branch.score)}`}>{(branch.score * 10).toFixed(0)}%</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDrawerBranch(branch);
                    setDrawerTab("Overview");
                  }}
                  className="border border-blue-600 text-blue-600 font-bold rounded-2xl py-2.5 px-4 hover:bg-blue-50 transition-all"
                >
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch Comparison</h2>

        <div className="flex flex-col lg:flex-row gap-3 mb-6">
          <select
            value={compareLeftId}
            onChange={(event) => setCompareLeftId(event.target.value)}
            className="w-full lg:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-3 font-bold text-slate-700"
          >
            {branchData.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.branchName}
              </option>
            ))}
          </select>

          <select
            value={compareRightId}
            onChange={(event) => setCompareRightId(event.target.value)}
            className="w-full lg:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-3 font-bold text-slate-700"
          >
            {branchData.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.branchName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setComparePair({ leftId: compareLeftId, rightId: compareRightId })}
            className="w-full sm:w-auto bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
          >
            Compare
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl border border-slate-100 p-4">
            <h3 className="text-lg font-black text-slate-800 mb-3">{leftBranch.branchName}</h3>
            {renderCompareMetric("Students", leftBranch.students, rightBranch.students)}
            {renderCompareMetric("Attendance", leftBranch.attendance, rightBranch.attendance, "%")}
            {renderCompareMetric("Pass %", leftBranch.passPercent, rightBranch.passPercent, "%")}
            {renderCompareMetric("Fee Collection", leftBranch.feeCollection, rightBranch.feeCollection, "%")}
            {renderCompareMetric("Staff", leftBranch.staff, rightBranch.staff)}
          </div>

          <div className="rounded-2xl border border-slate-100 p-4">
            <h3 className="text-lg font-black text-slate-800 mb-3 text-right">{rightBranch.branchName}</h3>
            {renderCompareMetric("Students", leftBranch.students, rightBranch.students)}
            {renderCompareMetric("Attendance", leftBranch.attendance, rightBranch.attendance, "%")}
            {renderCompareMetric("Pass %", leftBranch.passPercent, rightBranch.passPercent, "%")}
            {renderCompareMetric("Fee Collection", leftBranch.feeCollection, rightBranch.feeCollection, "%")}
            {renderCompareMetric("Staff", leftBranch.staff, rightBranch.staff)}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="w-full h-[280px] min-w-[720px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="metric" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Tooltip />
                <Legend verticalAlign="bottom" height={24} />
                <Bar dataKey="left" name={leftBranch.branchName} fill="#2563eb" radius={[8, 8, 0, 0]} />
                <Bar dataKey="right" name={rightBranch.branchName} fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 rounded-[2rem] p-6 border border-rose-200 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-rose-600" />
          <h2 className="text-xl font-black text-rose-700">⚠ Branches Needing Attention</h2>
        </div>

        <div className="space-y-3">
          {lowPerformingBranches.map((branch) => (
            <div
              key={branch.id}
              className="rounded-2xl border border-rose-100 bg-white/90 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <p className="font-black text-slate-800">{branch.branchName}</p>
                <p className="text-sm font-bold text-rose-700">Score: {(branch.score * 10).toFixed(0)}%</p>
                <p className="text-xs text-slate-500 font-bold">Main Issue: {branch.mainIssue}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedDrawerBranch(branch);
                  setDrawerTab("Overview");
                }}
                className="bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                View Branch
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Metrics Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px]">
            <thead>
              <tr className="border-b border-slate-100">
                {[
                  { label: "Branch Name", key: "branchName" },
                  { label: "Students", key: "students" },
                  { label: "Staff", key: "staff" },
                  { label: "Attendance %", key: "attendance" },
                  { label: "Pass %", key: "passPercent" },
                  { label: "Fee Collection %", key: "feeCollection" },
                  { label: "Overall Score", key: "score" },
                  { label: "Trend", key: "trend" },
                ].map((header) => (
                  <th key={header.key} className="text-left pb-4">
                    <button
                      type="button"
                      onClick={() => handleSort(header.key)}
                      className="text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-slate-600 transition-all inline-flex items-center gap-1"
                    >
                      {header.label}
                      {sortConfig.key === header.key ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
                    </button>
                  </th>
                ))}
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedTableData.map((branch) => (
                <tr key={branch.id}>
                  <td className="py-4 font-bold text-slate-800">{branch.branchName}</td>
                  <td className="py-4 font-bold text-slate-700">{branch.students}</td>
                  <td className="py-4 font-bold text-slate-700">{branch.staff}</td>
                  <td className="py-4 font-bold text-slate-700">{branch.attendance}%</td>
                  <td className="py-4 font-bold text-slate-700">{branch.passPercent}%</td>
                  <td className="py-4 font-bold text-slate-700">{branch.feeCollection}%</td>
                  <td className="py-4">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getScoreBadgeClass(
                        branch.score
                      )}`}
                    >
                      {(branch.score * 10).toFixed(0)}%
                    </span>
                  </td>
                  <td className={`py-4 font-black ${branch.trend === "up" ? "text-emerald-600" : "text-rose-600"}`}>
                    {branch.trend === "up" ? "↑" : "↓"}
                  </td>
                  <td className="py-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDrawerBranch(branch);
                        setDrawerTab("Overview");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all"
                    >
                      👁 View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedDrawerBranch && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-slate-900/35"
            onClick={() => setSelectedDrawerBranch(null)}
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-4xl bg-white shadow-2xl p-6 sm:p-8 overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800">{selectedDrawerBranch.branchName}</h3>
                <p className="text-slate-400 text-sm font-bold">Branch Detail Analytics</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDrawerBranch(null)}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="bg-slate-100 rounded-2xl p-1 mb-6 grid grid-cols-2 sm:inline-flex gap-1 w-full sm:w-auto">
              {drawerTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDrawerTab(tab)}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all ${
                    drawerTab === tab ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {drawerTab === "Overview" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Students", value: selectedDrawerBranch.students },
                    { label: "Staff", value: selectedDrawerBranch.staff },
                    { label: "Attendance", value: `${selectedDrawerBranch.attendance}%` },
                    { label: "Pass %", value: `${selectedDrawerBranch.passPercent}%` },
                    { label: "Fee Collection", value: `${selectedDrawerBranch.feeCollection}%` },
                    { label: "Overall Score", value: `${(selectedDrawerBranch.score * 10).toFixed(0)}%` },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-slate-100 p-4">
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">{item.label}</p>
                      <p className="text-2xl font-black text-slate-800">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <h4 className="text-lg font-black text-slate-800 mb-3">Monthly Attendance Trend</h4>
                    <div className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={selectedDrawerBranch.monthlyAttendanceTrend}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip formatter={(value) => `${value}%`} />
                          <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 p-4">
                    <h4 className="text-lg font-black text-slate-800 mb-3">Fee Collection Trend</h4>
                    <div className="h-[220px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={selectedDrawerBranch.feeCollectionTrend}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip formatter={(value) => `${value}%`} />
                          <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {drawerTab === "Students" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Total</p>
                    <p className="text-2xl font-black text-slate-800">{selectedDrawerBranch.studentsDetail.total}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Active</p>
                    <p className="text-2xl font-black text-emerald-600">{selectedDrawerBranch.studentsDetail.active}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">New Admissions</p>
                    <p className="text-2xl font-black text-blue-600">{selectedDrawerBranch.studentsDetail.newAdmissions}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Dropouts</p>
                    <p className="text-2xl font-black text-rose-600">{selectedDrawerBranch.studentsDetail.dropouts}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 p-4">
                  <h4 className="text-lg font-black text-slate-800 mb-4">Class wise strength</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px]">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Class Group</th>
                          <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Strength</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedDrawerBranch.studentsDetail.classStrength.map((item) => (
                          <tr key={item.className}>
                            <td className="py-3 font-bold text-slate-700">{item.className}</td>
                            <td className="py-3 text-right font-bold text-slate-800">{item.strength}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {drawerTab === "Staff" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Teaching</p>
                    <p className="text-2xl font-black text-slate-800">{selectedDrawerBranch.staffDetail.teaching}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Admin</p>
                    <p className="text-2xl font-black text-slate-800">{selectedDrawerBranch.staffDetail.admin}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Accounts</p>
                    <p className="text-2xl font-black text-slate-800">{selectedDrawerBranch.staffDetail.accounts}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Support</p>
                    <p className="text-2xl font-black text-slate-800">{selectedDrawerBranch.staffDetail.support}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Attendance Rate</p>
                    <p className="text-3xl font-black text-emerald-600">{selectedDrawerBranch.staffDetail.attendanceRate}%</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Resignations This Year</p>
                    <p className="text-3xl font-black text-rose-600">{selectedDrawerBranch.staffDetail.resignationsThisYear}</p>
                  </div>
                </div>
              </div>
            )}

            {drawerTab === "Finance" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Fee Expected</p>
                    <p className="text-2xl font-black text-slate-800">{formatCurrency(selectedDrawerBranch.financeDetail.feeExpected)}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Fee Collected</p>
                    <p className="text-2xl font-black text-emerald-600">{formatCurrency(selectedDrawerBranch.financeDetail.feeCollected)}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-2">Fee Pending</p>
                    <p className="text-2xl font-black text-rose-600">{formatCurrency(selectedDrawerBranch.financeDetail.feePending)}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 p-4">
                  <h4 className="text-lg font-black text-slate-800 mb-4">Top 3 due students</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[460px]">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Student Name</th>
                          <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Class</th>
                          <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Due Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedDrawerBranch.financeDetail.topDueStudents.map((student) => (
                          <tr key={student.name}>
                            <td className="py-3 font-bold text-slate-700">{student.name}</td>
                            <td className="py-3 font-bold text-slate-700">{student.className}</td>
                            <td className="py-3 text-right font-black text-rose-600">{formatCurrency(student.due)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedDrawerBranch(null)}
              className="mt-8 w-full bg-blue-600 text-white font-bold rounded-2xl py-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
            >
              Close
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default BranchComparison;

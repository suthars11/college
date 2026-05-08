import React, { useMemo, useState } from "react";
import { LogOut, Download, Eye, CheckCircle2, XCircle, AlertCircle, X } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { toast } from "react-hot-toast";

const initialResignations = [
  {
    id: "res-1",
    staffName: "Mrs. Sharma",
    designation: "Principal",
    branch: "DPS Andheri",
    employeeId: "EMP-AND-001",
    dateOfJoining: "2016-06-10",
    experienceYears: 14,
    appliedOn: "2026-04-01",
    lastWorkingDay: "2026-04-30",
    reason:
      "Relocating with family to another city and unable to continue on-site responsibilities.",
    status: "Pending",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
  {
    id: "res-2",
    staffName: "Mr. Patel",
    designation: "HOD Science",
    branch: "DPS Borivali",
    employeeId: "EMP-BOR-041",
    dateOfJoining: "2018-07-22",
    experienceYears: 12,
    appliedOn: "2026-02-20",
    lastWorkingDay: "2026-03-31",
    reason: "Accepted a senior academic leadership role at a university board.",
    status: "Approved",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
  {
    id: "res-3",
    staffName: "Ms. Verma",
    designation: "Teacher",
    branch: "DPS Virar",
    employeeId: "EMP-VIR-083",
    dateOfJoining: "2020-01-15",
    experienceYears: 7,
    appliedOn: "2026-02-18",
    lastWorkingDay: "2026-03-15",
    reason: "Preparing for higher studies and full-time certification program.",
    status: "Approved",
    noticePeriodStatus: "Notice Waived",
    replacementArranged: true,
  },
  {
    id: "res-4",
    staffName: "Mr. Khan",
    designation: "Accountant",
    branch: "DPS Vasai",
    employeeId: "EMP-VAS-018",
    dateOfJoining: "2019-04-03",
    experienceYears: 9,
    appliedOn: "2026-03-25",
    lastWorkingDay: "2026-04-15",
    reason: "Moving into a corporate finance role with different working hours.",
    status: "Pending",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
  {
    id: "res-5",
    staffName: "Mrs. Joshi",
    designation: "Teacher",
    branch: "DPS Andheri",
    employeeId: "EMP-AND-102",
    dateOfJoining: "2021-06-01",
    experienceYears: 6,
    appliedOn: "2026-03-02",
    lastWorkingDay: "2026-03-31",
    reason: "Family commitments and a request for immediate release.",
    status: "Rejected",
    noticePeriodStatus: "Not Started",
    replacementArranged: true,
  },
  {
    id: "res-6",
    staffName: "Mr. Singh",
    designation: "Admin Dept",
    branch: "DPS Mira Road",
    employeeId: "EMP-MIR-026",
    dateOfJoining: "2017-11-13",
    experienceYears: 10,
    appliedOn: "2026-03-28",
    lastWorkingDay: "2026-04-29",
    reason: "Transitioning to operations management in a non-education sector role.",
    status: "Under Review",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
  {
    id: "res-7",
    staffName: "Ms. Gupta",
    designation: "Teacher",
    branch: "DPS Borivali",
    employeeId: "EMP-BOR-077",
    dateOfJoining: "2022-02-11",
    experienceYears: 5,
    appliedOn: "2026-02-25",
    lastWorkingDay: "2026-03-27",
    reason: "Joining spouse abroad and resigning from current role.",
    status: "Approved",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: true,
  },
  {
    id: "res-8",
    staffName: "Mr. Mehta",
    designation: "HOD Maths",
    branch: "DPS Nalasopara",
    employeeId: "EMP-NAL-031",
    dateOfJoining: "2015-08-18",
    experienceYears: 13,
    appliedOn: "2026-03-30",
    lastWorkingDay: "2026-04-28",
    reason: "Planning to start a private coaching institute with full-time commitment.",
    status: "Pending",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
  {
    id: "res-9",
    staffName: "Mrs. Iyer",
    designation: "Teacher",
    branch: "DPS Mira Road",
    employeeId: "EMP-MIR-091",
    dateOfJoining: "2021-09-06",
    experienceYears: 8,
    appliedOn: "2026-03-10",
    lastWorkingDay: "2026-04-09",
    reason: "Taking a career break for personal priorities and skill upgradation.",
    status: "Approved",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: true,
  },
  {
    id: "res-10",
    staffName: "Mr. Das",
    designation: "Admin Dept",
    branch: "DPS Virar",
    employeeId: "EMP-VIR-011",
    dateOfJoining: "2018-03-29",
    experienceYears: 11,
    appliedOn: "2026-03-16",
    lastWorkingDay: "2026-04-18",
    reason: "Moving to hometown and seeking transfer was not feasible this cycle.",
    status: "Pending",
    noticePeriodStatus: "Not Started",
    replacementArranged: false,
  },
  {
    id: "res-11",
    staffName: "Ms. Naik",
    designation: "Accountant",
    branch: "DPS Vasai",
    employeeId: "EMP-VAS-048",
    dateOfJoining: "2020-10-19",
    experienceYears: 7,
    appliedOn: "2026-03-07",
    lastWorkingDay: "2026-04-05",
    reason: "Switching to hybrid consulting opportunity with flexible engagement.",
    status: "Rejected",
    noticePeriodStatus: "Notice Waived",
    replacementArranged: true,
  },
  {
    id: "res-12",
    staffName: "Mr. Rao",
    designation: "Teacher",
    branch: "DPS Nalasopara",
    employeeId: "EMP-NAL-058",
    dateOfJoining: "2023-01-09",
    experienceYears: 4,
    appliedOn: "2026-03-22",
    lastWorkingDay: "2026-04-20",
    reason: "Pursuing international teaching program and relocating next quarter.",
    status: "Under Review",
    noticePeriodStatus: "Serving Notice",
    replacementArranged: false,
  },
];

const trendData = [
  { month: "Nov", andheri: 1, borivali: 0, virar: 1, vasai: 1, nalasopara: 0, miraRoad: 1 },
  { month: "Dec", andheri: 2, borivali: 1, virar: 0, vasai: 1, nalasopara: 1, miraRoad: 0 },
  { month: "Jan", andheri: 1, borivali: 2, virar: 1, vasai: 0, nalasopara: 1, miraRoad: 1 },
  { month: "Feb", andheri: 1, borivali: 2, virar: 1, vasai: 1, nalasopara: 0, miraRoad: 1 },
  { month: "Mar", andheri: 2, borivali: 1, virar: 2, vasai: 1, nalasopara: 2, miraRoad: 1 },
  { month: "Apr", andheri: 1, borivali: 1, virar: 1, vasai: 1, nalasopara: 1, miraRoad: 2 },
];

const formatDate = (dateValue) => {
  if (!dateValue) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateValue));
};

const truncateText = (text, maxLength = 30) => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

const designationBadgeClass = (designation) => {
  if (designation === "Principal") return "bg-blue-100 text-blue-700";
  if (designation.includes("HOD")) return "bg-purple-100 text-purple-700";
  if (designation === "Teacher") return "bg-emerald-100 text-emerald-700";
  if (designation === "Admin Dept") return "bg-orange-100 text-orange-700";
  if (designation === "Accountant") return "bg-teal-100 text-teal-700";
  return "bg-slate-100 text-slate-700";
};

const statusBadgeClass = (status) => {
  if (status === "Pending") return "bg-amber-100 text-amber-700";
  if (status === "Approved") return "bg-emerald-100 text-emerald-700";
  if (status === "Rejected") return "bg-rose-100 text-rose-700";
  if (status === "Under Review") return "bg-blue-100 text-blue-700";
  return "bg-slate-100 text-slate-700";
};

const noticePeriodBadgeClass = (status) => {
  if (status === "Serving Notice") return "bg-blue-100 text-blue-700";
  if (status === "Notice Waived") return "bg-emerald-100 text-emerald-700";
  return "bg-slate-200 text-slate-700";
};

const replacementBadgeClass = (isArranged) =>
  isArranged ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700";

const statusFilters = ["All", "Pending", "Approved", "Rejected"];

const Resignations = () => {
  const [filterStatus, setFilterStatus] = useState("All");
  const [resignations, setResignations] = useState(initialResignations);
  const [selectedResignation, setSelectedResignation] = useState(null);
  const [approveModalData, setApproveModalData] = useState(null);
  const [rejectModalData, setRejectModalData] = useState(null);
  const [approveLastWorkingDay, setApproveLastWorkingDay] = useState("");
  const [approveNoticePeriod, setApproveNoticePeriod] = useState("Serving Notice");
  const [approveRemarks, setApproveRemarks] = useState("");
  const [rejectReason, setRejectReason] = useState("");

  // TODO: fetch from /api/superadmin/hrm/resignations on page load

  const filteredResignations = useMemo(() => {
    if (filterStatus === "All") return resignations;
    return resignations.filter((item) => item.status === filterStatus);
  }, [filterStatus, resignations]);

  const totalRequests = resignations.length;
  const pendingCount = resignations.filter((item) => item.status === "Pending").length;
  const approvedThisMonthCount = resignations.filter(
    (item) =>
      item.status === "Approved" &&
      new Date(item.appliedOn).getMonth() === 2 &&
      new Date(item.appliedOn).getFullYear() === 2026
  ).length;

  const criticalRolesVacatedCount = resignations.filter(
    (item) =>
      item.status === "Approved" && (item.designation === "Principal" || item.designation.includes("HOD"))
  ).length;

  const criticalVacancies = useMemo(
    () =>
      resignations.filter(
        (item) =>
          item.status === "Approved" &&
          (item.designation === "Principal" || item.designation.includes("HOD"))
      ),
    [resignations]
  );

  const branchSummary = useMemo(() => {
    const map = new Map();

    resignations.forEach((item) => {
      if (!map.has(item.branch)) {
        map.set(item.branch, {
          branch: item.branch,
          total: 0,
          pending: 0,
          approved: 0,
          rejected: 0,
          criticalVacancies: 0,
        });
      }

      const row = map.get(item.branch);
      row.total += 1;
      if (item.status === "Pending") row.pending += 1;
      if (item.status === "Approved") row.approved += 1;
      if (item.status === "Rejected") row.rejected += 1;
      if (
        item.status === "Approved" &&
        (item.designation === "Principal" || item.designation.includes("HOD"))
      ) {
        row.criticalVacancies += 1;
      }
    });

    return Array.from(map.values());
  }, [resignations]);

  const openApproveModal = (item) => {
    setApproveModalData(item);
    setApproveLastWorkingDay(item.lastWorkingDay);
    setApproveNoticePeriod(item.noticePeriodStatus === "Notice Waived" ? "Waived" : "Serving");
    setApproveRemarks("");
  };

  const closeApproveModal = () => {
    setApproveModalData(null);
    setApproveLastWorkingDay("");
    setApproveNoticePeriod("Serving Notice");
    setApproveRemarks("");
  };

  const openRejectModal = (item) => {
    setRejectModalData(item);
    setRejectReason("");
  };

  const closeRejectModal = () => {
    setRejectModalData(null);
    setRejectReason("");
  };

  const applyUpdate = (id, updates) => {
    setResignations((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));

    setSelectedResignation((prev) => (prev && prev.id === id ? { ...prev, ...updates } : prev));
  };

  const handleApprove = () => {
    if (!approveModalData) return;

    // TODO: PATCH /api/superadmin/hrm/resignations/:id/approve on Approve
    const updatedNoticeStatus = approveNoticePeriod === "Waived" ? "Notice Waived" : "Serving Notice";

    applyUpdate(approveModalData.id, {
      status: "Approved",
      lastWorkingDay: approveLastWorkingDay,
      noticePeriodStatus: updatedNoticeStatus,
    });

    toast.success(`${approveModalData.staffName}'s resignation approved`);
    closeApproveModal();
  };

  const handleReject = () => {
    if (!rejectModalData || !rejectReason.trim()) return;

    // TODO: PATCH /api/superadmin/hrm/resignations/:id/reject on Reject
    applyUpdate(rejectModalData.id, {
      status: "Rejected",
      noticePeriodStatus: "Not Started",
    });

    toast.success("Resignation rejected");
    closeRejectModal();
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-rose-50 text-rose-600 rounded-2xl p-4">
            <LogOut className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">Resignations &amp; Exits</h1>
            <p className="text-slate-400 text-sm font-bold">
              Review and approve high-level staff resignations across all branches
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-1 flex flex-wrap gap-1 w-full sm:w-auto">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                filterStatus === status
                  ? "bg-blue-600 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Total Resignation Requests
          </p>
          <h3 className="text-3xl font-black text-slate-800">{totalRequests}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Pending Approval
          </p>
          <h3 className="text-3xl font-black text-amber-600">{pendingCount}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Approved This Month
          </p>
          <h3 className="text-3xl font-black text-emerald-600">{approvedThisMonthCount}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Critical Roles Vacated
          </p>
          <h3 className="text-3xl font-black text-rose-600">{criticalRolesVacatedCount}</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-black text-slate-800">Resignation Requests</h2>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Staff Name
                </th>
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Designation
                </th>
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Branch Name
                </th>
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Applied On
                </th>
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Last Working Day
                </th>
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Reason
                </th>
                <th className="text-center pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Status
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredResignations.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-all">
                  <td className="py-4 font-bold text-slate-800">{item.staffName}</td>
                  <td className="py-4">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${designationBadgeClass(
                        item.designation
                      )}`}
                    >
                      {item.designation}
                    </span>
                  </td>
                  <td className="py-4 font-bold text-slate-700">{item.branch}</td>
                  <td className="py-4 font-bold text-slate-700">{formatDate(item.appliedOn)}</td>
                  <td className="py-4 font-bold text-slate-700">{formatDate(item.lastWorkingDay)}</td>
                  <td className="py-4 font-bold text-slate-600">{truncateText(item.reason, 30)}</td>
                  <td className="py-4 text-center">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${statusBadgeClass(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedResignation(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all"
                      >
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>

                      {item.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => openApproveModal(item)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => openRejectModal(item)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-2 text-sm font-bold text-white hover:bg-rose-700 transition-all"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {criticalVacancies.length > 0 && (
        <div className="bg-rose-50 rounded-[2rem] p-6 border border-rose-200 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-rose-600" />
            <h2 className="text-xl font-black text-rose-700">Critical Role Vacancies</h2>
          </div>

          <div className="space-y-3">
            {criticalVacancies.map((item) => (
              <div
                key={item.id}
                className="bg-white/80 border border-rose-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <p className="font-black text-slate-800">{item.branch}</p>
                  <p className="text-sm font-bold text-rose-700">{item.designation}</p>
                  <p className="text-xs text-slate-500 font-bold">Vacant Since: {formatDate(item.lastWorkingDay)}</p>
                </div>
                <button
                  type="button"
                  className="bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                >
                  Assign Replacement
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Resignation Trends (Last 6 Months)</h2>
        <div className="w-full h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
              />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
              <Tooltip />
              <Legend verticalAlign="bottom" height={24} />
              <Line type="monotone" dataKey="andheri" name="DPS Andheri" stroke="#2563eb" strokeWidth={2.5} />
              <Line type="monotone" dataKey="borivali" name="DPS Borivali" stroke="#8b5cf6" strokeWidth={2.5} />
              <Line type="monotone" dataKey="virar" name="DPS Virar" stroke="#10b981" strokeWidth={2.5} />
              <Line type="monotone" dataKey="vasai" name="DPS Vasai" stroke="#f59e0b" strokeWidth={2.5} />
              <Line
                type="monotone"
                dataKey="nalasopara"
                name="DPS Nalasopara"
                stroke="#ec4899"
                strokeWidth={2.5}
              />
              <Line
                type="monotone"
                dataKey="miraRoad"
                name="DPS Mira Road"
                stroke="#06b6d4"
                strokeWidth={2.5}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Resignation Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Branch
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Total Requests
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Pending
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Approved
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Rejected
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Critical Vacancies
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchSummary.map((row) => (
                <tr key={row.branch}>
                  <td className="py-4 font-bold text-slate-800">{row.branch}</td>
                  <td className="py-4 text-right font-bold text-slate-700">{row.total}</td>
                  <td className="py-4 text-right font-bold text-amber-600">{row.pending}</td>
                  <td className="py-4 text-right font-bold text-emerald-600">{row.approved}</td>
                  <td className="py-4 text-right font-bold text-rose-600">{row.rejected}</td>
                  <td className="py-4 text-right font-bold text-slate-800">{row.criticalVacancies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedResignation && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-slate-900/35" onClick={() => setSelectedResignation(null)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl p-6 sm:p-8 overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-600 text-lg">
                  {selectedResignation.staffName
                    .split(" ")
                    .slice(-1)[0]
                    .charAt(0)
                    .toUpperCase()}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-800">{selectedResignation.staffName}</h3>
                  <span
                    className={`inline-flex mt-2 rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${designationBadgeClass(
                      selectedResignation.designation
                    )}`}
                  >
                    {selectedResignation.designation}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResignation(null)}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Branch Name</p>
                <p className="font-bold text-slate-800">{selectedResignation.branch}</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Employee ID</p>
                <p className="font-bold text-slate-800">{selectedResignation.employeeId}</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                  Date of Joining
                </p>
                <p className="font-bold text-slate-800">{formatDate(selectedResignation.dateOfJoining)}</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                  Years of Experience
                </p>
                <p className="font-bold text-slate-800">{selectedResignation.experienceYears} years</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Applied On</p>
                <p className="font-bold text-slate-800">{formatDate(selectedResignation.appliedOn)}</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                  Last Working Day Requested
                </p>
                <p className="font-bold text-slate-800">{formatDate(selectedResignation.lastWorkingDay)}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 p-4 mb-6">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Full Reason</p>
              <div className="max-h-28 overflow-y-auto pr-1">
                <p className="text-sm font-bold text-slate-700 leading-6">{selectedResignation.reason}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="text-xs text-slate-400 font-black uppercase tracking-widest">Notice Period Status</span>
              <span
                className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${noticePeriodBadgeClass(
                  selectedResignation.noticePeriodStatus
                )}`}
              >
                {selectedResignation.noticePeriodStatus}
              </span>

              <span className="text-xs text-slate-400 font-black uppercase tracking-widest ml-0 sm:ml-2">
                Replacement Arranged
              </span>
              <span
                className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${replacementBadgeClass(
                  selectedResignation.replacementArranged
                )}`}
              >
                {selectedResignation.replacementArranged ? "Yes" : "No"}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => openApproveModal(selectedResignation)}
                disabled={selectedResignation.status !== "Pending"}
                className="flex-1 bg-blue-600 text-white font-bold rounded-2xl py-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => openRejectModal(selectedResignation)}
                disabled={selectedResignation.status !== "Pending"}
                className="flex-1 bg-rose-600 text-white font-bold rounded-2xl py-4 hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                Reject
              </button>
            </div>
          </aside>
        </div>
      )}

      {approveModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onClick={closeApproveModal} />
          <div className="relative w-full max-w-xl bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-800">Approve Resignation</h3>
                <p className="text-slate-400 text-sm font-bold mt-1">Confirm final details before approval</p>
              </div>
              <button
                type="button"
                onClick={closeApproveModal}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2">
                  Staff Name + Branch
                </label>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-800">
                  {approveModalData.staffName} - {approveModalData.branch}
                </div>
              </div>

              <div>
                <label
                  htmlFor="approve-last-day"
                  className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2"
                >
                  Last Working Day
                </label>
                <input
                  id="approve-last-day"
                  type="date"
                  value={approveLastWorkingDay}
                  onChange={(event) => setApproveLastWorkingDay(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2">
                  Notice Period
                </label>
                <div className="bg-slate-100 rounded-2xl p-1 inline-flex gap-1">
                  <button
                    type="button"
                    onClick={() => setApproveNoticePeriod("Serving")}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      approveNoticePeriod === "Serving"
                        ? "bg-blue-600 text-white"
                        : "text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    Serving
                  </button>
                  <button
                    type="button"
                    onClick={() => setApproveNoticePeriod("Waived")}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      approveNoticePeriod === "Waived"
                        ? "bg-blue-600 text-white"
                        : "text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    Waived
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="approve-remarks"
                  className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2"
                >
                  Remarks
                </label>
                <textarea
                  id="approve-remarks"
                  rows={4}
                  value={approveRemarks}
                  onChange={(event) => setApproveRemarks(event.target.value)}
                  placeholder="Add remarks (optional)..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <button
                type="button"
                onClick={handleApprove}
                className="w-full bg-blue-600 text-white font-bold rounded-2xl py-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
              >
                Approve Resignation
              </button>
            </div>
          </div>
        </div>
      )}

      {rejectModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onClick={closeRejectModal} />
          <div className="relative w-full max-w-xl bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-800">Reject Resignation</h3>
                <p className="text-slate-400 text-sm font-bold mt-1">Provide reason for rejection</p>
              </div>
              <button
                type="button"
                onClick={closeRejectModal}
                className="rounded-xl p-2 hover:bg-slate-100 transition-all"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2">
                  Staff Name + Branch
                </label>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-800">
                  {rejectModalData.staffName} - {rejectModalData.branch}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reject-reason"
                  className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-2"
                >
                  Rejection Reason
                </label>
                <textarea
                  id="reject-reason"
                  rows={4}
                  value={rejectReason}
                  onChange={(event) => setRejectReason(event.target.value)}
                  placeholder="Add rejection reason..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
              </div>

              <button
                type="button"
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="w-full bg-rose-600 text-white font-bold rounded-2xl py-4 hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                Reject Resignation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resignations;

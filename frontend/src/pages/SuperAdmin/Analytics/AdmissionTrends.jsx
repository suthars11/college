import React, { useMemo, useState } from "react";
import { UserPlus } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const branches = [
  "DPS Andheri",
  "DPS Borivali",
  "DPS Virar",
  "DPS Vasai",
  "DPS Nalasopara",
  "DPS Mira Road",
];

const admissionTrend = [
  { month: "May", newAdmissions: 56, cancelled: 10, transfer: 7 },
  { month: "Jun", newAdmissions: 60, cancelled: 9, transfer: 6 },
  { month: "Jul", newAdmissions: 58, cancelled: 12, transfer: 7 },
  { month: "Aug", newAdmissions: 64, cancelled: 11, transfer: 8 },
  { month: "Sep", newAdmissions: 61, cancelled: 10, transfer: 7 },
  { month: "Oct", newAdmissions: 59, cancelled: 9, transfer: 6 },
  { month: "Nov", newAdmissions: 62, cancelled: 8, transfer: 6 },
  { month: "Dec", newAdmissions: 55, cancelled: 9, transfer: 5 },
  { month: "Jan", newAdmissions: 57, cancelled: 10, transfer: 6 },
  { month: "Feb", newAdmissions: 66, cancelled: 11, transfer: 8 },
  { month: "Mar", newAdmissions: 78, cancelled: 13, transfer: 9 },
  { month: "Apr", newAdmissions: 48, cancelled: 12, transfer: 8 },
];

const branchAdmissions = [
  { branch: "DPS Andheri", newAdmissions: 146, cancellations: 3, transfers: 2, occupancy: 94 },
  { branch: "DPS Borivali", newAdmissions: 118, cancellations: 2, transfers: 1, occupancy: 89 },
  { branch: "DPS Virar", newAdmissions: 96, cancellations: 2, transfers: 2, occupancy: 84 },
  { branch: "DPS Vasai", newAdmissions: 82, cancellations: 2, transfers: 1, occupancy: 80 },
  { branch: "DPS Nalasopara", newAdmissions: 64, cancellations: 2, transfers: 1, occupancy: 74 },
  { branch: "DPS Mira Road", newAdmissions: 101, cancellations: 1, transfers: 1, occupancy: 86 },
];

const classStrength = {
  "DPS Andheri": [
    { className: "Class 1", sections: 4, seats: 160, filled: 154 },
    { className: "Class 5", sections: 4, seats: 160, filled: 149 },
    { className: "Class 8", sections: 3, seats: 120, filled: 111 },
    { className: "Class 10", sections: 3, seats: 120, filled: 116 },
  ],
  "DPS Borivali": [
    { className: "Class 1", sections: 3, seats: 120, filled: 108 },
    { className: "Class 5", sections: 3, seats: 120, filled: 109 },
    { className: "Class 8", sections: 3, seats: 120, filled: 102 },
    { className: "Class 10", sections: 2, seats: 80, filled: 72 },
  ],
  "DPS Virar": [
    { className: "Class 1", sections: 3, seats: 120, filled: 95 },
    { className: "Class 5", sections: 3, seats: 120, filled: 98 },
    { className: "Class 8", sections: 2, seats: 80, filled: 67 },
    { className: "Class 10", sections: 2, seats: 80, filled: 64 },
  ],
  "DPS Vasai": [
    { className: "Class 1", sections: 2, seats: 80, filled: 68 },
    { className: "Class 5", sections: 2, seats: 80, filled: 62 },
    { className: "Class 8", sections: 2, seats: 80, filled: 59 },
    { className: "Class 10", sections: 2, seats: 80, filled: 56 },
  ],
  "DPS Nalasopara": [
    { className: "Class 1", sections: 2, seats: 80, filled: 55 },
    { className: "Class 5", sections: 2, seats: 80, filled: 52 },
    { className: "Class 8", sections: 2, seats: 80, filled: 50 },
    { className: "Class 10", sections: 2, seats: 80, filled: 48 },
  ],
  "DPS Mira Road": [
    { className: "Class 1", sections: 3, seats: 120, filled: 104 },
    { className: "Class 5", sections: 3, seats: 120, filled: 98 },
    { className: "Class 8", sections: 3, seats: 120, filled: 101 },
    { className: "Class 10", sections: 2, seats: 80, filled: 74 },
  ],
};

const dropoutTable = [
  { branch: "DPS Andheri", totalTc: 18, dropouts: 7, reason: "Relocation" },
  { branch: "DPS Borivali", totalTc: 15, dropouts: 6, reason: "Fee migration" },
  { branch: "DPS Virar", totalTc: 21, dropouts: 13, reason: "Travel distance" },
  { branch: "DPS Vasai", totalTc: 19, dropouts: 14, reason: "Fee delays" },
  { branch: "DPS Nalasopara", totalTc: 23, dropouts: 21, reason: "Attendance + finance" },
  { branch: "DPS Mira Road", totalTc: 16, dropouts: 8, reason: "Inter-school transfer" },
];

const AdmissionTrends = () => {
  const [academicYear, setAcademicYear] = useState("2024-25");
  const [monthFilter, setMonthFilter] = useState("April");
  const [selectedBranch, setSelectedBranch] = useState("DPS Andheri");

  // TODO: fetch from /api/superadmin/analytics/admissions?academicYear=&month= on filter change

  const selectedClassRows = useMemo(() => classStrength[selectedBranch] || [], [selectedBranch]);

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4">
            <UserPlus className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">Admission Analytics</h1>
            <p className="text-slate-400 text-sm font-bold">Track admissions across all branches</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="w-full sm:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-2 font-bold text-slate-700"
          >
            <option>2024-25</option>
            <option>2023-24</option>
          </select>
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="w-full sm:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-2 font-bold text-slate-700"
          >
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((month) => (
              <option key={month}>{month}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Total Admissions This Month</p>
          <h3 className="text-3xl font-black text-blue-600">48</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Total Admissions This Year</p>
          <h3 className="text-3xl font-black text-slate-800">724</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Cancellations This Month</p>
          <h3 className="text-3xl font-black text-rose-600">12</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Transfers This Month</p>
          <h3 className="text-3xl font-black text-amber-600">8</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Admission Trend</h2>
        <div className="overflow-x-auto">
          <div className="h-[300px] w-full min-w-[720px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={admissionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend verticalAlign="bottom" height={24} />
                <Bar dataKey="newAdmissions" name="New" fill="#2563eb" radius={[6, 6, 0, 0]} />
                <Bar dataKey="cancelled" name="Cancelled" fill="#ef4444" radius={[6, 6, 0, 0]} />
                <Bar dataKey="transfer" name="Transfer" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Admission Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Branch</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">New Admissions</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Cancellations</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Transfers</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Net Growth</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Occupancy %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchAdmissions.map((row) => {
                const net = row.newAdmissions - row.cancellations - row.transfers;
                return (
                  <tr key={row.branch}>
                    <td className="py-3 font-bold text-slate-800">{row.branch}</td>
                    <td className="py-3 text-right font-bold text-blue-600">{row.newAdmissions}</td>
                    <td className="py-3 text-right font-bold text-rose-600">{row.cancellations}</td>
                    <td className="py-3 text-right font-bold text-amber-600">{row.transfers}</td>
                    <td className="py-3 text-right font-black text-slate-800">{net}</td>
                    <td className={`py-3 text-right font-black ${row.occupancy >= 85 ? "text-emerald-600" : row.occupancy >= 75 ? "text-amber-600" : "text-rose-600"}`}>
                      {row.occupancy}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h2 className="text-xl font-black text-slate-800">Class wise Admission Strength</h2>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full sm:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-2 font-bold text-slate-700"
          >
            {branches.map((branch) => (
              <option key={branch}>{branch}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Class</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Sections</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Seats</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Filled</th>
                <th className="text-right pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Vacant</th>
                <th className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">Occupancy %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {selectedClassRows.map((row) => {
                const vacant = row.seats - row.filled;
                const occupancy = (row.filled / row.seats) * 100;
                return (
                  <tr key={row.className}>
                    <td className="py-3 font-bold text-slate-800">{row.className}</td>
                    <td className="py-3 text-right font-bold text-slate-700">{row.sections}</td>
                    <td className="py-3 text-right font-bold text-slate-700">{row.seats}</td>
                    <td className="py-3 text-right font-bold text-emerald-600">{row.filled}</td>
                    <td className="py-3 text-right font-bold text-rose-600">{vacant}</td>
                    <td className="py-3 w-[220px]">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden w-full">
                          <div className="h-full bg-blue-600 rounded-full" style={{ width: `${occupancy.toFixed(1)}%` }} />
                        </div>
                        <span className="text-xs font-black text-slate-700 min-w-[44px] text-right">{occupancy.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Admission Enquiry Funnel</h2>
        <div className="space-y-3 max-w-3xl mx-auto mb-5">
          {[
            { label: "Enquiry Received", count: 480, width: 100, color: "bg-blue-600" },
            { label: "Visit Scheduled", count: 320, width: 67, color: "bg-blue-500" },
            { label: "Form Submitted", count: 210, width: 44, color: "bg-blue-400" },
            { label: "Documents Verified", count: 160, width: 33, color: "bg-blue-300" },
            { label: "Admitted", count: 124, width: 26, color: "bg-blue-200" },
          ].map((step) => (
            <div key={step.label}>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-bold text-slate-700">{step.label}</p>
                <p className="text-sm font-black text-slate-800">{step.count}</p>
              </div>
              <div className="flex justify-center">
                <div
                  className={`h-11 rounded-2xl ${step.color} flex items-center justify-center text-white font-black text-sm`}
                  style={{ width: `${step.width}%` }}
                >
                  {step.width}%
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-lg font-black text-blue-600">26% overall conversion rate</p>
      </div>

      <div className="bg-rose-50 rounded-[2rem] border border-rose-200 p-8">
        <h2 className="text-xl font-black text-rose-700 mb-6">Student Dropout &amp; TC Analysis</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-rose-200">
                <th className="text-left pb-3 text-rose-700 text-[10px] font-black uppercase tracking-widest">Branch</th>
                <th className="text-right pb-3 text-rose-700 text-[10px] font-black uppercase tracking-widest">Total TC</th>
                <th className="text-right pb-3 text-rose-700 text-[10px] font-black uppercase tracking-widest">Dropouts</th>
                <th className="text-right pb-3 text-rose-700 text-[10px] font-black uppercase tracking-widest">Dropout %</th>
                <th className="text-left pb-3 text-rose-700 text-[10px] font-black uppercase tracking-widest">Reason (Top)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-200/70">
              {dropoutTable.map((row) => (
                <tr key={row.branch}>
                  <td className="py-3 font-bold text-slate-800">{row.branch}</td>
                  <td className="py-3 text-right font-bold text-slate-700">{row.totalTc}</td>
                  <td className="py-3 text-right font-bold text-rose-600">{row.dropouts}</td>
                  <td className="py-3 text-right font-black text-rose-700">{((row.dropouts / row.totalTc) * 100).toFixed(1)}%</td>
                  <td className="py-3 font-bold text-slate-700">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdmissionTrends;
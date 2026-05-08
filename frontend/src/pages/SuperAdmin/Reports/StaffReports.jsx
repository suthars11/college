import React from "react";
import { Users } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const branchStaff = [
  { branch: "DPS Andheri", total: 86, teachers: 58, admin: 14, present: 94, resignations: 1, vacancies: 4, performance: 8.4 },
  { branch: "DPS Borivali", total: 72, teachers: 48, admin: 11, present: 92, resignations: 1, vacancies: 3, performance: 8.0 },
  { branch: "DPS Virar", total: 58, teachers: 39, admin: 8, present: 89, resignations: 0, vacancies: 5, performance: 7.5 },
  { branch: "DPS Vasai", total: 52, teachers: 34, admin: 7, present: 88, resignations: 1, vacancies: 4, performance: 7.1 },
  { branch: "DPS Nalasopara", total: 48, teachers: 30, admin: 7, present: 84, resignations: 1, vacancies: 6, performance: 6.8 },
  { branch: "DPS Mira Road", total: 63, teachers: 42, admin: 9, present: 90, resignations: 0, vacancies: 3, performance: 7.7 },
];

const departments = [
  { department: "Teaching", total: 251, present: 229, onLeave: 12, absent: 10 },
  { department: "Admin", total: 56, present: 50, onLeave: 3, absent: 3 },
  { department: "Accounts", total: 31, present: 28, onLeave: 2, absent: 1 },
  { department: "Support", total: 41, present: 38, onLeave: 1, absent: 2 },
];

const movementRows = [
  { name: "Rohan Nair", from: "DPS Borivali", to: "DPS Andheri", type: "Transfer", date: "2026-04-02", status: "Completed" },
  { name: "Meera Joshi", from: "DPS Nalasopara", to: "-", type: "Resignation", date: "2026-04-01", status: "Approved" },
  { name: "Amit Kale", from: "-", to: "DPS Mira Road", type: "Joining", date: "2026-03-28", status: "Onboarded" },
  { name: "Sonal Shah", from: "DPS Vasai", to: "DPS Virar", type: "Transfer", date: "2026-03-22", status: "In Progress" },
  { name: "Farah Khan", from: "DPS Andheri", to: "-", type: "Resignation", date: "2026-03-20", status: "Under Review" },
];

const formatDate = (dateValue) =>
  new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(dateValue));

const StaffReports = () => {
  // TODO: fetch from /api/superadmin/reports/staff on page load

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4"><Users className="w-8 h-8" /></div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Staff Reports</h1>
            <p className="text-slate-400 text-sm font-bold">Staff overview across all branches</p>
          </div>
        </div>
        <button className="w-full sm:w-auto bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">Export CSV</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Total Staff</p><h3 className="text-3xl font-black text-slate-800">379</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Present Today %</p><h3 className="text-3xl font-black text-emerald-600">91%</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Resignations This Month</p><h3 className="text-3xl font-black text-rose-600">4</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">New Joinings This Month</p><h3 className="text-3xl font-black text-blue-600">6</h3></div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Staff Table</h2>
        <table className="w-full min-w-[1080px]">
          <thead><tr className="border-b border-slate-100">{["Branch", "Total Staff", "Teachers", "Admin", "Present Today %", "Resignations", "Vacancies", "Avg Performance Score"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {branchStaff.map((row) => (
              <tr key={row.branch}>
                <td className="py-3 font-bold text-slate-800">{row.branch}</td>
                <td className="py-3 font-bold text-slate-700">{row.total}</td>
                <td className="py-3 font-bold text-blue-600">{row.teachers}</td>
                <td className="py-3 font-bold text-slate-700">{row.admin}</td>
                <td className="py-3 font-black text-emerald-600">{row.present}%</td>
                <td className="py-3 font-bold text-rose-600">{row.resignations}</td>
                <td className="py-3 font-bold text-amber-600">{row.vacancies}</td>
                <td className="py-3 font-black text-blue-600">{row.performance}/10</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><h3 className="text-lg font-black text-slate-800 mb-4">Staff Count by Branch</h3><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={branchStaff.map((b) => ({ branch: b.branch.replace("DPS ", ""), total: b.total }))}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="total" fill="#2563eb" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><h3 className="text-lg font-black text-slate-800 mb-4">Attendance % by Branch</h3><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={branchStaff.map((b) => ({ branch: b.branch.replace("DPS ", ""), present: b.present }))}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} domain={[75, 100]} /><Tooltip formatter={(v) => `${v}%`} /><Bar dataKey="present" fill="#10b981" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Department wise Table (All Branches)</h2>
        <table className="w-full min-w-[920px]">
          <thead><tr className="border-b border-slate-100">{["Department", "Total", "Present", "On Leave", "Absent", "Attendance %"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {departments.map((row) => {
              const attendance = (row.present / row.total) * 100;
              return (
                <tr key={row.department}>
                  <td className="py-3 font-bold text-slate-800">{row.department}</td>
                  <td className="py-3 font-bold text-slate-700">{row.total}</td>
                  <td className="py-3 font-bold text-emerald-600">{row.present}</td>
                  <td className="py-3 font-bold text-amber-600">{row.onLeave}</td>
                  <td className="py-3 font-bold text-rose-600">{row.absent}</td>
                  <td className="py-3 font-black text-blue-600">{attendance.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Staff Transfers &amp; Exits</h2>
        <table className="w-full min-w-[980px]">
          <thead><tr className="border-b border-slate-100">{["Staff Name", "From Branch", "To Branch", "Type", "Date", "Status"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {movementRows.map((row) => (
              <tr key={`${row.name}-${row.date}`}>
                <td className="py-3 font-bold text-slate-800">{row.name}</td>
                <td className="py-3 font-bold text-slate-700">{row.from}</td>
                <td className="py-3 font-bold text-slate-700">{row.to}</td>
                <td className="py-3"><span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${row.type === "Transfer" ? "bg-blue-100 text-blue-700" : row.type === "Resignation" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>{row.type}</span></td>
                <td className="py-3 font-bold text-slate-700">{formatDate(row.date)}</td>
                <td className="py-3"><span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${row.status === "Completed" || row.status === "Onboarded" || row.status === "Approved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{row.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffReports;

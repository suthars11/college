import React, { useState } from "react";
import {
  Download,
  BookOpen,
  IndianRupee,
  Users,
  Banknote,
  UserPlus,
  GitBranch,
  LogOut,
  Sparkles,
} from "lucide-react";
import { toast } from "react-hot-toast";

const reportCards = [
  { id: "academic", name: "Academic Performance Report", description: "Exam and branch wise outcomes", icon: BookOpen, color: "blue" },
  { id: "financial", name: "Financial Collection Report", description: "Fees, dues and branch collections", icon: IndianRupee, color: "emerald" },
  { id: "staff", name: "Staff Attendance Report", description: "Staff presence and movement insights", icon: Users, color: "purple" },
  { id: "payroll", name: "Payroll Summary Report", description: "Payroll disbursal and branch status", icon: Banknote, color: "amber" },
  { id: "admission", name: "Admission Analytics Report", description: "Enquiries, conversions and occupancy", icon: UserPlus, color: "teal" },
  { id: "branch", name: "Branch wise Overview Report", description: "Consolidated branch operations health", icon: GitBranch, color: "blue" },
  { id: "resignation", name: "Resignation & Exit Report", description: "Resignation workflow and critical roles", icon: LogOut, color: "rose" },
  { id: "ai", name: "AI Insights Report", description: "Predictions, risks and recommendations", icon: Sparkles, color: "indigo" },
];

const recentExports = [
  { name: "Academic Performance Report", format: "PDF", branch: "All Branches", range: "Apr 01 - Apr 30", on: "Apr 04, 2026 11:20 AM", by: "Super Admin" },
  { name: "Financial Collection Report", format: "Excel", branch: "DPS Andheri", range: "Apr 01 - Apr 30", on: "Apr 03, 2026 05:44 PM", by: "Super Admin" },
  { name: "Staff Attendance Report", format: "PDF", branch: "DPS Borivali", range: "Mar 01 - Mar 31", on: "Apr 03, 2026 03:16 PM", by: "Super Admin" },
  { name: "Admission Analytics Report", format: "Excel", branch: "All Branches", range: "Apr 01 - Apr 30", on: "Apr 02, 2026 09:12 AM", by: "Super Admin" },
  { name: "AI Insights Report", format: "PDF", branch: "All Branches", range: "Apr 01 - Apr 30", on: "Apr 01, 2026 07:58 PM", by: "Super Admin" },
];

const branches = ["All Branches", "DPS Andheri", "DPS Borivali", "DPS Virar", "DPS Vasai", "DPS Nalasopara", "DPS Mira Road"];

const colorMap = {
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  purple: "bg-purple-50 text-purple-600",
  amber: "bg-amber-50 text-amber-600",
  teal: "bg-teal-50 text-teal-600",
  rose: "bg-rose-50 text-rose-600",
  indigo: "bg-indigo-50 text-indigo-600",
};

const ReportsExport = () => {
  const [loadingMap, setLoadingMap] = useState({});
  const [bulkLoading, setBulkLoading] = useState(false);
  const [selectedReports, setSelectedReports] = useState(reportCards.map((r) => r.id));
  const [bulkFormat, setBulkFormat] = useState("PDF");
  const [dateFrom, setDateFrom] = useState("2026-04-01");
  const [dateTo, setDateTo] = useState("2026-04-30");
  const [cardFilters, setCardFilters] = useState(
    Object.fromEntries(reportCards.map((report) => [report.id, { branch: "All Branches", month: "April", year: "2026" }]))
  );

  // TODO: fetch from /api/superadmin/reports/export-center on page load
  // TODO: POST to /api/superadmin/reports/export for single and bulk export actions

  const handleSingleExport = (report, format) => {
    const key = `${report.id}-${format}`;
    setLoadingMap((prev) => ({ ...prev, [key]: true }));

    setTimeout(() => {
      setLoadingMap((prev) => ({ ...prev, [key]: false }));
      toast.success(`${report.name} exported successfully! Check your downloads folder.`);
    }, 2000);
  };

  const toggleReportSelection = (reportId) => {
    setSelectedReports((prev) =>
      prev.includes(reportId) ? prev.filter((id) => id !== reportId) : [...prev, reportId]
    );
  };

  const handleBulkExport = () => {
    if (selectedReports.length === 0) {
      toast.error("Select at least one report for bulk export.");
      return;
    }

    setBulkLoading(true);
    setTimeout(() => {
      setBulkLoading(false);
      toast.success(`${selectedReports.length} reports exported`);
    }, 2000);
  };

  const updateCardFilter = (reportId, key, value) => {
    setCardFilters((prev) => ({
      ...prev,
      [reportId]: {
        ...prev[reportId],
        [key]: value,
      },
    }));
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
        <div className="bg-blue-50 text-blue-600 rounded-2xl p-4"><Download className="w-8 h-8" /></div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Export Reports</h1>
          <p className="text-slate-400 text-sm font-bold">Download reports in PDF or Excel</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        {reportCards.map((report) => {
          const Icon = report.icon;
          const filters = cardFilters[report.id];
          const pdfLoading = loadingMap[`${report.id}-PDF`];
          const excelLoading = loadingMap[`${report.id}-Excel`];

          return (
            <div key={report.id} className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorMap[report.color]}`}><Icon className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">{report.name}</h3>
                  <p className="text-sm text-slate-400 font-bold">{report.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                <select value={filters.branch} onChange={(e) => updateCardFilter(report.id, "branch", e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-sm text-slate-700">{branches.map((b) => <option key={b}>{b}</option>)}</select>
                <select value={filters.month} onChange={(e) => updateCardFilter(report.id, "month", e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-sm text-slate-700">{["January", "February", "March", "April", "May", "June"].map((m) => <option key={m}>{m}</option>)}</select>
                <select value={filters.year} onChange={(e) => updateCardFilter(report.id, "year", e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-sm text-slate-700"><option>2026</option><option>2025</option></select>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => handleSingleExport(report, "PDF")}
                  disabled={Boolean(pdfLoading)}
                  className="flex-1 bg-blue-600 text-white font-bold rounded-2xl py-3 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:bg-slate-300 disabled:shadow-none"
                >
                  {pdfLoading ? "Exporting..." : "📄 Export PDF"}
                </button>
                <button
                  type="button"
                  onClick={() => handleSingleExport(report, "Excel")}
                  disabled={Boolean(excelLoading)}
                  className="flex-1 bg-emerald-600 text-white font-bold rounded-2xl py-3 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all disabled:bg-slate-300 disabled:shadow-none"
                >
                  {excelLoading ? "Exporting..." : "📊 Export Excel"}
                </button>
              </div>

              <p className="text-xs text-slate-400 font-bold">Last exported: March 15, 2026</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Bulk Export</h2>

        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-3">Select reports</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {reportCards.map((report) => (
              <label key={report.id} className="flex items-center gap-2 rounded-xl border border-slate-100 px-3 py-2">
                <input
                  type="checkbox"
                  checked={selectedReports.includes(report.id)}
                  onChange={() => toggleReportSelection(report.id)}
                />
                <span className="text-sm font-bold text-slate-700">{report.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <select value={bulkFormat} onChange={(e) => setBulkFormat(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700">
            <option>PDF</option>
            <option>Excel</option>
            <option>Both</option>
          </select>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700" />
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700" />
          <button
            type="button"
            onClick={handleBulkExport}
            disabled={bulkLoading}
            className="bg-blue-600 text-white font-bold rounded-2xl py-3 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:bg-slate-300 disabled:shadow-none"
          >
            {bulkLoading ? "Exporting..." : "Export Selected"}
          </button>
        </div>

        <p className="text-sm text-slate-500 font-bold">Selected format: {bulkFormat} | Date range: {dateFrom} to {dateTo}</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Recent Exports</h2>
        <table className="w-full min-w-[1080px]">
          <thead><tr className="border-b border-slate-100">{["Report Name", "Format", "Branch", "Date Range", "Exported On", "Exported By", "Download"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {recentExports.map((row) => (
              <tr key={`${row.name}-${row.on}`}>
                <td className="py-3 font-bold text-slate-800">{row.name}</td>
                <td className="py-3"><span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${row.format === "PDF" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"}`}>{row.format}</span></td>
                <td className="py-3 font-bold text-slate-700">{row.branch}</td>
                <td className="py-3 font-bold text-slate-700">{row.range}</td>
                <td className="py-3 font-bold text-slate-700">{row.on}</td>
                <td className="py-3 font-bold text-slate-700">{row.by}</td>
                <td className="py-3"><button onClick={() => toast.success("Download started") } className="border border-blue-600 text-blue-600 font-bold rounded-xl py-2 px-3 hover:bg-blue-50 transition-all">Download</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsExport;

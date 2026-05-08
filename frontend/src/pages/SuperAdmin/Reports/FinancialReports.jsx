import React, { useMemo, useState } from "react";
import { IndianRupee, AlertCircle } from "lucide-react";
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

const branchCollection = [
  { branch: "DPS Andheri", expected: 42000000, collected: 36960000, pending: 5040000, trend: "up" },
  { branch: "DPS Borivali", expected: 32500000, collected: 27625000, pending: 4875000, trend: "up" },
  { branch: "DPS Virar", expected: 26200000, collected: 20698000, pending: 5502000, trend: "up" },
  { branch: "DPS Vasai", expected: 22500000, collected: 16875000, pending: 5625000, trend: "down" },
  { branch: "DPS Nalasopara", expected: 19800000, collected: 13464000, pending: 6336000, trend: "down" },
  { branch: "DPS Mira Road", expected: 28400000, collected: 23288000, pending: 5112000, trend: "up" },
];

const categoryBreakdown = [
  { category: "Tuition", expected: 148000000, collected: 123000000 },
  { category: "Transport", expected: 24000000, collected: 19100000 },
  { category: "Lab & Activity", expected: 18000000, collected: 14700000 },
  { category: "Exam Fee", expected: 16000000, collected: 13400000 },
  { category: "Miscellaneous", expected: 34000000, collected: 27800000 },
];

const revenueTrend = [
  { month: "Nov", andheri: 58, borivali: 48, virar: 39, vasai: 34, nalasopara: 29, miraRoad: 43 },
  { month: "Dec", andheri: 60, borivali: 49, virar: 40, vasai: 35, nalasopara: 30, miraRoad: 44 },
  { month: "Jan", andheri: 61, borivali: 50, virar: 41, vasai: 36, nalasopara: 31, miraRoad: 45 },
  { month: "Feb", andheri: 62, borivali: 51, virar: 42, vasai: 36, nalasopara: 31, miraRoad: 46 },
  { month: "Mar", andheri: 63, borivali: 52, virar: 43, vasai: 37, nalasopara: 32, miraRoad: 47 },
  { month: "Apr", andheri: 64, borivali: 53, virar: 44, vasai: 38, nalasopara: 33, miraRoad: 48 },
].map((row) => ({
  ...row,
  andheri: row.andheri * 100000,
  borivali: row.borivali * 100000,
  virar: row.virar * 100000,
  vasai: row.vasai * 100000,
  nalasopara: row.nalasopara * 100000,
  miraRoad: row.miraRoad * 100000,
}));

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const FinancialReports = () => {
  const [month, setMonth] = useState("April");
  const [year, setYear] = useState("2026");

  // TODO: fetch from /api/superadmin/reports/financial?month=&year= on filter change

  const totals = useMemo(() => {
    const expected = branchCollection.reduce((sum, row) => sum + row.expected, 0);
    const collected = branchCollection.reduce((sum, row) => sum + row.collected, 0);
    const pending = branchCollection.reduce((sum, row) => sum + row.pending, 0);
    return { expected, collected, pending, collectionPct: (collected / expected) * 100 };
  }, []);

  const bestCollectingBranch = useMemo(() => {
    return [...branchCollection].sort((a, b) => b.collected / b.expected - a.collected / a.expected)[0];
  }, []);

  const branchChart = branchCollection.map((row) => ({
    branch: row.branch.replace("DPS ", ""),
    revenue: row.collected,
    collectionPct: Number(((row.collected / row.expected) * 100).toFixed(1)),
  }));

  const pendingAlertRows = branchCollection.filter((row) => (row.collected / row.expected) * 100 < 75);

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4"><IndianRupee className="w-8 h-8" /></div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Financial Reports</h1>
            <p className="text-slate-400 text-sm font-bold">Revenue and collection across branches</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="w-full sm:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-2 font-bold text-slate-700">{["January", "February", "March", "April", "May", "June"].map((m) => <option key={m}>{m}</option>)}</select>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full sm:w-auto bg-white border border-slate-200 rounded-2xl px-4 py-2 font-bold text-slate-700"><option>2026</option><option>2025</option></select>
          <button className="w-full sm:w-auto bg-blue-600 text-white font-bold rounded-2xl py-2 px-4 hover:bg-blue-700 transition-all">Export</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Total Revenue All Branches</p><h3 className="text-3xl font-black text-blue-600">{formatINR(totals.collected)}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Total Pending Dues</p><h3 className="text-3xl font-black text-rose-600">{formatINR(totals.pending)}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Best Collecting Branch</p><h3 className="text-2xl font-black text-emerald-600">{bestCollectingBranch.branch}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Overall Collection %</p><h3 className="text-3xl font-black text-slate-800 mb-2">{totals.collectionPct.toFixed(1)}%</h3><div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-blue-600 rounded-full" style={{ width: `${totals.collectionPct}%` }} /></div></div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Collection Table</h2>
        <table className="w-full min-w-[1080px]">
          <thead><tr className="border-b border-slate-100">{["Branch", "Expected", "Collected", "Pending", "Collection %", "Status", "Trend"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {branchCollection.map((row) => {
              const pct = (row.collected / row.expected) * 100;
              const status = pct >= 85 ? "Healthy" : pct >= 75 ? "Watch" : "Critical";
              return (
                <tr key={row.branch}>
                  <td className="py-3 font-bold text-slate-800">{row.branch}</td>
                  <td className="py-3 font-bold text-slate-700">{formatINR(row.expected)}</td>
                  <td className="py-3 font-bold text-emerald-600">{formatINR(row.collected)}</td>
                  <td className="py-3 font-bold text-rose-600">{formatINR(row.pending)}</td>
                  <td className="py-3 font-black text-blue-600">{pct.toFixed(1)}%</td>
                  <td className="py-3"><span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${status === "Healthy" ? "bg-emerald-100 text-emerald-700" : status === "Watch" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>{status}</span></td>
                  <td className={`py-3 font-black ${row.trend === "up" ? "text-emerald-600" : "text-rose-600"}`}>{row.trend === "up" ? "↑" : "↓"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><h3 className="text-lg font-black text-slate-800 mb-4">Revenue by Branch</h3><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={branchChart}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} tickFormatter={(v) => new Intl.NumberFormat("en-IN", { notation: "compact", compactDisplay: "short" }).format(v)} /><Tooltip formatter={(v) => formatINR(Number(v))} /><Bar dataKey="revenue" fill="#2563eb" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"><h3 className="text-lg font-black text-slate-800 mb-4">Collection % Comparison</h3><div className="h-[260px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={branchChart}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} domain={[0, 100]} /><Tooltip formatter={(v) => `${v}%`} /><Bar dataKey="collectionPct" fill="#10b981" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Fee Category Breakdown Table</h2>
        <table className="w-full min-w-[860px]">
          <thead><tr className="border-b border-slate-100">{["Category", "Total Expected", "Total Collected", "Pending", "Collection %"].map((h) => <th key={h} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {categoryBreakdown.map((row) => {
              const pending = row.expected - row.collected;
              const pct = (row.collected / row.expected) * 100;
              return (
                <tr key={row.category}>
                  <td className="py-3 font-bold text-slate-800">{row.category}</td>
                  <td className="py-3 font-bold text-slate-700">{formatINR(row.expected)}</td>
                  <td className="py-3 font-bold text-emerald-600">{formatINR(row.collected)}</td>
                  <td className="py-3 font-bold text-rose-600">{formatINR(pending)}</td>
                  <td className="py-3 font-black text-blue-600">{pct.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="bg-rose-50 rounded-[2rem] border border-rose-200 p-6 mb-8">
        <div className="flex items-center gap-3 mb-4"><AlertCircle className="w-6 h-6 text-rose-600" /><h2 className="text-xl font-black text-rose-700">Pending Dues Alert</h2></div>
        <div className="space-y-3">
          {pendingAlertRows.map((row) => {
            const pct = (row.collected / row.expected) * 100;
            return (
              <div key={row.branch} className="bg-white/90 rounded-2xl border border-rose-100 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="font-black text-slate-800">{row.branch}</p>
                  <p className="text-sm text-rose-700 font-bold">Collection at {pct.toFixed(1)}% - below threshold</p>
                </div>
                <p className="font-black text-rose-700 sm:text-right">Pending: {formatINR(row.pending)}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Revenue Trend (Last 6 Months)</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => new Intl.NumberFormat("en-IN", { notation: "compact", compactDisplay: "short" }).format(v)} />
              <Tooltip formatter={(v) => formatINR(Number(v))} />
              <Legend verticalAlign="bottom" height={24} />
              <Line type="monotone" dataKey="andheri" name="DPS Andheri" stroke="#2563eb" strokeWidth={2.5} />
              <Line type="monotone" dataKey="borivali" name="DPS Borivali" stroke="#8b5cf6" strokeWidth={2.5} />
              <Line type="monotone" dataKey="virar" name="DPS Virar" stroke="#10b981" strokeWidth={2.5} />
              <Line type="monotone" dataKey="vasai" name="DPS Vasai" stroke="#f59e0b" strokeWidth={2.5} />
              <Line type="monotone" dataKey="nalasopara" name="DPS Nalasopara" stroke="#ef4444" strokeWidth={2.5} />
              <Line type="monotone" dataKey="miraRoad" name="DPS Mira Road" stroke="#06b6d4" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinancialReports;

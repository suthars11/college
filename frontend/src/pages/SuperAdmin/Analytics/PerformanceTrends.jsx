import React, { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

const branches = [
  "DPS Andheri",
  "DPS Borivali",
  "DPS Virar",
  "DPS Vasai",
  "DPS Nalasopara",
  "DPS Mira Road",
];

const month12 = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
const month6 = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];

const enrollmentTrend = month12.map((month, index) => ({
  month,
  andheri: 1090 + index * 14,
  borivali: 900 + index * 8,
  virar: 700 + index * 5,
  vasai: 600 + index * 4,
  nalasopara: 560 + index * 2,
  miraRoad: 740 + index * 7,
}));

const attendanceTrend = [
  { month: "Nov", attendance: 84 },
  { month: "Dec", attendance: 85 },
  { month: "Jan", attendance: 86 },
  { month: "Feb", attendance: 85.5 },
  { month: "Mar", attendance: 86.8 },
  { month: "Apr", attendance: 87.2 },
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

const passTrend = [
  { exam: "UT1", andheri: 90, borivali: 88, virar: 84, vasai: 82, nalasopara: 78, miraRoad: 86 },
  { exam: "UT2", andheri: 91, borivali: 89, virar: 85, vasai: 83, nalasopara: 79, miraRoad: 87 },
  { exam: "Half Yearly", andheri: 92, borivali: 90, virar: 86, vasai: 84, nalasopara: 80, miraRoad: 88 },
  { exam: "UT3", andheri: 93, borivali: 91, virar: 87, vasai: 83, nalasopara: 79, miraRoad: 89 },
  { exam: "Annual", andheri: 94, borivali: 91, virar: 87, vasai: 83, nalasopara: 78, miraRoad: 89 },
];

const dropoutByMonth = [
  { month: "Nov", andheri: 1, borivali: 1, virar: 2, vasai: 2, nalasopara: 3, miraRoad: 1 },
  { month: "Dec", andheri: 1, borivali: 1, virar: 2, vasai: 2, nalasopara: 3, miraRoad: 1 },
  { month: "Jan", andheri: 2, borivali: 1, virar: 2, vasai: 2, nalasopara: 4, miraRoad: 1 },
  { month: "Feb", andheri: 1, borivali: 1, virar: 2, vasai: 3, nalasopara: 3, miraRoad: 1 },
  { month: "Mar", andheri: 1, borivali: 1, virar: 3, vasai: 2, nalasopara: 4, miraRoad: 1 },
  { month: "Apr", andheri: 1, borivali: 1, virar: 2, vasai: 3, nalasopara: 4, miraRoad: 1 },
];

const dropoutTable = [
  { branch: "DPS Andheri", totalTc: 18, dropouts: 7, reason: "Relocation" },
  { branch: "DPS Borivali", totalTc: 15, dropouts: 6, reason: "Fee migration" },
  { branch: "DPS Virar", totalTc: 21, dropouts: 13, reason: "Travel distance" },
  { branch: "DPS Vasai", totalTc: 19, dropouts: 14, reason: "Fee delays" },
  { branch: "DPS Nalasopara", totalTc: 23, dropouts: 21, reason: "Attendance + finance" },
  { branch: "DPS Mira Road", totalTc: 16, dropouts: 8, reason: "Inter-school transfer" },
];

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const PerformanceTrends = () => {
  const [academicYear, setAcademicYear] = useState("2024-25");

  // TODO: fetch from /api/superadmin/analytics/trends?academicYear= on page load and year change

  const revenueGrowth = useMemo(() => (academicYear === "2024-25" ? 11.8 : 9.2), [academicYear]);
  const studentGrowth = useMemo(() => (academicYear === "2024-25" ? 8.6 : 7.1), [academicYear]);

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">Trend Analysis</h1>
            <p className="text-slate-400 text-sm font-bold">Historical trends across all branches</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 w-full sm:w-auto">
          <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 block mb-1">
            Academic Year
          </label>
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="bg-transparent text-slate-700 font-bold text-sm outline-none"
          >
            <option value="2024-25">2024-25</option>
            <option value="2023-24">2023-24</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Student Growth % YoY</p>
          <h3 className="text-3xl font-black text-blue-600">+{studentGrowth}%</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Revenue Growth % YoY</p>
          <h3 className="text-3xl font-black text-blue-600">+{revenueGrowth}%</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Attendance Trend</p>
          <h3 className="text-3xl font-black text-emerald-600">↑ 2.1%</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Pass % Trend</p>
          <h3 className="text-3xl font-black text-emerald-600">↑ 1.4%</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Enrollment Trend (Branch wise)</h2>
        <div className="overflow-x-auto">
          <div className="h-[300px] w-full min-w-[900px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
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

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">School wide Attendance Trend</h2>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={attendanceTrend}>
              <defs>
                <linearGradient id="attendanceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} domain={[80, 90]} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Area type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={3} fill="url(#attendanceFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Revenue Trend (Branch wise)</h2>
        <div className="overflow-x-auto">
          <div className="h-[300px] w-full min-w-[900px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) =>
                    new Intl.NumberFormat("en-IN", {
                      notation: "compact",
                      compactDisplay: "short",
                      maximumFractionDigits: 1,
                    }).format(value)
                  }
                />
                <Tooltip formatter={(value) => formatINR(Number(value))} />
                <Legend verticalAlign="bottom" height={24} />
                <Bar dataKey="andheri" name="DPS Andheri" stackId="a" fill="#2563eb" />
                <Bar dataKey="borivali" name="DPS Borivali" stackId="a" fill="#8b5cf6" />
                <Bar dataKey="virar" name="DPS Virar" stackId="a" fill="#10b981" />
                <Bar dataKey="vasai" name="DPS Vasai" stackId="a" fill="#f59e0b" />
                <Bar dataKey="nalasopara" name="DPS Nalasopara" stackId="a" fill="#ef4444" />
                <Bar dataKey="miraRoad" name="DPS Mira Road" stackId="a" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Pass % Trend (Exam wise)</h2>
        <div className="overflow-x-auto">
          <div className="h-[300px] w-full min-w-[900px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={passTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="exam" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[70, 100]} />
                <Tooltip formatter={(value) => `${value}%`} />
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

      <div className="bg-rose-50 rounded-[2rem] border border-rose-200 p-8">
        <h2 className="text-xl font-black text-rose-700 mb-6">Student Dropout &amp; TC Analysis</h2>
        <div className="overflow-x-auto">
          <div className="h-[260px] w-full mb-6 min-w-[900px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dropoutByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fecdd3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend verticalAlign="bottom" height={24} />
                <Bar dataKey="andheri" name="DPS Andheri" fill="#2563eb" />
                <Bar dataKey="borivali" name="DPS Borivali" fill="#8b5cf6" />
                <Bar dataKey="virar" name="DPS Virar" fill="#10b981" />
                <Bar dataKey="vasai" name="DPS Vasai" fill="#f59e0b" />
                <Bar dataKey="nalasopara" name="DPS Nalasopara" fill="#ef4444" />
                <Bar dataKey="miraRoad" name="DPS Mira Road" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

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

export default PerformanceTrends;

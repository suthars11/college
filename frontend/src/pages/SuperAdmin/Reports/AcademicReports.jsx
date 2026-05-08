import React, { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const branches = ["All Branches", "DPS Andheri", "DPS Borivali", "DPS Virar", "DPS Vasai", "DPS Nalasopara", "DPS Mira Road"];

const branchResults = [
  {
    branch: "DPS Andheri",
    appeared: 1218,
    pass: 1145,
    fail: 73,
    passPercent: 94,
    averageMarks: 78.6,
    topScorer: "Aryan Mehta (96.4%)",
    grades: { A: 410, B: 350, C: 240, D: 145, F: 73 },
  },
  {
    branch: "DPS Borivali",
    appeared: 960,
    pass: 874,
    fail: 86,
    passPercent: 91,
    averageMarks: 74.9,
    topScorer: "Riya Shah (94.1%)",
    grades: { A: 290, B: 280, C: 190, D: 114, F: 86 },
  },
  {
    branch: "DPS Virar",
    appeared: 744,
    pass: 647,
    fail: 97,
    passPercent: 87,
    averageMarks: 71.8,
    topScorer: "Dev Patel (91.2%)",
    grades: { A: 180, B: 220, C: 150, D: 97, F: 97 },
  },
  {
    branch: "DPS Vasai",
    appeared: 623,
    pass: 517,
    fail: 106,
    passPercent: 83,
    averageMarks: 68.3,
    topScorer: "Anvi Rao (88.9%)",
    grades: { A: 140, B: 180, C: 130, D: 67, F: 106 },
  },
  {
    branch: "DPS Nalasopara",
    appeared: 558,
    pass: 435,
    fail: 123,
    passPercent: 78,
    averageMarks: 64.1,
    topScorer: "Ira Naik (85.4%)",
    grades: { A: 98, B: 132, C: 115, D: 90, F: 123 },
  },
  {
    branch: "DPS Mira Road",
    appeared: 804,
    pass: 716,
    fail: 88,
    passPercent: 89,
    averageMarks: 73.1,
    topScorer: "Yash More (92.7%)",
    grades: { A: 215, B: 250, C: 163, D: 88, F: 88 },
  },
];

const subjectAnalysis = [
  { subject: "Mathematics", hqAverage: 74, best: "DPS Andheri", weakest: "DPS Nalasopara", passPercent: 88, failCount: 229 },
  { subject: "Science", hqAverage: 73, best: "DPS Andheri", weakest: "DPS Vasai", passPercent: 86, failCount: 247 },
  { subject: "English", hqAverage: 78, best: "DPS Borivali", weakest: "DPS Nalasopara", passPercent: 90, failCount: 208 },
  { subject: "Hindi", hqAverage: 71, best: "DPS Mira Road", weakest: "DPS Nalasopara", passPercent: 84, failCount: 286 },
  { subject: "Social Science", hqAverage: 75, best: "DPS Andheri", weakest: "DPS Virar", passPercent: 87, failCount: 249 },
  { subject: "Computer", hqAverage: 81, best: "DPS Andheri", weakest: "DPS Vasai", passPercent: 92, failCount: 163 },
  { subject: "Physics", hqAverage: 70, best: "DPS Borivali", weakest: "DPS Nalasopara", passPercent: 82, failCount: 304 },
  { subject: "Chemistry", hqAverage: 72, best: "DPS Andheri", weakest: "DPS Vasai", passPercent: 84, failCount: 279 },
  { subject: "Biology", hqAverage: 76, best: "DPS Mira Road", weakest: "DPS Nalasopara", passPercent: 88, failCount: 221 },
  { subject: "Economics", hqAverage: 77, best: "DPS Borivali", weakest: "DPS Virar", passPercent: 89, failCount: 197 },
];

const topStudents = [
  [1, "Aryan Mehta", "DPS Andheri", "10", 96.4, "A+"],
  [2, "Riya Shah", "DPS Borivali", "10", 95.8, "A+"],
  [3, "Yash More", "DPS Mira Road", "10", 95.1, "A+"],
  [4, "Dev Patel", "DPS Virar", "10", 94.9, "A+"],
  [5, "Aarohi Jain", "DPS Andheri", "9", 94.4, "A+"],
  [6, "Kashvi Nair", "DPS Borivali", "10", 94.1, "A+"],
  [7, "Ishaan Rao", "DPS Mira Road", "9", 93.7, "A"],
  [8, "Anvi Rao", "DPS Vasai", "10", 93.2, "A"],
  [9, "Ira Naik", "DPS Nalasopara", "10", 92.8, "A"],
  [10, "Sara Pinto", "DPS Virar", "9", 92.3, "A"],
].map(([rank, name, branch, className, percentage, grade]) => ({ rank, name, branch, className, percentage, grade }));

const AcademicReports = () => {
  const [selectedBranch, setSelectedBranch] = useState("All Branches");
  const [selectedExam, setSelectedExam] = useState("Annual");
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [academicYear, setAcademicYear] = useState("2024-25");

  // TODO: fetch from /api/superadmin/reports/academic?branch=&exam=&class=&year= on filters change

  const visibleResults = useMemo(() => {
    if (selectedBranch === "All Branches") return branchResults;
    return branchResults.filter((item) => item.branch === selectedBranch);
  }, [selectedBranch]);

  const totalAppeared = visibleResults.reduce((sum, row) => sum + row.appeared, 0);
  const totalPass = visibleResults.reduce((sum, row) => sum + row.pass, 0);
  const overallPassPercent = totalAppeared ? (totalPass / totalAppeared) * 100 : 0;
  const schoolAvg = visibleResults.length
    ? visibleResults.reduce((sum, row) => sum + row.averageMarks, 0) / visibleResults.length
    : 0;

  const topBranch = [...visibleResults].sort((a, b) => b.passPercent - a.passPercent)[0];
  const weakestBranch = [...visibleResults].sort((a, b) => a.passPercent - b.passPercent)[0];

  const passByBranchChart = visibleResults.map((row) => ({ branch: row.branch.replace("DPS ", ""), passPercent: row.passPercent }));

  const gradeDistribution = visibleResults.reduce(
    (acc, row) => {
      acc.A += row.grades.A;
      acc.B += row.grades.B;
      acc.C += row.grades.C;
      acc.D += row.grades.D;
      acc.F += row.grades.F;
      return acc;
    },
    { A: 0, B: 0, C: 0, D: 0, F: 0 }
  );

  const gradeDistributionChart = [
    { name: "A", value: gradeDistribution.A },
    { name: "B", value: gradeDistribution.B },
    { name: "C", value: gradeDistribution.C },
    { name: "D", value: gradeDistribution.D },
    { name: "F", value: gradeDistribution.F },
  ];

  const branchVsHq = visibleResults.map((row) => ({
    branch: row.branch.replace("DPS ", ""),
    branchAvg: Number(row.averageMarks.toFixed(1)),
    hqAvg: Number(schoolAvg.toFixed(1)),
  }));

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 text-blue-600 rounded-2xl p-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Academic Reports</h1>
            <p className="text-slate-400 text-sm font-bold">Branch wise academic performance</p>
          </div>
        </div>
        <button className="w-full sm:w-auto bg-blue-600 text-white font-bold rounded-2xl py-3 px-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
          Export PDF
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-4 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          <select value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700">
            {branches.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <select value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700">
            {["UT1", "UT2", "Half Yearly", "UT3", "Annual"].map((exam) => (
              <option key={exam}>{exam}</option>
            ))}
          </select>
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700">
            {["All Classes", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map((cls) => (
              <option key={cls}>{cls}</option>
            ))}
          </select>
          <select value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} className="border border-slate-200 rounded-xl px-3 py-2 font-bold text-slate-700">
            <option>2024-25</option>
            <option>2023-24</option>
          </select>
          <button className="w-full md:w-auto bg-blue-600 text-white font-bold rounded-xl py-2 px-4 hover:bg-blue-700 transition-all">Generate Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Total Students Appeared</p><h3 className="text-3xl font-black text-slate-800">{totalAppeared}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Overall Pass %</p><h3 className="text-3xl font-black text-emerald-600">{overallPassPercent.toFixed(1)}%</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Top Branch</p><h3 className="text-2xl font-black text-slate-800">{topBranch?.branch || "-"}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Weakest Branch</p><h3 className="text-2xl font-black text-rose-600">{weakestBranch?.branch || "-"}</h3></div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-5 shadow-sm hover:shadow-md transition-all"><p className="text-[10px] uppercase tracking-widest font-black text-slate-400">School wide Average %</p><h3 className="text-3xl font-black text-blue-600">{schoolAvg.toFixed(1)}%</h3></div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch wise Results Table</h2>
        <table className="w-full min-w-[1280px]">
          <thead>
            <tr className="border-b border-slate-100">
              {[
                "Branch",
                "Total Appeared",
                "Pass",
                "Fail",
                "Pass %",
                "Average Marks",
                "Top Scorer",
                "Grade Distribution",
              ].map((header) => (
                <th key={header} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleResults.map((row) => (
              <tr key={row.branch}>
                <td className="py-3 font-bold text-slate-800">{row.branch}</td>
                <td className="py-3 font-bold text-slate-700">{row.appeared}</td>
                <td className="py-3 font-bold text-emerald-600">{row.pass}</td>
                <td className="py-3 font-bold text-rose-600">{row.fail}</td>
                <td className="py-3 font-black text-blue-600">{row.passPercent}%</td>
                <td className="py-3 font-bold text-slate-700">{row.averageMarks}%</td>
                <td className="py-3 font-bold text-slate-700">{row.topScorer}</td>
                <td className="py-3 font-bold text-slate-700">A:{row.grades.A} B:{row.grades.B} C:{row.grades.C} D:{row.grades.D} F:{row.grades.F}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-black text-slate-800 mb-4">Pass % by Branch</h3>
          <div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={passByBranchChart}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip formatter={(v) => `${v}%`} /><Bar dataKey="passPercent" fill="#2563eb" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-black text-slate-800 mb-4">Grade Distribution</h3>
          <div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={gradeDistributionChart} dataKey="value" nameKey="name" outerRadius={88}>{gradeDistributionChart.map((entry, index) => <Cell key={entry.name} fill={["#2563eb", "#10b981", "#f59e0b", "#a855f7", "#ef4444"][index]} />)}</Pie><Tooltip /><Legend verticalAlign="bottom" height={24} /></PieChart></ResponsiveContainer></div>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-black text-slate-800 mb-4">Branch vs HQ Average</h3>
          <div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={branchVsHq}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="branch" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip formatter={(v) => `${v}%`} /><Legend verticalAlign="bottom" height={24} /><Bar dataKey="branchAvg" fill="#2563eb" name="Branch" /><Bar dataKey="hqAvg" fill="#10b981" name="HQ" /></BarChart></ResponsiveContainer></div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Subject wise Analysis Table</h2>
        <table className="w-full min-w-[980px]">
          <thead><tr className="border-b border-slate-100">{["Subject", "HQ Average", "Best Branch", "Weakest Branch", "Pass %", "Fail Count"].map((header) => <th key={header} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{header}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {subjectAnalysis.map((row) => (
              <tr key={row.subject}>
                <td className="py-3 font-bold text-slate-800">{row.subject}</td>
                <td className="py-3 font-bold text-blue-600">{row.hqAverage}%</td>
                <td className="py-3 font-bold text-emerald-600">{row.best}</td>
                <td className="py-3 font-bold text-rose-600">{row.weakest}</td>
                <td className="py-3 font-bold text-slate-700">{row.passPercent}%</td>
                <td className="py-3 font-bold text-slate-700">{row.failCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all overflow-x-auto">
        <h2 className="text-xl font-black text-slate-800 mb-6">Top Students (Global Ranking)</h2>
        <table className="w-full min-w-[900px]">
          <thead><tr className="border-b border-slate-100">{["Rank", "Student Name", "Branch", "Class", "Percentage", "Grade"].map((header) => <th key={header} className="text-left pb-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">{header}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {topStudents.map((student) => (
              <tr key={student.rank}>
                <td className="py-3 font-black text-slate-800">#{student.rank}</td>
                <td className="py-3 font-bold text-slate-800">{student.name}</td>
                <td className="py-3 font-bold text-slate-700">{student.branch}</td>
                <td className="py-3 font-bold text-slate-700">{student.className}</td>
                <td className="py-3 font-black text-blue-600">{student.percentage}%</td>
                <td className="py-3"><span className="rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700">{student.grade}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AcademicReports;

import React, { useMemo, useState } from "react";
import { AlertCircle, BarChart2 } from "lucide-react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const branchMetrics = [
  {
    id: "andheri",
    branchName: "DPS Andheri",
    teachingQuality: 8.6,
    attendanceRate: 94,
    studentResults: 91,
    parentFeedback: 4.6,
    punctuality: 9.1,
    overallScore: 8.2,
    rank: 1,
  },
  {
    id: "borivali",
    branchName: "DPS Borivali",
    teachingQuality: 8.1,
    attendanceRate: 92,
    studentResults: 88,
    parentFeedback: 4.4,
    punctuality: 8.8,
    overallScore: 7.8,
    rank: 2,
  },
  {
    id: "virar",
    branchName: "DPS Virar",
    teachingQuality: 7.9,
    attendanceRate: 90,
    studentResults: 86,
    parentFeedback: 4.2,
    punctuality: 8.6,
    overallScore: 7.5,
    rank: 3,
  },
  {
    id: "vasai",
    branchName: "DPS Vasai",
    teachingQuality: 7.4,
    attendanceRate: 88,
    studentResults: 82,
    parentFeedback: 3.9,
    punctuality: 8.2,
    overallScore: 7.1,
    rank: 4,
  },
  {
    id: "nalasopara",
    branchName: "DPS Nalasopara",
    teachingQuality: 7.1,
    attendanceRate: 86,
    studentResults: 80,
    parentFeedback: 3.7,
    punctuality: 7.9,
    overallScore: 6.8,
    rank: 5,
  },
  {
    id: "mira-road",
    branchName: "DPS Mira Road",
    teachingQuality: 7.6,
    attendanceRate: 89,
    studentResults: 84,
    parentFeedback: 4.0,
    punctuality: 8.3,
    overallScore: 7.3,
    rank: 6,
  },
];

const teacherPerformers = [
  {
    rank: 1,
    name: "Ananya Menon",
    branch: "DPS Andheri",
    subject: "Mathematics",
    passPercent: 96,
    marksDelta: "+8",
    attendance: 98,
    parentRating: 4.8,
    performance: "Excellent",
  },
  {
    rank: 2,
    name: "Rohit Nair",
    branch: "DPS Borivali",
    subject: "Science",
    passPercent: 94,
    marksDelta: "+7",
    attendance: 97,
    parentRating: 4.7,
    performance: "Excellent",
  },
  {
    rank: 3,
    name: "Priya Bhat",
    branch: "DPS Virar",
    subject: "English",
    passPercent: 92,
    marksDelta: "+6",
    attendance: 96,
    parentRating: 4.6,
    performance: "Excellent",
  },
  {
    rank: 4,
    name: "Sonal Rao",
    branch: "DPS Mira Road",
    subject: "Social Science",
    passPercent: 90,
    marksDelta: "+4",
    attendance: 95,
    parentRating: 4.4,
    performance: "Good",
  },
  {
    rank: 5,
    name: "Karan Shah",
    branch: "DPS Andheri",
    subject: "Physics",
    passPercent: 89,
    marksDelta: "+3",
    attendance: 94,
    parentRating: 4.3,
    performance: "Good",
  },
  {
    rank: 6,
    name: "Neha Suri",
    branch: "DPS Vasai",
    subject: "Biology",
    passPercent: 87,
    marksDelta: "+2",
    attendance: 93,
    parentRating: 4.1,
    performance: "Good",
  },
  {
    rank: 7,
    name: "Amit Kulkarni",
    branch: "DPS Nalasopara",
    subject: "Chemistry",
    passPercent: 84,
    marksDelta: "+1",
    attendance: 92,
    parentRating: 3.9,
    performance: "Average",
  },
  {
    rank: 8,
    name: "Megha Tiwari",
    branch: "DPS Borivali",
    subject: "Hindi",
    passPercent: 82,
    marksDelta: "+1",
    attendance: 91,
    parentRating: 3.8,
    performance: "Average",
  },
  {
    rank: 9,
    name: "Harsh Pandey",
    branch: "DPS Vasai",
    subject: "Geography",
    passPercent: 79,
    marksDelta: "-1",
    attendance: 89,
    parentRating: 3.5,
    performance: "Average",
  },
  {
    rank: 10,
    name: "Isha Deshpande",
    branch: "DPS Mira Road",
    subject: "History",
    passPercent: 73,
    marksDelta: "-2",
    attendance: 86,
    parentRating: 3.2,
    performance: "Below Average",
  },
];

const staffPerformers = [
  {
    rank: 1,
    name: "Suresh Pawar",
    branch: "DPS Andheri",
    role: "Admin",
    attendance: 99,
    taskCompletion: 97,
    performance: "Excellent",
  },
  {
    rank: 2,
    name: "Arti Kamat",
    branch: "DPS Borivali",
    role: "Accountant",
    attendance: 98,
    taskCompletion: 95,
    performance: "Excellent",
  },
  {
    rank: 3,
    name: "Rakesh Jain",
    branch: "DPS Virar",
    role: "Admin",
    attendance: 96,
    taskCompletion: 92,
    performance: "Good",
  },
  {
    rank: 4,
    name: "Nikita More",
    branch: "DPS Vasai",
    role: "Accountant",
    attendance: 94,
    taskCompletion: 90,
    performance: "Good",
  },
  {
    rank: 5,
    name: "Tushar Kale",
    branch: "DPS Nalasopara",
    role: "Admin",
    attendance: 90,
    taskCompletion: 84,
    performance: "Average",
  },
  {
    rank: 6,
    name: "Farah Ali",
    branch: "DPS Mira Road",
    role: "Accountant",
    attendance: 86,
    taskCompletion: 78,
    performance: "Below Average",
  },
];

const individualStaffPool = [
  {
    name: "Ananya Menon",
    designation: "Teacher",
    branch: "DPS Andheri",
    employeeId: "EMP-AND-T022",
    teachingAttendance: 96,
    studentPass: 94,
    parentFeedback: 4.7,
    punctuality: 91,
    assignmentsCompleted: 88,
    overallRank: "#12 of 180 teachers",
    trend: [
      { month: "Nov", score: 72 },
      { month: "Dec", score: 74 },
      { month: "Jan", score: 75 },
      { month: "Feb", score: 77 },
      { month: "Mar", score: 79 },
      { month: "Apr", score: 78 },
    ],
    benchmark: { thisStaff: 78, branchAverage: 72, hqAverage: 74 },
  },
  {
    name: "Rakesh Jain",
    designation: "Admin",
    branch: "DPS Virar",
    employeeId: "EMP-VIR-A011",
    teachingAttendance: 93,
    studentPass: 0,
    parentFeedback: 4.0,
    punctuality: 87,
    assignmentsCompleted: 84,
    overallRank: "#18 of 96 non-teaching staff",
    trend: [
      { month: "Nov", score: 70 },
      { month: "Dec", score: 71 },
      { month: "Jan", score: 73 },
      { month: "Feb", score: 74 },
      { month: "Mar", score: 75 },
      { month: "Apr", score: 76 },
    ],
    benchmark: { thisStaff: 76, branchAverage: 71, hqAverage: 74 },
  },
  {
    name: "Arti Kamat",
    designation: "Accountant",
    branch: "DPS Borivali",
    employeeId: "EMP-BOR-AC07",
    teachingAttendance: 95,
    studentPass: 0,
    parentFeedback: 4.3,
    punctuality: 92,
    assignmentsCompleted: 93,
    overallRank: "#4 of 96 non-teaching staff",
    trend: [
      { month: "Nov", score: 80 },
      { month: "Dec", score: 81 },
      { month: "Jan", score: 83 },
      { month: "Feb", score: 84 },
      { month: "Mar", score: 85 },
      { month: "Apr", score: 86 },
    ],
    benchmark: { thisStaff: 86, branchAverage: 79, hqAverage: 74 },
  },
];

const attentionAlerts = [
  {
    name: "Isha Deshpande",
    branch: "DPS Mira Road",
    role: "Teacher",
    score: 62,
    issue: "Low pass percentage in History",
  },
  {
    name: "Farah Ali",
    branch: "DPS Mira Road",
    role: "Accountant",
    score: 58,
    issue: "Delayed monthly reconciliations",
  },
  {
    name: "Tushar Kale",
    branch: "DPS Nalasopara",
    role: "Admin",
    score: 64,
    issue: "Attendance and task backlog",
  },
];

const branchOptions = ["All", ...branchMetrics.map((item) => item.branchName)];
const roleOptions = ["All", "Teacher", "Admin", "Accountant"];

const getPerformanceBadgeClass = (performance) => {
  if (performance === "Excellent") return "bg-emerald-100 text-emerald-700";
  if (performance === "Good") return "bg-blue-100 text-blue-700";
  if (performance === "Average") return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
};

const getRankBadgeClass = (rank) => {
  if (rank === 1) return "bg-amber-100 text-amber-700";
  if (rank === 2) return "bg-slate-200 text-slate-700";
  if (rank === 3) return "bg-orange-100 text-orange-700";
  return "bg-slate-100 text-slate-600";
};

const renderStars = (rating) => {
  const rounded = Math.round(rating);
  const filled = "★".repeat(rounded);
  const empty = "☆".repeat(5 - rounded);
  return `${filled}${empty}`;
};

const Benchmarking = () => {
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [activeTab, setActiveTab] = useState("Teachers");
  const [staffSearch, setStaffSearch] = useState("");
  const [selectedStaffName, setSelectedStaffName] = useState("Ananya Menon");

  const handleBranchChange = (value) => {
    setSelectedBranch(value);
    // TODO: fetch from /api/superadmin/hrm/benchmarking?branch=&role= on filter change
  };

  const handleRoleChange = (value) => {
    setSelectedRole(value);
    // TODO: fetch from /api/superadmin/hrm/benchmarking?branch=&role= on filter change
  };

  const filteredBranchMetrics = useMemo(() => {
    if (selectedBranch === "All") return branchMetrics;
    return branchMetrics.filter((branch) => branch.branchName === selectedBranch);
  }, [selectedBranch]);

  const teacherData = useMemo(() => {
    return teacherPerformers.filter((teacher) => {
      const matchBranch = selectedBranch === "All" || teacher.branch === selectedBranch;
      const matchRole = selectedRole === "All" || selectedRole === "Teacher";
      return matchBranch && matchRole;
    });
  }, [selectedBranch, selectedRole]);

  const staffData = useMemo(() => {
    return staffPerformers.filter((staff) => {
      const matchBranch = selectedBranch === "All" || staff.branch === selectedBranch;
      const matchRole = selectedRole === "All" || staff.role === selectedRole;
      return matchBranch && matchRole;
    });
  }, [selectedBranch, selectedRole]);

  const selectedStaff = useMemo(
    () => individualStaffPool.find((staff) => staff.name === selectedStaffName) || null,
    [selectedStaffName]
  );

  const searchableStaff = useMemo(
    () =>
      individualStaffPool.filter((staff) => {
        const term = staffSearch.trim().toLowerCase();
        const matchTerm = term.length === 0 || staff.name.toLowerCase().includes(term);
        const matchBranch = selectedBranch === "All" || staff.branch === selectedBranch;
        const matchRole = selectedRole === "All" || staff.designation === selectedRole;
        return matchTerm && matchBranch && matchRole;
      }),
    [staffSearch, selectedBranch, selectedRole]
  );

  const topBranch = useMemo(() => {
    const sorted = [...filteredBranchMetrics].sort((a, b) => b.overallScore - a.overallScore);
    return sorted[0];
  }, [filteredBranchMetrics]);

  const avgTeacherRating = useMemo(() => {
    if (!teacherData.length) return 0;
    const total = teacherData.reduce((sum, teacher) => sum + teacher.parentRating, 0);
    return total / teacherData.length;
  }, [teacherData]);

  const belowAverageCount = useMemo(() => {
    const fromTeachers = teacherData.filter((teacher) => teacher.performance === "Below Average").length;
    const fromStaff = staffData.filter((staff) => staff.performance === "Below Average").length;
    return fromTeachers + fromStaff;
  }, [teacherData, staffData]);

  const benchmarkedBranches = filteredBranchMetrics.length;

  const radarData = useMemo(
    () => [
      {
        metric: "Teaching Quality",
        ...Object.fromEntries(filteredBranchMetrics.map((branch) => [branch.branchName, branch.teachingQuality])),
      },
      {
        metric: "Attendance Rate",
        ...Object.fromEntries(
          filteredBranchMetrics.map((branch) => [branch.branchName, Number((branch.attendanceRate / 10).toFixed(1))])
        ),
      },
      {
        metric: "Student Results",
        ...Object.fromEntries(
          filteredBranchMetrics.map((branch) => [branch.branchName, Number((branch.studentResults / 10).toFixed(1))])
        ),
      },
      {
        metric: "Parent Feedback",
        ...Object.fromEntries(
          filteredBranchMetrics.map((branch) => [branch.branchName, Number((branch.parentFeedback * 2).toFixed(1))])
        ),
      },
      {
        metric: "Punctuality",
        ...Object.fromEntries(filteredBranchMetrics.map((branch) => [branch.branchName, branch.punctuality])),
      },
    ],
    [filteredBranchMetrics]
  );

  const radarColors = ["#2563eb", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-purple-50 text-purple-600 rounded-2xl p-4">
            <BarChart2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">Staff Performance Benchmarking</h1>
            <p className="text-slate-400 text-sm font-bold">
              Compare teacher and staff performance across all branches
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
          <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 block mb-1">
              Select Branch
            </label>
            <select
              value={selectedBranch}
              onChange={(event) => handleBranchChange(event.target.value)}
              className="bg-transparent text-slate-700 font-bold text-sm outline-none"
            >
              {branchOptions.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2">
            <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 block mb-1">
              Select Role
            </label>
            <select
              value={selectedRole}
              onChange={(event) => handleRoleChange(event.target.value)}
              className="bg-transparent text-slate-700 font-bold text-sm outline-none"
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Top Performing Branch
          </p>
          <h3 className="text-2xl font-black text-emerald-600">{topBranch?.branchName || "-"}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Average Teacher Rating
          </p>
          <h3 className="text-3xl font-black text-blue-600">{avgTeacherRating.toFixed(1)} / 5</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Staff with Below Average Performance
          </p>
          <h3 className="text-3xl font-black text-rose-600">{belowAverageCount}</h3>
        </div>

        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
            Branches Benchmarked This Quarter
          </p>
          <h3 className="text-3xl font-black text-slate-800">{benchmarkedBranches}</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch Performance Comparison</h2>
        <div className="w-full h-[350px] mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="70%">
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#334155", fontSize: 12, fontWeight: 700 }} />
              <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <Tooltip />
              <Legend verticalAlign="bottom" height={24} />
              {filteredBranchMetrics.map((branch, index) => (
                <Radar
                  key={branch.id}
                  name={branch.branchName}
                  dataKey={branch.branchName}
                  stroke={radarColors[index % radarColors.length]}
                  fill={radarColors[index % radarColors.length]}
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Branch Name
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Teaching Quality
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Attendance %
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Student Pass %
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Parent Feedback
                </th>
                <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Overall Score
                </th>
                <th className="text-center pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  Rank
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBranchMetrics.map((branch) => (
                <tr key={branch.id}>
                  <td className="py-4 font-bold text-slate-800">{branch.branchName}</td>
                  <td className="py-4 text-right font-bold text-slate-700">{branch.teachingQuality.toFixed(1)} / 10</td>
                  <td className="py-4 text-right font-bold text-slate-700">{branch.attendanceRate}%</td>
                  <td className="py-4 text-right font-bold text-slate-700">{branch.studentResults}%</td>
                  <td className="py-4 text-right font-bold text-slate-700">{branch.parentFeedback.toFixed(1)} / 5</td>
                  <td className="py-4 text-right font-black text-blue-600">{branch.overallScore.toFixed(1)} / 10</td>
                  <td className="py-4 text-center">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getRankBadgeClass(
                        branch.rank
                      )}`}
                    >
                      {branch.rank} {branch.rank === 1 ? "Gold" : branch.rank === 2 ? "Silver" : branch.rank === 3 ? "Bronze" : "Rank"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-black text-slate-800">Top Performers (Global)</h2>
          <div className="bg-slate-100 rounded-2xl p-1 inline-flex gap-1">
            {["Teachers", "Staff"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  activeTab === tab ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "Teachers" ? (
          <>
            <h3 className="text-lg font-black text-slate-800 mb-4">Top 10 Teachers (All Branches)</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px]">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Rank</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Teacher Name</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Branch Name</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Subject</th>
                    <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Student Pass %</th>
                    <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                      Avg Marks vs Class Avg
                    </th>
                    <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Attendance %</th>
                    <th className="text-center pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Parent Rating</th>
                    <th className="text-center pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teacherData.map((teacher) => (
                    <tr key={teacher.rank}>
                      <td className="py-4 font-black text-slate-800">#{teacher.rank}</td>
                      <td className="py-4 font-bold text-slate-800">{teacher.name}</td>
                      <td className="py-4 font-bold text-slate-700">{teacher.branch}</td>
                      <td className="py-4 font-bold text-slate-700">{teacher.subject}</td>
                      <td className="py-4 text-right font-bold text-slate-700">{teacher.passPercent}%</td>
                      <td className="py-4 text-right font-bold text-slate-700">{teacher.marksDelta}</td>
                      <td className="py-4 text-right font-bold text-slate-700">{teacher.attendance}%</td>
                      <td className="py-4 text-center font-black text-amber-500">{renderStars(teacher.parentRating)}</td>
                      <td className="py-4 text-center">
                        <span
                          className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getPerformanceBadgeClass(
                            teacher.performance
                          )}`}
                        >
                          {teacher.performance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-lg font-black text-slate-800 mb-4">Top Staff (All Branches)</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px]">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Rank</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Name</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Branch</th>
                    <th className="text-left pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Role</th>
                    <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Attendance %</th>
                    <th className="text-right pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                      Task Completion %
                    </th>
                    <th className="text-center pb-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {staffData.map((staff) => (
                    <tr key={`${staff.rank}-${staff.name}`}>
                      <td className="py-4 font-black text-slate-800">#{staff.rank}</td>
                      <td className="py-4 font-bold text-slate-800">{staff.name}</td>
                      <td className="py-4 font-bold text-slate-700">{staff.branch}</td>
                      <td className="py-4 font-bold text-slate-700">{staff.role}</td>
                      <td className="py-4 text-right font-bold text-slate-700">{staff.attendance}%</td>
                      <td className="py-4 text-right font-bold text-slate-700">{staff.taskCompletion}%</td>
                      <td className="py-4 text-center">
                        <span
                          className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getPerformanceBadgeClass(
                            staff.performance
                          )}`}
                        >
                          {staff.performance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-8">
        <h2 className="text-xl font-black text-slate-800 mb-6">Individual Staff Analysis</h2>

        <div className="relative mb-6">
          <input
            type="text"
            value={staffSearch}
            onChange={(event) => setStaffSearch(event.target.value)}
            placeholder="Search staff by name"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          {staffSearch.trim().length > 0 && searchableStaff.length > 0 && (
            <div className="absolute z-10 mt-2 w-full bg-white border border-slate-200 rounded-2xl shadow-lg max-h-52 overflow-y-auto">
              {searchableStaff.map((staff) => (
                <button
                  key={staff.employeeId}
                  type="button"
                  onClick={() => {
                    setSelectedStaffName(staff.name);
                    setStaffSearch("");
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-all"
                >
                  <p className="font-bold text-slate-800 text-sm">{staff.name}</p>
                  <p className="text-xs text-slate-500 font-bold">
                    {staff.designation} - {staff.branch}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedStaff ? (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
              <div className="xl:col-span-1 rounded-[2rem] border border-slate-100 p-6 bg-slate-50/40">
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-black text-slate-600 mb-4">
                  {selectedStaff.name.charAt(0)}
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">{selectedStaff.name}</h3>
                <span className="inline-flex rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest bg-blue-100 text-blue-700 mb-3">
                  {selectedStaff.designation}
                </span>
                <p className="text-sm font-bold text-slate-700">{selectedStaff.branch}</p>
                <p className="text-xs text-slate-400 font-black uppercase tracking-widest mt-1">
                  {selectedStaff.employeeId}
                </p>
              </div>

              <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">
                    Teaching Attendance
                  </p>
                  <p className="text-2xl font-black text-slate-800">{selectedStaff.teachingAttendance}%</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Student Pass %</p>
                  <p className="text-2xl font-black text-slate-800">
                    {selectedStaff.studentPass > 0 ? `${selectedStaff.studentPass}%` : "N/A"}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Parent Feedback</p>
                  <p className="text-2xl font-black text-slate-800">{selectedStaff.parentFeedback} / 5</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Punctuality Score</p>
                  <p className="text-2xl font-black text-slate-800">{selectedStaff.punctuality}</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">
                    Assignments Completed
                  </p>
                  <p className="text-2xl font-black text-slate-800">{selectedStaff.assignmentsCompleted}%</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Overall Rank</p>
                  <p className="text-2xl font-black text-blue-600">{selectedStaff.overallRank}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-black text-slate-800 mb-4">Performance Trend</h3>
              <div className="w-full h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedStaff.trend} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-800 mb-4">Benchmark Comparison</h3>
              <div className="w-full h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={[
                      { label: "This Teacher", value: selectedStaff.benchmark.thisStaff },
                      { label: "Branch Average", value: selectedStaff.benchmark.branchAverage },
                      { label: "HQ Average", value: selectedStaff.benchmark.hqAverage },
                    ]}
                    margin={{ top: 10, right: 20, left: 30, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <YAxis
                      type="category"
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }}
                    />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Bar dataKey="value" fill="#2563eb" radius={[0, 8, 8, 0]} barSize={22} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-slate-100 p-8 text-center text-slate-500 font-bold">
            Select a staff member to view detailed benchmarking.
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-[2rem] p-6 border border-amber-200">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-black text-amber-700">Staff Requiring Attention</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px]">
            <thead>
              <tr className="border-b border-amber-200">
                <th className="text-left pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Name</th>
                <th className="text-left pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Branch</th>
                <th className="text-left pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Role</th>
                <th className="text-right pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Score</th>
                <th className="text-left pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Issue</th>
                <th className="text-right pb-4 text-amber-700 text-[10px] font-black uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-200/70">
              {attentionAlerts
                .filter((item) => {
                  const matchBranch = selectedBranch === "All" || item.branch === selectedBranch;
                  const matchRole = selectedRole === "All" || item.role === selectedRole;
                  return matchBranch && matchRole;
                })
                .map((item) => (
                  <tr key={`${item.name}-${item.branch}`}>
                    <td className="py-4 font-bold text-slate-800">{item.name}</td>
                    <td className="py-4 font-bold text-slate-700">{item.branch}</td>
                    <td className="py-4 font-bold text-slate-700">{item.role}</td>
                    <td className="py-4 text-right font-black text-amber-700">{item.score}%</td>
                    <td className="py-4 font-bold text-slate-700">{item.issue}</td>
                    <td className="py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedStaffName(item.name)}
                        className="bg-blue-600 text-white font-bold rounded-2xl py-2 px-4 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Benchmarking;

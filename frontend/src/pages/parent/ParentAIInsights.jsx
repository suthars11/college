import React, { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  CalendarCheck,
  BookOpen,
  Trophy,
  AlertCircle,
  CheckCircle,
  BarChart2,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ParentAIInsights() {
  // TODO: fetch from /api/parent/ai-insights?school_id=&student_id= on page load

  const [selectedSubject, setSelectedSubject] = useState("All");

  // Performance trend data
  const performanceTrendData = [
    {
      name: "Unit Test 1",
      Mathematics: 72,
      English: 65,
      Science: 78,
      Hindi: 55,
      "Social Studies": 70,
    },
    {
      name: "Unit Test 2",
      Mathematics: 78,
      English: 68,
      Science: 80,
      Hindi: 58,
      "Social Studies": 72,
    },
    {
      name: "Half Yearly",
      Mathematics: 82,
      English: 70,
      Science: 76,
      Hindi: 55,
      "Social Studies": 75,
    },
    {
      name: "Unit Test 3",
      Mathematics: 85,
      English: 72,
      Science: 70,
      Hindi: 52,
      "Social Studies": 78,
    },
    {
      name: "Annual",
      Mathematics: 88,
      English: 75,
      Science: 82,
      Hindi: 60,
      "Social Studies": 80,
    },
  ];

  // Subject analysis data
  const subjectAnalysis = [
    {
      name: "Mathematics",
      score: 88,
      average: 79,
      trend: "improving",
      icon: "📐",
      color: "blue",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      fillColor: "#2563eb",
    },
    {
      name: "English",
      score: 75,
      average: 72,
      trend: "stable",
      icon: "📖",
      color: "emerald",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      fillColor: "#10b981",
    },
    {
      name: "Science",
      score: 82,
      average: 80,
      trend: "declining",
      icon: "🔬",
      color: "purple",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      fillColor: "#a855f7",
    },
    {
      name: "Hindi",
      score: 60,
      average: 68,
      trend: "declining",
      icon: "📝",
      color: "amber",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
      fillColor: "#f59e0b",
    },
    {
      name: "Social Studies",
      score: 80,
      average: 75,
      trend: "improving",
      icon: "🌍",
      color: "rose",
      bgColor: "bg-rose-50",
      textColor: "text-rose-600",
      fillColor: "#f43f5e",
    },
  ];

  // Class ranking data
  const rankingData = [
    { name: "Your Child", value: 82 },
    { name: "Class Avg", value: 74 },
    { name: "Class Topper", value: 95 },
  ];

  const getTrendColor = (trend) => {
    if (trend === "improving") return "emerald";
    if (trend === "declining") return "rose";
    return "slate";
  };

  const getTrendIcon = (trend) => {
    if (trend === "improving") return "↑";
    if (trend === "declining") return "↓";
    return "→";
  };

  const getTrendText = (trend) => {
    if (trend === "improving") return "🤖 AI: Strong growth trajectory";
    if (trend === "declining") return "🤖 AI: Needs attention this month";
    return "🤖 AI: Consistent performance";
  };

  const getTrendBgColor = (trend) => {
    if (trend === "improving") return "bg-emerald-50";
    if (trend === "declining") return "bg-rose-50";
    return "bg-slate-50";
  };

  const getTrendTextColor = (trend) => {
    if (trend === "improving") return "text-emerald-600";
    if (trend === "declining") return "text-rose-600";
    return "text-slate-600";
  };

  const subjectColors = {
    Mathematics: "#2563eb",
    English: "#10b981",
    Science: "#a855f7",
    Hindi: "#f59e0b",
    "Social Studies": "#f43f5e",
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {/* ========== HEADER ========== */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-blue-100 blur-lg animate-pulse"></div>
            <div className="relative bg-blue-50 p-4 rounded-2xl ring-4 ring-blue-100">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">
              AI Performance Insights
            </h1>
            <p className="text-slate-400 text-sm">
              Powered by Graphura AI Analytics
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
          ⭐ Premium Feature
        </div>
      </div>

      {/* ========== AI SUMMARY CARD ========== */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] p-8 text-white mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left */}
          <div>
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest mb-4">
              AI Analysis — March 2026
            </div>
            <h2 className="text-2xl font-black mb-4">Overall Performance Score</h2>
            <p className="text-6xl font-black mb-2">82 / 100</p>
            <p className="text-white/80 text-sm">
              Your child is performing above class average
            </p>
          </div>

          {/* Right - Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-2xl p-4">
              <p className="text-white/60 text-[10px] uppercase font-black tracking-widest mb-1">
                Strongest Subject
              </p>
              <p className="text-white font-bold text-lg">Mathematics ↑</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              <p className="text-white/60 text-[10px] uppercase font-black tracking-widest mb-1">
                Weakest Subject
              </p>
              <p className="text-white font-bold text-lg">Hindi ↓</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              <p className="text-white/60 text-[10px] uppercase font-black tracking-widest mb-1">
                Attendance Impact
              </p>
              <p className="text-white font-bold text-lg">Positive</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              <p className="text-white/60 text-[10px] uppercase font-black tracking-widest mb-1">
                Predicted Grade
              </p>
              <p className="text-white font-bold text-lg">A</p>
            </div>
          </div>
        </div>
      </div>

      {/* ========== PERFORMANCE TREND ========== */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="font-bold text-xl text-slate-800">
                Performance Trend
              </h3>
              <p className="text-sm text-slate-400">
                Exam wise score comparison
              </p>
            </div>
          </div>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="border border-slate-100 rounded-xl px-4 py-2 text-sm font-bold bg-white hover:bg-slate-50"
          >
            <option value="All">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="English">English</option>
            <option value="Science">Science</option>
            <option value="Hindi">Hindi</option>
            <option value="Social Studies">Social Studies</option>
          </select>
        </div>

        {/* Line Chart */}
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={performanceTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "0.75rem",
              }}
              cursor={{ strokeDasharray: "5 5" }}
            />
            <Legend />
            {selectedSubject === "All" ? (
              <>
                <Line
                  type="monotone"
                  dataKey="Mathematics"
                  stroke="#2563eb"
                  dot={{ fill: "#2563eb", r: 4 }}
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="English"
                  stroke="#10b981"
                  dot={{ fill: "#10b981", r: 4 }}
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="Science"
                  stroke="#a855f7"
                  dot={{ fill: "#a855f7", r: 4 }}
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="Hindi"
                  stroke="#f59e0b"
                  dot={{ fill: "#f59e0b", r: 4 }}
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="Social Studies"
                  stroke="#f43f5e"
                  dot={{ fill: "#f43f5e", r: 4 }}
                  strokeWidth={2}
                />
              </>
            ) : (
              <Line
                type="monotone"
                dataKey={selectedSubject}
                stroke={subjectColors[selectedSubject]}
                dot={{ fill: subjectColors[selectedSubject], r: 4 }}
                strokeWidth={2}
              />
            )}
          </LineChart>
        </ResponsiveContainer>

        {/* AI Insight */}
        <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-100 flex gap-3">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-slate-600 text-sm italic">
            <span className="font-bold text-slate-800">AI Insight:</span>{" "}
            Mathematics shows consistent improvement across all exams. Science
            dipped in Unit Test 3 — likely due to low attendance in that period.
          </p>
        </div>
      </div>

      {/* ========== SUBJECT WISE ANALYSIS ========== */}
      <div className="mb-8">
        <h2 className="font-bold text-xl text-slate-800 mb-4">
          Subject wise Breakdown
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjectAnalysis.map((subject) => (
            <div
              key={subject.name}
              className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className={`${subject.bgColor} p-4 rounded-2xl`}>
                    <span className="text-2xl">{subject.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800">
                      {subject.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-${
                          getTrendColor(subject.trend)
                        }-600 font-bold text-lg`}
                      >
                        {getTrendIcon(subject.trend)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Score */}
              <div className="mb-4">
                <p className={`text-3xl font-black ${subject.textColor}`}>
                  {subject.score}%
                </p>
                <p className="text-slate-400 text-sm">
                  Class Average: {subject.average}%
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full bg-${getTrendColor(subject.trend)}-${
                      getTrendColor(subject.trend) === "blue" ? "600" : "500"
                    }`}
                    style={{
                      width: `${subject.score}%`,
                      backgroundColor: subject.fillColor,
                    }}
                  ></div>
                </div>
                <div
                  className="h-3 bg-slate-100 rounded-full border-l-2 border-slate-400"
                  style={{ marginLeft: `${subject.average}%` }}
                ></div>
              </div>

              {/* AI Tag */}
              <div className={`${getTrendBgColor(subject.trend)} rounded-xl px-3 py-2`}>
                <p className={`${getTrendTextColor(subject.trend)} text-xs font-bold`}>
                  {getTrendText(subject.trend)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== ATTENDANCE IMPACT ========== */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-8">
          <CalendarCheck className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="font-bold text-xl text-slate-800">
              Attendance Impact on Performance
            </h3>
            <p className="text-sm text-slate-400">
              How attendance affects your child's scores
            </p>
          </div>
          <div className="ml-auto bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
            AI Analysis
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left - Attendance Stats */}
          <div>
            <div className="flex justify-center mb-6">
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="8"
                  strokeDasharray={`${(87 / 100) * 565} 565`}
                  transform="rotate(-90 100 100)"
                />
                <text
                  x="100"
                  y="110"
                  textAnchor="middle"
                  className="text-4xl font-black fill-slate-800"
                  fontSize="48"
                  fontWeight="900"
                >
                  87%
                </text>
              </svg>
            </div>
            <div className="space-y-3 text-center">
              <div>
                <p className="text-emerald-600 font-bold text-lg">
                  Present: 156 days
                </p>
              </div>
              <div>
                <p className="text-rose-600 font-bold text-lg">
                  Absent: 18 days
                </p>
              </div>
              <div>
                <p className="text-amber-600 font-bold text-lg">
                  Leave: 5 days
                </p>
              </div>
            </div>
          </div>

          {/* Right - AI Correlation */}
          <div>
            <h4 className="font-black text-slate-800 mb-4">
              AI Correlation Report
            </h4>
            <div className="space-y-4">
              {/* Row 1 */}
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-slate-600 mb-1">
                    High attendance months show 8% better scores on average
                  </p>
                  <div className="inline-block bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-[8px] font-black uppercase">
                    Positive Impact
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-slate-600 mb-1">
                    3 absences in October affected Science Unit Test 3 score
                  </p>
                  <div className="inline-block bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-[8px] font-black uppercase">
                    Moderate Impact
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 flex gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-slate-600 mb-1">
                    Overall attendance is above school average of 82%
                  </p>
                  <div className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-[8px] font-black uppercase">
                    Above Average
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========== RECOMMENDATIONS ========== */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-8">
          <Sparkles className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="font-bold text-xl text-slate-800">
              AI Recommendations
            </h3>
            <p className="text-sm text-slate-400">
              Personalised suggestions for improvement
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Focus Area */}
          <div className="bg-rose-50 rounded-2xl border border-rose-100 p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-rose-100 p-3 rounded-xl">
                <BookOpen className="w-5 h-5 text-rose-600" />
              </div>
              <h4 className="font-black text-rose-700">Focus on Hindi</h4>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Hindi scores have been declining for 3 consecutive exams.
              Consider additional practice sessions.
            </p>
            <button className="border border-rose-600 text-rose-600 px-3 py-2 rounded-xl text-xs font-bold hover:bg-rose-50 transition-all">
              View Study Material
            </button>
          </div>

          {/* Card 2 - Strength */}
          <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-emerald-100 p-3 rounded-xl">
                <Trophy className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-black text-emerald-700">
                Excel in Mathematics
              </h4>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Mathematics shows consistent improvement. Encourage participation
              in Math Olympiad.
            </p>
            <button className="border border-emerald-600 text-emerald-600 px-3 py-2 rounded-xl text-xs font-bold hover:bg-emerald-50 transition-all">
              View Upcoming Contests
            </button>
          </div>

          {/* Card 3 - Attendance */}
          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <CalendarCheck className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-black text-blue-700">Maintain Attendance</h4>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Attendance directly impacts performance. Current rate is good. Try
              to maintain above 90%.
            </p>
            <a
              href="/parent/attendance"
              className="inline-block border border-blue-600 text-blue-600 px-3 py-2 rounded-xl text-xs font-bold hover:bg-blue-50 transition-all"
            >
              View Attendance
            </a>
          </div>
        </div>
      </div>

      {/* ========== CLASS RANKING ========== */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-3 mb-8">
          <BarChart2 className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="font-bold text-xl text-slate-800">Class Ranking</h3>
            <p className="text-sm text-slate-400">
              How your child compares to class
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left - Rank Display */}
          <div>
            <p className="text-7xl font-black text-blue-600 mb-2">#4</p>
            <p className="text-slate-400 font-bold mb-4">out of 42 students</p>
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-bold text-sm mb-4">
              Top 10% of class
            </div>
            <p className="text-emerald-600 text-sm font-bold">
              Was #6 last exam ↑
            </p>
          </div>

          {/* Right - Bar Chart */}
          <div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={rankingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "0.75rem",
                  }}
                />
                <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-center text-slate-400 text-xs font-bold mt-2">
              Score Comparison
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

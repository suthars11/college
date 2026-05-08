import React from "react";
import { Sparkles, TrendingUp, IndianRupee, AlertCircle, Target, School, Users } from "lucide-react";

const riskCards = [
  {
    branch: "DPS Nalasopara",
    risk: "High Risk",
    issues: ["Attendance declining 3 months", "Fee collection below 70%", "Pass % dropped 8 points"],
    riskScore: 86,
  },
  {
    branch: "DPS Vasai",
    risk: "Medium Risk",
    issues: ["Fee collection momentum slow", "Teacher attrition in two grades", "Parent feedback dipped"],
    riskScore: 68,
  },
  {
    branch: "DPS Virar",
    risk: "Medium Risk",
    issues: ["Capacity utilization uneven", "Science pass trend stagnant", "Transport delays reported"],
    riskScore: 61,
  },
  {
    branch: "DPS Borivali",
    risk: "Low Risk",
    issues: ["Stable attendance baseline", "Consistent fee collections", "Strong exam progression"],
    riskScore: 34,
  },
  {
    branch: "DPS Mira Road",
    risk: "Low Risk",
    issues: ["Strong retention pattern", "Improving parent sentiment", "Balanced classroom load"],
    riskScore: 31,
  },
  {
    branch: "DPS Andheri",
    risk: "Low Risk",
    issues: ["Top pass outcomes", "High occupancy utilization", "Healthy staffing trend"],
    riskScore: 24,
  },
];

const recommendations = [
  {
    tone: "rose",
    title: "Intervene at DPS Nalasopara - Attendance and results declining",
    description: "Deploy academic taskforce and attendance counselling in next 2 weeks to prevent further drop.",
    priority: "High",
    icon: AlertCircle,
  },
  {
    tone: "emerald",
    title: "DPS Andheri ready for capacity expansion - 94% occupancy",
    description: "Plan additional sections and teacher hiring for next admission cycle.",
    priority: "Medium",
    icon: School,
  },
  {
    tone: "blue",
    title: "Schedule cross-branch teacher training - 3 branches below benchmark",
    description: "Focus on pedagogy consistency for Science and Maths for quarterly uplift.",
    priority: "Medium",
    icon: Users,
  },
];

const heatmapRows = [
  {
    branch: "DPS Andheri",
    attendance: 91,
    pass: 94,
    fee: 88,
    staff: 92,
    admissions: 90,
    complaints: 82,
  },
  {
    branch: "DPS Borivali",
    attendance: 88,
    pass: 91,
    fee: 85,
    staff: 89,
    admissions: 84,
    complaints: 79,
  },
  {
    branch: "DPS Virar",
    attendance: 84,
    pass: 87,
    fee: 79,
    staff: 82,
    admissions: 77,
    complaints: 74,
  },
  {
    branch: "DPS Vasai",
    attendance: 81,
    pass: 83,
    fee: 75,
    staff: 78,
    admissions: 73,
    complaints: 68,
  },
  {
    branch: "DPS Nalasopara",
    attendance: 76,
    pass: 78,
    fee: 68,
    staff: 71,
    admissions: 66,
    complaints: 59,
  },
  {
    branch: "DPS Mira Road",
    attendance: 86,
    pass: 89,
    fee: 82,
    staff: 84,
    admissions: 81,
    complaints: 76,
  },
];

const getRiskBadgeClass = (risk) => {
  if (risk === "High Risk") return "bg-rose-100 text-rose-700";
  if (risk === "Medium Risk") return "bg-amber-100 text-amber-700";
  return "bg-emerald-100 text-emerald-700";
};

const getHeatCellClass = (value) => {
  if (value >= 90) return "bg-emerald-500 text-white";
  if (value >= 75) return "bg-emerald-200 text-slate-700";
  if (value >= 60) return "bg-amber-200 text-slate-700";
  return "bg-rose-400 text-white";
};

const toneMap = {
  rose: {
    box: "bg-rose-50",
    icon: "bg-rose-100 text-rose-600",
    priority: "bg-rose-100 text-rose-700",
  },
  emerald: {
    box: "bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-600",
    priority: "bg-emerald-100 text-emerald-700",
  },
  blue: {
    box: "bg-blue-50",
    icon: "bg-blue-100 text-blue-600",
    priority: "bg-blue-100 text-blue-700",
  },
};

const AIInsights = () => {
  // TODO: fetch from /api/superadmin/analytics/ai on page load

  return (
    <div className="max-w-7xl mx-auto pb-10 px-3 sm:px-4 lg:px-0 font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-indigo-100 blur-lg" />
            <div className="relative bg-indigo-50 text-indigo-600 rounded-2xl p-4 ring-4 ring-indigo-100">
              <Sparkles className="w-8 h-8" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">AI Analytics</h1>
            <p className="text-slate-400 text-sm font-bold">AI-powered insights and predictions</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
          Premium Feature
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Weak Branch Detected</p>
          <h3 className="text-2xl font-black text-rose-600">DPS Nalasopara</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Top Performing Branch</p>
          <h3 className="text-2xl font-black text-emerald-600">DPS Andheri</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Predicted Enrollment Next Month</p>
          <h3 className="text-3xl font-black text-slate-800">+124</h3>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-2">Revenue Forecast Next Month</p>
          <h3 className="text-3xl font-black text-blue-600">₹42,00,000</h3>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-1">🤖 AI: Weak Branch Detection</h2>
        <p className="text-sm text-slate-400 font-bold mb-6">AI analyzed 6 branches across 12 metrics</p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {riskCards.map((card) => (
            <div key={card.branch} className="rounded-2xl border border-slate-100 p-5 bg-slate-50/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-black text-slate-800">{card.branch}</h3>
                <span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${getRiskBadgeClass(card.risk)}`}>
                  {card.risk}
                </span>
              </div>
              <ul className="list-disc pl-5 text-sm text-slate-600 font-bold space-y-1 mb-4">
                {card.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Overall risk score</p>
                  <p className="text-xs font-black text-rose-600">{card.riskScore}%</p>
                </div>
                <div className="h-2.5 bg-rose-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${card.riskScore}%` }} />
                </div>
              </div>
              <button className="w-full sm:w-auto border border-blue-600 text-blue-600 font-bold rounded-2xl py-2.5 px-4 hover:bg-blue-50 transition-all">
                View Branch
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">📈 AI Predictions - Next Month</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl p-6 bg-blue-50 border border-blue-100">
            <TrendingUp className="w-6 h-6 text-blue-600 mb-3" />
            <h3 className="font-black text-slate-800 mb-2">Enrollment Forecast</h3>
            <p className="text-sm font-bold text-slate-700 mb-3">+124 new admissions expected across all branches</p>
            <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-1">Confidence: 87%</p>
            <div className="h-2.5 rounded-full bg-blue-100 overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: "87%" }} />
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-emerald-50 border border-emerald-100">
            <IndianRupee className="w-6 h-6 text-emerald-600 mb-3" />
            <h3 className="font-black text-slate-800 mb-2">Revenue Forecast</h3>
            <p className="text-sm font-bold text-slate-700 mb-3">₹42,00,000 expected next month</p>
            <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-1">Confidence: 91%</p>
            <div className="h-2.5 rounded-full bg-emerald-100 overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: "91%" }} />
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-amber-50 border border-amber-100">
            <AlertCircle className="w-6 h-6 text-amber-600 mb-3" />
            <h3 className="font-black text-slate-800 mb-2">Risk Alert</h3>
            <p className="text-sm font-bold text-slate-700 mb-3">DPS Nalasopara may see 12% attendance drop in April</p>
            <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-1">Confidence: 78%</p>
            <div className="h-2.5 rounded-full bg-amber-100 overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: "78%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">🤖 AI Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((item) => {
            const Icon = item.icon;
            const tone = toneMap[item.tone];

            return (
              <div key={item.title} className={`rounded-2xl p-6 border border-slate-100 ${tone.box}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tone.icon} mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 font-bold mb-4">{item.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className={`rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest ${tone.priority}`}>
                    {item.priority}
                  </span>
                  <button className="bg-blue-600 text-white font-bold rounded-2xl py-2 px-4 hover:bg-blue-700 transition-all">
                    Take Action
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="text-xl font-black text-slate-800 mb-6">Branch Performance Heatmap</h2>
        <div className="overflow-x-auto">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-7 gap-2 mb-2">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Branch</div>
              {[
                "Attendance",
                "Pass%",
                "Fee",
                "Staff",
                "Admissions",
                "Complaints",
              ].map((header) => (
                <div key={header} className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {header}
                </div>
              ))}
            </div>

            {heatmapRows.map((row) => (
              <div key={row.branch} className="grid grid-cols-7 gap-2 mb-2 items-center">
                <div className="text-xs font-black text-slate-700">{row.branch}</div>
                {[
                  row.attendance,
                  row.pass,
                  row.fee,
                  row.staff,
                  row.admissions,
                  row.complaints,
                ].map((value, index) => (
                  <div
                    key={`${row.branch}-${index}`}
                    className={`rounded-xl py-2 text-center text-xs font-black ${getHeatCellClass(value)}`}
                  >
                    {value}%
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
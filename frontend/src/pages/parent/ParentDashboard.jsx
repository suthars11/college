import React from "react";
import { parentData } from "../../data/ParentData";
import PerformanceChart from "../../components/Parent/PerformanceChart";
import Notifications from "../../components/Parent/Notifications";
import { useNavigate } from "react-router-dom";
import { Calendar, BookOpen, CreditCard, CheckCircle, TrendingUp } from "lucide-react";

export default function ParentDashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Attendance",
      value: parentData.attendance.percentage + "%",
      route: "/parent/attendance",
      color: "from-blue-600 to-blue-500", 
      icon: <CheckCircle className="w-12 h-12 opacity-20" />,
      trend: "+2% this week"
    },
    {
      title: "Homework",
      value: parentData.homework.pending,
      route: "/parent/homework",
      color: "from-blue-600 to-sky-500", 
      icon: <BookOpen className="w-12 h-12 opacity-20" />,
      trend: "8 due today"
    },
    {
      title: "Fees Due",
      value: "₹" + parentData.fees.due,
      route: "/parent/fees",
      color: "from-blue-500 to-cyan-500", 
      icon: <CreditCard className="w-12 h-12 opacity-20" />,
      trend: "Due in 5 days"
    },
    {
      title: "Upcoming Exams",
      value: parentData.exams.upcoming,
      route: "/parent/calendar",
      color: "from-blue-600 to-indigo-500", 
      icon: <Calendar className="w-12 h-12 opacity-20" />,
      trend: "Next in 3 days"
    }
  ];

  return (
    <div>
      {/* --- Header Section (Matched Image Style) --- */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium">Welcome back, Mr. Dev! Here's what's happening today.</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
          Thursday, March 26
        </div>
      </div>

      {/* --- Cards Grid (Image Style) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.route)}
            className={`relative overflow-hidden bg-gradient-to-br ${card.color} p-8 rounded-[1rem] shadow-xl hover:shadow-2xl transition-all cursor-pointer group`}
          >
            {/* Background Icon (Right Side like Image) */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 transition-transform group-hover:scale-110 duration-500">
              {card.icon}
            </div>

            <div className="relative z-10 text-white">
              <p className="text-sm font-bold opacity-80 uppercase tracking-wider">{card.title}</p>
              <h2 className="text-2xl font-black mt-2 mb-2 tracking-tighter">{card.value}</h2>
              
              <div className="flex items-center gap-1 text-xs font-bold opacity-90">
                <TrendingUp size={14} />
                <span>{card.trend}</span>
              </div>
            </div>

            {/* Subtle Overlay for Polish */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PerformanceChart />
        <Notifications />
      </div>
    </div>
  );
}
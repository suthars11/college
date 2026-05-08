import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import { TrendingUp, Target, Zap, Star, BookOpen, Award, CheckCircle2 } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

export default function PerformanceChart() {
  const [category, setCategory] = useState('exam');

  const performanceData = {
    exam: {
      labels: ["Math", "Sci", "Eng", "His", "Hindi"],
      values: [85, 92, 78, 88, 95],
      color: "#2563eb", // Blue
      bg: "rgba(37, 99, 235, 0.1)",
      avg: "87.6%",
      status: "Excellent",
      type: 'bar' // Bar chart for subjects
    },
    test: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
      values: [70, 85, 80, 95, 90],
      color: "#9333ea", // Purple
      bg: "rgba(147, 51, 234, 0.1)",
      avg: "84.0%",
      status: "Improving",
      type: 'line' // Line chart for progress
    },
    event: {
      labels: ["Sports", "Debate", "Art", "Music", "Drama"],
      values: [90, 65, 85, 0, 80], // 0 means not participated
      color: "#059669", // Green
      bg: "rgba(5, 150, 105, 0.1)",
      avg: "Participated in 4/5",
      status: "Active",
      type: 'bar'
    }
  };

  const current = performanceData[category];

  const data = {
    labels: current.labels,
    datasets: [
      {
        label: `${category.toUpperCase()} Score`,
        data: current.values,
        fill: true,
        borderColor: current.color,
        backgroundColor: current.type === 'line' 
          ? (context) => {
              const ctx = context.chart.ctx;
              const gradient = ctx.createLinearGradient(0, 0, 0, 300);
              gradient.addColorStop(0, current.bg);
              gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
              return gradient;
            }
          : current.color + "cc", // Subtle transparency for bars
        borderRadius: 8,
        tension: 0.4,
        borderWidth: current.type === 'line' ? 3 : 0,
        pointBackgroundColor: "#fff",
        pointBorderColor: current.color,
        pointRadius: 5,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      y: { beginAtZero: true, max: 100, grid: { color: "#f1f5f9" } },
      x: { grid: { display: false } }
    }
  };

  return (
    <div className="bg-white rounded-[1rem] shadow-sm border border-slate-100 p-8 hover:shadow-md transition-all h-full flex flex-col font-sans">
      
      {/* --- Header & Filter Tabs --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
        <div className="flex items-center">
          <div className="bg-blue-50 p-3 rounded-2xl mr-4 text-blue-600 shadow-sm shadow-blue-50">
            {category === 'exam' && <BookOpen size={24} />}
            {category === 'test' && <TrendingUp size={24} />}
            {category === 'event' && <Award size={24} />}
          </div>
          <div>
            <h3 className="font-black text-xl text-slate-800 tracking-tight leading-none mb-1">Performance Analytics</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">In-depth Student Tracking</p>
          </div>
        </div>

        {/* Filter Tabs (Same as your previous code) */}
        <div className="flex p-1.5 bg-slate-100 rounded-2xl w-full lg:w-auto">
          {['exam', 'test', 'event'].map((type) => (
            <button
              key={type}
              onClick={() => setCategory(type)}
              className={`flex-1 lg:flex-none px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                category === type 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* --- Stats Badges --- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100/50">
          <div className="flex items-center text-slate-400 mb-1">
            <Target size={14} className="mr-2" />
            <span className="text-[9px] font-black uppercase tracking-widest">Score / Activity</span>
          </div>
          <p className="text-xl font-black text-slate-800 tracking-tight">{current.avg}</p>
        </div>
        
        <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100/50">
          <div className="flex items-center text-slate-400 mb-1">
            <Zap size={14} className="mr-2" />
            <span className="text-[9px] font-black uppercase tracking-widest">Status</span>
          </div>
          <p className={`text-xl font-black tracking-tight ${category === 'event' ? 'text-emerald-600' : 'text-slate-800'}`}>
            {current.status}
          </p>
        </div>

        <div className="hidden sm:block p-4 rounded-3xl bg-slate-50 border border-slate-100/50">
          <div className="flex items-center text-slate-400 mb-1">
            <Star size={14} className="mr-2" />
            <span className="text-[9px] font-black uppercase tracking-widest">Class Rank</span>
          </div>
          <p className="text-xl font-black text-slate-800 tracking-tight">#04 / 45</p>
        </div>
      </div>

      {/* --- Chart Area (Switches between Bar and Line) --- */}
      <div className="flex-1 min-h-[300px] relative">
        {current.type === 'bar' ? (
          <Bar key={category} data={data} options={options} />
        ) : (
          <Line key={category} data={data} options={options} />
        )}
      </div>

      {/* --- Footer Note --- */}
      <div className="mt-6 flex items-center justify-center gap-2 py-3 bg-slate-50 rounded-2xl">
        <CheckCircle2 size={14} className="text-blue-500" />
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          Verified by Class Teacher • Updated {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { 
  CalendarCheck, XCircle, Clock, FileText, ArrowRight, 
  TrendingUp, CalendarRange, Users, AlertTriangle, CheckCircle2 
} from "lucide-react";

export default function ParentAttendance() {
  const [date, setDate] = useState(new Date());

  // --- All Your Data Combined ---
  const attendanceData = {
    presentDays: 5,
    absentDays: 3,
    totalDays: 8,
    percentage: 65, 
    // Calendar specific markers
    calendarMarkers: {
      "2026-03-01": "present",
      "2026-03-02": "present",
      "2026-03-03": "absent",
      "2026-03-04": "present",
      "2026-03-05": "leave",
    },
    leaveRequests: [
      { id: "SL-2026-011", type: "Medical", dates: "10 Mar - 11 Mar", days: 2, status: "Approved", reason: "Fever" },
      { id: "SL-2026-008", type: "Personal", dates: "24 Feb - 24 Feb", days: 1, status: "Approved", reason: "Family travel" },
      { id: "SL-2026-004", type: "Medical", dates: "27 Jan - 29 Jan", days: 3, status: "Pending", reason: "Viral infection" },
      { id: "SL-2026-018", type: "Personal", dates: "24 Feb - 24 Feb", days: 1, status: "Approved", reason: "Family travel" },
      { id: "SL-2026-034", type: "Medical", dates: "27 Jan - 29 Jan", days: 3, status: "Pending", reason: "Viral infection" },
    ]
  };

  const { percentage, presentDays, absentDays, totalDays, leaveRequests, calendarMarkers } = attendanceData;
  const isLowAttendance = percentage < 75;

  // --- Custom tiles par marks lagane ke liye function ---
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dateStr = date.toISOString().split('T')[0];
      if (calendarMarkers[dateStr] === 'present') return 'attendance-present';
      if (calendarMarkers[dateStr] === 'absent') return 'attendance-absent';
      if (calendarMarkers[dateStr] === 'leave') return 'attendance-leave';
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans bg-slate-50/50">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Attendance Dashboard</h1>
            <p className="text-lg text-slate-400 font-medium ">Comprehensive view of student consistency</p>
          </div>
        </div>
        
        {isLowAttendance && (
          <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 px-4 py-2 rounded-2xl animate-pulse">
            <AlertTriangle className="text-rose-500" size={20} />
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Alert: Low Attendance</span>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-6 rounded-[1rem] text-white shadow-blue-200 shadow-lg relative overflow-hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Total Days</p>
          <h3 className="text-3xl font-black mt-1">{totalDays}</h3>
          <Users className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" size={48} />
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-[1rem] text-white shadow-blue-100 shadow-lg relative overflow-hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Present Days</p>
          <h3 className="text-3xl font-black mt-1">{presentDays}</h3>
          <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" size={48} />
        </div>

        <div className="bg-gradient-to-br from-cyan-500 to-blue-400 p-6 rounded-[1rem] text-white shadow-cyan-100 shadow-lg relative overflow-hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Absent Days</p>
          <h3 className="text-3xl font-black mt-1">{absentDays}</h3>
          <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" size={48} />
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-6 rounded-[1rem] text-white shadow-indigo-100 shadow-lg relative overflow-hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Percentage </p>
          <h3 className="text-3xl font-black mt-1">{percentage}%</h3>
          <Clock className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" size={48} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Donut Chart Section */}
        <div className="lg:col-span-4 bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-black text-slate-800 mb-6">Attendance Overview</h3>
          <div className="relative flex justify-center mb-6">
             <div className="w-48 h-48 rounded-full border-[16px] border-emerald-500 border-t-rose-500 border-r-amber-500 flex items-center justify-center">
                <div className="text-center">
                    <span className="text-3xl font-black text-slate-800">{percentage}%</span>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Total</p>
                </div>
             </div>
          </div>
          <div className="space-y-3">
             <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Present</span>
                <span className="font-bold">85%</span>
             </div>
             <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500"></div> Absent</span>
                <span className="font-bold">12%</span>
             </div>
             <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Late</span>
                <span className="font-bold">3%</span>
             </div>
          </div>
        </div>

        {/* Leave Requests Table */}
        <div className="lg:col-span-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <div>
                <h3 className="text-lg font-black text-slate-800">Student Leave Requests</h3>
                <p className="text-xs text-slate-400">Review and track recent applications</p>
            </div>
            <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-[10px] uppercase tracking-widest text-slate-400 font-black">
                <tr>
                  <th className="px-6 py-4">Request ID</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Dates</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {leaveRequests.map((req, idx) => (
                  <tr key={idx} className="text-sm hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-700">{req.id}</td>
                    <td className="px-6 py-4 text-slate-500">{req.type}</td>
                    <td className="px-6 py-4 text-slate-500">{req.dates}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        req.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className=" gap-8">
        {/* Calendar Card */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-slate-200 p-8 hover:shadow-md transition-all">
          <style>{`
              .react-calendar { border: none !important; width: 100% !important; font-family: inherit; }
              .react-calendar__navigation button { color: #2563eb; font-weight: bold; font-size: 1.1rem; }
              .react-calendar__month-view__weekdays { text-transform: uppercase; font-weight: bold; font-size: 0.8rem; color: #94a3b8; margin-bottom: 1rem; }
              .react-calendar__tile { padding: 1.5rem 0.5rem !important; border-radius: 12px; font-weight: 600; transition: all 0.2s; position: relative; }
              .react-calendar__tile--now { background: #eff6ff !important; color: #2563eb !important; }
              .react-calendar__tile--active { background: #2563eb !important; color: white !important; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
              
              .attendance-present { color: #10b981 !important; }
              .attendance-present::after { content: ''; position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; background: #10b981; border-radius: 50%; }
              
              .attendance-absent { color: #ef4444 !important; }
              .attendance-absent::after { content: ''; position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; background: #ef4444; border-radius: 50%; }
              
              .attendance-leave { color: #f59e0b !important; }
              .attendance-leave::after { content: ''; position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; background: #f59e0b; border-radius: 50%; }
          `}</style>

          <Calendar
            onChange={setDate}
            value={date}
            tileClassName={tileClassName}
            className="mx-auto"
          />

          <div className="flex bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-row space-around gap-4">
            <h3 className="font-bold text-slate-800">Legend</h3>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs font-bold text-slate-600">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs font-bold text-slate-600">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400"></div>
              <span className="text-xs font-bold text-slate-600">Leave</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}








// import React from "react";
// import { parentData } from "../../data/ParentData";
// import {
//   CalendarCheck,
//   XCircle,
//   Clock,
//   FileText,
//   ArrowRight,
//   TrendingUp,
//   CalendarRange
// } from "lucide-react";

// export default function ParentAttendance() {
//   const { percentage, presentDays, absentDays } = parentData.attendance;
//   const leaveDays = 2;
//   const totalDays = presentDays + absentDays + leaveDays;

//   return (
//     <div className="max-w-7xl mx-auto pb-10 font-sans">
//       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
//         <div className="flex items-center gap-4">
//           <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-100 text-white text-center">
//             <CalendarCheck size={28} />
//           </div>
//           <div>
//             <h1 className="text-3xl font-black text-slate-800 tracking-tight">Attendance</h1>
//             <p className="text-sm text-slate-400 font-medium italic">Track daily presence and academic consistency</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-2 bg-white border border-slate-100 px-4 py-2 rounded-2xl shadow-sm">
//           <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
//           <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live: March 2026</span>
//         </div>
//       </div>

//       {/* --- Top 3 Stats Cards (No Left Border) --- */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         {/* Total Days Card */}
//         <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-all">
//           <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
//             <CalendarRange size={24} />
//           </div>
//           <div>
//             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Working</p>
//             <h3 className="text-3xl font-black text-slate-800">{totalDays} Days</h3>
//           </div>
//         </div>

//         {/* Leave Card */}
//         <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-all">
//           <div className="bg-amber-50 p-4 rounded-2xl text-amber-600">
//             <Clock size={24} />
//           </div>
//           <div>
//             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical/Leave</p>
//             <h3 className="text-3xl font-black text-slate-800">{leaveDays} Days</h3>
//           </div>
//         </div>

//         {/* Absent Card */}
//         <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-all">
//           <div className="bg-rose-50 p-4 rounded-2xl text-rose-600">
//             <XCircle size={24} />
//           </div>
//           <div>
//             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-rose-400">Absent Total</p>
//             <h3 className="text-3xl font-black text-slate-800">{absentDays} Days</h3>
//           </div>
//         </div>
//       </div>

//       {/* --- Middle Section: Blue Circle Graph & Report Card --- */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

//         {/* Circular Graph Section (Clean Background) */}
//         <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">

//           {/* SVG Circular Progress - Now Blue-600 */}
//           <div className="relative w-56 h-56 flex items-center justify-center shrink-0">
//             <svg className="w-full h-full transform -rotate-90">
//               <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-slate-100" />
//               <circle
//                 cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent"
//                 strokeDasharray={628}
//                 strokeDashoffset={628 - (628 * percentage) / 100}
//                 strokeLinecap="round"
//                 className="text-blue-600 transition-all duration-1000 ease-in-out"
//               />
//             </svg>
//             <div className="absolute flex flex-col items-center">
//               <span className="text-5xl font-black text-slate-800 tracking-tighter">{percentage}%</span>
//               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic text-center">Presence Rate</span>
//             </div>
//           </div>

//           {/* Analysis Text */}
//           <div className="flex-1 space-y-4 relative z-10 text-center md:text-left">
//             <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
//               <TrendingUp size={14} /> Academic Performance
//             </div>
//             <h2 className="text-2xl font-black text-slate-800 leading-tight">Consistency Tracker</h2>
//             <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">
//               Regular attendance is directly linked to better grades. Your child is maintaining a professional consistency level.
//             </p>

//             <div className="flex justify-center md:justify-start gap-4 pt-2">
//               <div className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-full bg-blue-600"></div>
//                 <span className="text-[10px] font-black text-slate-500 uppercase">Present</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-full bg-slate-200"></div>
//                 <span className="text-[10px] font-black text-slate-500 uppercase">Total Days</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Monthly Report Action Card */}
//         <div className="lg:col-span-4 h-full">
//           <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 h-full relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
//             {/* Subtle Blue glow in corner */}
//             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl opacity-50 group-hover:bg-blue-100 transition-colors"></div>

//             <div className="relative z-10">
//               {/* Icon with Blue-50 background */}
//               <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 border border-blue-100 text-blue-600">
//                 <FileText size={28} />
//               </div>

//               {/* Text in Slate-800 and Slate-400 */}
//               <h3 className="text-2xl font-black mb-4 leading-tight text-slate-800">
//                 Monthly Report
//               </h3>
//               <p className="text-slate-400 text-sm font-medium leading-relaxed">
//                 Get a detailed PDF breakdown of daily logs and school leave history for the current session.
//               </p>
//             </div>

//             {/* Button in Blue-600 */}
//             <button className="relative z-10 mt-10 group w-full bg-blue-600 text-white font-black text-[10px] uppercase tracking-[0.2em] py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95">
//               View Full Report
//               <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


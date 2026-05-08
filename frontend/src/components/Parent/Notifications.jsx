import React, { useState } from 'react';
import { parentData } from "../../data/ParentData";
import { Bell, BookOpen, FileText, Calendar, ChevronRight, Filter } from 'lucide-react';

export default function Notifications() {
  // Filter state
  const [filterType, setFilterType] = useState('all');

  // Dummy data with explicit categories for filtering
  const dummyNotices = [
    { id: 1, title: "Quarterly Parent-Teacher Meeting scheduled for next Saturday.", time: "2h ago", type: "academic" },
    { id: 2, title: "Final Exam datesheets have been uploaded to the portal.", time: "5h ago", type: "exam" },
    { id: 3, title: "Annual Sports Day registration is now open for all grades.", time: "1d ago", type: "event" },
    { id: 4, title: "New Syllabus for Mathematics has been released.", time: "2d ago", type: "academic" },
    { id: 5, title: "Results for the Monthly Test are now available.", time: "3d ago", type: "exam" }
  ];

  // Logic: Agar parentData hai toh wo, warna dummy data
  const baseNotices = parentData.notifications?.length > 0 
    ? parentData.notifications.map((n, i) => ({ 
        id: i, 
        title: n, 
        time: `${i + 1}h ago`, 
        type: i % 3 === 0 ? "academic" : i % 3 === 1 ? "exam" : "event" 
      })) 
    : dummyNotices;

  // Filter functionality
  const filteredNotices = filterType === 'all' 
    ? baseNotices 
    : baseNotices.filter(notice => notice.type === filterType);

  const getIcon = (type) => {
    switch (type) {
      case "academic": return { icon: <BookOpen className="w-5 h-5" />, color: "bg-blue-100 text-blue-600", label: "Academic" };
      case "exam": return { icon: <FileText className="w-5 h-5" />, color: "bg-purple-100 text-purple-600", label: "Exam" };
      case "event": return { icon: <Calendar className="w-5 h-5" />, color: "bg-green-100 text-green-600", label: "Event" };
      default: return { icon: <Bell className="w-5 h-5" />, color: "bg-gray-100 text-gray-600", label: "Notice" };
    }
  };

  return (
    <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 p-8 hover:shadow-md transition-shadow h-full flex flex-col font-sans">
      
      {/* Header Section with Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center">
          <div className="bg-blue-50 p-2 rounded-lg mr-3">
            <Bell className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-bold text-xl text-slate-800 tracking-tight">Notice Board</h3>
        </div>

        {/* Admin style Filter Dropdown */}
        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
          <Filter className="w-4 h-4 text-slate-400 mr-2" />
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-transparent text-sm font-semibold text-slate-600 outline-none cursor-pointer pr-2"
          >
            <option value="all">All Notices</option>
            <option value="academic">Academic</option>
            <option value="exam">Exams</option>
            <option value="event">Events</option>
          </select>
        </div>
      </div>

      {/* List Section */}
      <div className="space-y-4 overflow-y-auto pr-2 no-scrollbar flex-1 max-h-[420px]">
        {filteredNotices.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <div className="bg-slate-50 p-4 rounded-full mb-4">
              <Bell className="w-10 h-10 opacity-20" />
            </div>
            <p className="text-sm font-medium italic">No notices found in this category</p>
          </div>
        ) : (
          filteredNotices.map((item) => {
            const style = getIcon(item.type);
            return (
              <div 
                key={item.id} 
                className="group p-4 bg-slate-50/50 rounded-2xl hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  {/* Category Icon */}
                  <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-3 ${style.color}`}>
                    {style.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {style.label}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400">
                        {item.time}
                      </span>
                    </div>
                    <h5 className="text-[14px] font-semibold text-slate-700 group-hover:text-blue-600 transition-colors leading-relaxed">
                      {item.title}
                    </h5>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
        <span className="text-xs text-slate-400 font-medium">
          Showing {filteredNotices.length} {filterType !== 'all' ? filterType : ''} updates
        </span>
        <button className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center group">
          View All <ChevronRight className="w-3 h-3 ml-0.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
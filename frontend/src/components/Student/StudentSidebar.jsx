import React, { useState } from 'react';
import { 
  Home, BookOpen, Calendar, Award, Clock, Bus, Ticket, Eye, 
  MessageSquare, Settings, LogOut, GraduationCap, ChevronLeft, 
  ChevronRight, X, TrendingUp, Activity, Target, Trophy, Star,
  BarChart, PieChart, Zap, Heart, FileText, Bell, Video,
  Download, Upload, Users, HeartPulse, IdCard, AlertCircle
} from 'lucide-react';

const StudentSidebar = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  mobileSidebarOpen, 
  setMobileSidebarOpen,
  location,
  navigate,
  studentData,
  handleLogout
}) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', path: '/student/dashboard', color: 'from-indigo-500 to-purple-500', description: 'Overview' },
    { icon: Calendar, label: 'Attendance', path: '/student/attendance', color: 'from-emerald-500 to-teal-500', description: 'Track attendance' },
    { icon: Award, label: 'Results', path: '/student/results', color: 'from-amber-500 to-orange-500', description: 'View results' },
    { icon: BookOpen, label: 'Homework', path: '/student/homework', color: 'from-sky-500 to-blue-500', description: 'Submit homework' },
    { icon: Clock, label: 'Timetable', path: '/student/timetable', color: 'from-purple-500 to-pink-500', description: 'Class schedule' },
    { icon: Target, label: 'Exams', path: '/student/exams', color: 'from-rose-500 to-pink-500', description: 'Exam schedule' },
    { icon: FileText, label: 'Marksheet', path: '/student/marksheet', color: 'from-teal-500 to-green-500', description: 'Download marksheet' },
    { icon: Bus, label: 'Bus Info', path: '/student/bus-timing', color: 'from-cyan-500 to-blue-500', description: 'Bus schedule' },
    { icon: Download, label: 'Study Material', path: '/student/study-material', color: 'from-indigo-500 to-purple-500', description: 'Download notes' },
    { icon: Heart, label: 'Leave', path: '/student/leave', color: 'from-rose-500 to-pink-500', description: 'Apply leave' },
    { icon: BarChart, label: 'Performance', path: '/student/performance', color: 'from-violet-500 to-purple-500', description: 'Performance analytics' },
    { icon: Users, label: 'Events', path: '/student/events', color: 'from-amber-500 to-orange-500', description: 'School events' },
    { icon: IdCard, label: 'ID Card', path: '/student/id-card', color: 'from-sky-500 to-blue-500', description: 'View ID card' },
    { icon: Ticket, label: 'Admit Card', path: '/student/admit-card', color: 'from-fuchsia-500 to-pink-500', description: 'Exam admit card' },
    { icon: HeartPulse, label: 'Health', path: '/student/health-checkup', color: 'from-emerald-500 to-teal-500', description: 'Health records' },
    { icon: MessageSquare, label: 'Support', path: '/student/support-ticket', color: 'from-orange-500 to-amber-500', description: 'Get help' },
    { icon: Settings, label: 'Settings', path: '/student/settings', color: 'from-gray-500 to-slate-500', description: 'Account settings' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 shadow-2xl z-50 transition-all duration-300 ease-in-out flex flex-col
        ${sidebarOpen ? 'w-64' : 'w-20'}
        hidden lg:flex
      `}>
        {/* Logo Section */}
        <div className={`p-5 border-b border-white/10 flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <span className="font-bold text-xl text-white">EduFlow</span>
                <p className="text-xs text-white/60">Student Portal</p>
              </div>
            )}
          </div>
          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-white/70" />
            </button>
          )}
        </div>

        {/* User Profile */}
        {sidebarOpen && (
          <div className="p-4 mx-3 mt-4 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-2xl border border-white/20 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg ring-2 ring-white/30">
                {studentData?.name?.charAt(0) || 'S'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white text-sm truncate">{studentData?.name || 'Student'}</p>
                <p className="text-xs text-white/70 truncate">{studentData?.class || 'Class'}</p>
                <p className="text-xs text-white/50">Roll: {studentData?.rollNo || '--'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {sidebarItems.map((item, idx) => {
            const active = isActive(item.path);
            return (
              <button
                key={idx}
                onMouseEnter={() => setHoveredItem(idx)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => navigate(item.path)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative
                  ${sidebarOpen ? 'justify-start' : 'justify-center'}
                  ${active 
                    ? `bg-gradient-to-r ${item.color} text-white shadow-md` 
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <item.icon className={`w-5 h-5 ${active ? 'drop-shadow-sm' : ''}`} />
                {sidebarOpen && (
                  <span className="text-sm font-medium truncate">{item.label}</span>
                )}
                {!sidebarOpen && hoveredItem === idx && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-lg">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-3 border-t border-white/10 mb-2">
          <button
            onClick={handleLogout}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
              ${sidebarOpen ? 'justify-start' : 'justify-center'}
              bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 border border-red-500/30
            `}
          >
            <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
            {!sidebarOpen && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                Logout
              </div>
            )}
          </button>
        </div>

        {/* Collapse/Expand Button */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="absolute -right-3 top-20 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all"
          >
            <ChevronRight className="w-3 h-3 text-gray-600" />
          </button>
        )}
      </aside>

      {/* Mobile Sidebar */}
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 z-50 shadow-2xl flex flex-col animate-slide-in-left">
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-xl text-white">EduFlow</span>
                  <p className="text-xs text-white/60">Student Portal</p>
                </div>
              </div>
              <button onClick={() => setMobileSidebarOpen(false)} className="p-2 rounded-lg hover:bg-white/10">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-4 mx-3 mt-4 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-lg">
                  {studentData?.name?.charAt(0) || 'S'}
                </div>
                <div>
                  <p className="font-semibold text-white">{studentData?.name || 'Student'}</p>
                  <p className="text-xs text-white/70">{studentData?.class || 'Class'}</p>
                  <p className="text-xs text-white/50">Roll: {studentData?.rollNo || '--'}</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
              {sidebarItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    navigate(item.path);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                    ${isActive(item.path) ? `bg-gradient-to-r ${item.color} text-white` : 'text-white/70 hover:bg-white/10 hover:text-white'}
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-3 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default StudentSidebar;
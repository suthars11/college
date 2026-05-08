import React from 'react';
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  CreditCard,
  CheckCircle,
  User,
  LogOut,
  Menu,
  Home,
  School,
  ChevronDown,
  Bell,
  Shield,
  Award,
  TrendingUp,
  Receipt,
  FileText,
  MessageSquare,
  Heart,
  IdCard,
  Sparkles,
  Users
} from 'lucide-react';
import { FaUserNurse, FaUserShield } from 'react-icons/fa';
import { MdDescription } from 'react-icons/md';

export default function ParentSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Logout Logic
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login'); // Apne login route ke hisab se change karein
  };

  const menuItems = [
    { label: "Dashboard", path: "/parent/dashboard", icon: LayoutDashboard },
    { label: "Attendance", path: "/parent/attendance", icon: CheckCircle },
    { label: "Homework", path: "/parent/homework", icon: BookOpen },
    { label: "Exam & Results", path: "/parent/exam", icon: Award },
    { label: "AI Insights", path: "/parent/ai-insights", icon: Sparkles },
    { label: "Fee Status", path: "/parent/fee-status", icon: Receipt },
    { label: "Pay Fee", path: "/parent/pay-fee", icon: CreditCard },
    { label: "Notices", path: "/parent/notices", icon: Bell },
    { label: "Community", path: "/parent/community", icon: Users },
    { label: "Meetings", path: "/parent/meetings", icon: Calendar },
    { label: "ID Card", path: "/parent/id-card", icon: IdCard },
    { label: "Health Records", path: "/parent/health", icon: Heart },
    { label: "Student Profile", path: "/parent/profile", icon: User },
    { label: "Driver Details", path: "/parent/driver", icon: Calendar },
    { label: "Ticket System", path: "/parent", icon: MessageSquare },
    { label: "School Nurse", path: "/parent", icon: FaUserNurse },
    { label: "Term & Condition", path: "/parent/term", icon: FaUserShield },
    { label: "Privacy & Policy", path: "/parent/policy", icon: MdDescription },
    { label: "Back to Home", path: "/", icon: Home },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className={`h-screen transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 flex flex-col font-sans`}
    >
      {/* --- Logo Section --- */}
      <div className="flex items-center justify-between px-5 h-20 border-b border-gray-100">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-blue-50">
            <School className="text-blue-600" size={28} />
          </div>
          {isOpen && (
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-[#1e293b] whitespace-nowrap tracking-tight">
                EduAI
              </h1>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-[-4px]">
                Parent Portal
              </span>
            </div>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-500 hover:bg-gray-50 p-1.5 rounded-lg transition-colors"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* --- Main Navigation --- */}
      <nav className="flex-1 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => {
          const Active = isActive(item.path);
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between group px-5 py-4 transition-all relative ${Active
                  ? 'bg-[#eff6ff] text-blue-600'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
            >
              <div className="flex items-center">
                <Icon
                  size={22}
                  className={`${Active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`}
                />
                {isOpen && (
                  <span className="ml-4 font-medium text-[15px] tracking-wide whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </div>

              {/* Active Indicator Bar */}
              {Active && (
                <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-blue-600 h-full shadow-[0_0_8px_rgba(37,99,235,0.5)]" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* --- Logout Footer --- */}
      <div className="border-t border-gray-100 p-2">
  <div
    onClick={handleLogout}
    className={`flex items-center p-4 rounded-xl text-[#ef4444] hover:bg-red-100 transition-all duration-100 cursor-pointer ${
      !isOpen ? 'justify-center' : 'justify-around'
    }`}
  >
    {isOpen && (
      <span className="font-bold text-sm ">LogOut</span>
    )}
    <LogOut size={20} className="shrink-0" />
  </div>
</div>
    </div>
  );
}
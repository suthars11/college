// components/Layout/Sidebar.jsx
import { useState } from 'react';
import { NavLink, useLocation, matchPath } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  UserCheck,
  Briefcase,
  FileText,
  GraduationCap,
  Megaphone,
  MessageSquare,
  Calendar,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import LogoutModal from '../common/LogoutModal';
import { teacherLogout } from '../../features/auth/teacherAuthSlice';
import { selectTeacherLoading } from '../../features/auth/teacherAuthSlice';
import { useSelector } from 'react-redux';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const isLoggingOut = useSelector(selectTeacherLoading);

  const menuItems = [
    {
      path: '/teacher/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      matches: ['/teacher/dashboard'],
      end: true,
    },
    {
      path: '/teacher/my-classes',
      icon: BookOpen,
      label: 'My Classes',
      matches: ['/teacher/my-classes', '/teacher/class/:id'],
    },
    {
      path: '/teacher/students',
      icon: Users,
      label: 'Students',
      matches: ['/teacher/students', '/teacher/student/:id'],
    },
    {
      path: '/teacher/attendance',
      icon: UserCheck,
      label: 'Attendance',
      matches: ['/teacher/attendance'],
    },
    {
      path: '/teacher/leave',
      icon: Briefcase,
      label: 'Student Leave',
      matches: ['/teacher/leave'],
    },
    {
      path: '/teacher/assignments',
      icon: FileText,
      label: 'Assignments',
      matches: ['/teacher/assignments', '/teacher/assignments/:id/submissions'],
    },
    {
      path: '/teacher/exams-grades',
      icon: GraduationCap,
      label: 'Exams & Grades',
      matches: ['/teacher/exams-grades'],
    },
    {
      path: '/teacher/announcements',
      icon: Megaphone,
      label: 'Announcements',
      matches: ['/teacher/announcements'],
    },
    {
      path: '/teacher/messages',
      icon: MessageSquare,
      label: 'Messages',
      matches: ['/teacher/messages'],
    },
    {
      path: '/teacher/calendar',
      icon: Calendar,
      label: 'Calendar',
      matches: ['/teacher/calendar'],
    },
    {
      path: '/teacher/profile',
      icon: User,
      label: 'Profile',
      matches: ['/teacher/profile'],
    },
    {
      path: '/teacher/settings',
      icon: Settings,
      label: 'Settings',
      matches: ['/teacher/settings'],
    },
  ];

  const isMenuItemActive = (item) =>
    item.matches.some((pattern) =>
      matchPath(
        { path: pattern, end: pattern === '/teacher/dashboard' || item.end === true },
        location.pathname
      )
    );

  return (
    <>
      <aside
        className={`relative h-screen transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'
          } bg-white border-r border-slate-200 shadow-sm`}
      >
        <div className="h-full flex flex-col">
          {/* Logo / Brand */}
          <div className="border-b border-slate-200 p-4">
            <h1 className={`text-xl font-bold ${collapsed ? 'hidden' : 'block'} text-blue-700`}>
              Teacher Portal
            </h1>
            {!collapsed && <p className="mt-1 text-xs text-slate-500">Academic Workspace</p>}
            {collapsed && <BookOpen className="mx-auto h-8 w-8 text-blue-600" />}
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto py-4">
            {menuItems.map((item) => {
              const isActive = isMenuItemActive(item);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={`
                    mx-2 my-1 flex items-center rounded-xl px-4 py-3 text-sm font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-100'
                      : 'text-slate-700 hover:bg-slate-50'
                    }
                    ${collapsed ? 'justify-center' : 'space-x-3'}
                  `}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              );
            })}

            {/* Logout Button — opens modal */}
            <button
              onClick={() => setShowLogoutModal(true)}
              className={`w-full flex items-center px-4 py-3 my-1 mx-2 rounded-xl
                text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200
                text-sm font-medium
                ${collapsed ? 'justify-center' : 'space-x-3'}`}
              style={{ width: collapsed ? 'calc(100% - 16px)' : 'calc(100% - 16px)' }}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {!collapsed && <span>Logout</span>}
            </button>
          </nav>

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-3 top-20 border border-slate-200 bg-white text-slate-600
              rounded-full p-1 shadow-md hover:shadow-lg transition-shadow"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Logout Modal — rendered outside aside to avoid clipping */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        isLoggingOut={isLoggingOut.logout}
        logout={teacherLogout}
      />
    </>
  );
};

export default Sidebar;
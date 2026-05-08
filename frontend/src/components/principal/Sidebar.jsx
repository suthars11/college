import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  FileText,
  UserCheck,
  MessageSquare,
  BarChart3,
  AlertCircle,
  User,
  LogOut,
  Menu,
  X,
  School,
  ChevronDown,
  Settings,
  CreditCard,
  Calendar,
  GraduationCap
} from 'lucide-react';

const PrincipalSidebar = ({ handleLogout }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({
    students: false,
    admissions: false,
    academic: false,
    attendance: false,
    examinations: false,
    fees: false,
    teachers: false,
    communication: false,
    reports: false,
    settings: false
  });
  const location = useLocation();

  // Menu structure with sub-items
  const menuStructure = [
    { label: 'Dashboard', path: '/principal/dashboard', icon: LayoutDashboard, id: 'dashboard' },
    {
      label: 'Students',
      icon: Users,
      id: 'students',
      children: [
        { label: 'All Students', path: '/principal/students' },
        { label: 'ID Card Generation', path: '/principal/admissions/id-cards' }
      ]
    },
    {
      label: 'Admissions',
      icon: GraduationCap,
      id: 'admissions',
      children: [
        { label: 'New Admission', path: '/principal/admissions/new' },
         { label: "Admission Request", path: "/principal/admissions/request" },
        { label: 'Admission List', path: '/principal/admissions/list' },
        { label: 'Cancel Admission', path: '/principal/admissions/cancel' },
        { label: 'Transfer / TC', path: '/principal/admissions/transfer' }
      ]
    },
    {
      label: 'Academic',
      icon: BookOpen,
      id: 'academic',
      children: [
        { label: 'Classes & Sections', path: '/principal/academic/classes' },
        { label: 'Subjects', path: '/principal/academic/subjects' },
        { label: 'Timetable', path: '/principal/academic/timetable' }
      ]
    },
    {
      label: 'Attendance',
      icon: ClipboardList,
      id: 'attendance',
      children: [
        { label: 'Mark Staff Attendance', path: '/principal/attendance/mark' },
        { label: 'Attendance Reports', path: '/principal/attendance/report' }
      ]
    },
    {
      label: 'Examinations',
      icon: FileText,
      id: 'examinations',
      children: [
        { label: 'Create Exam', path: '/principal/examinations/create' },
        { label: 'Marks Entry', path: '/principal/examinations/marks-entry' },
        { label: 'Results', path: '/principal/examinations/results' },
        { label: 'Marksheet Generation', path: '/principal/examinations/marksheet' },
        { label: 'Admit Card', path: '/principal/examinations/admit-card' }
      ]
    },
    {
      label: 'Fees',
      icon: CreditCard,
      id: 'fees',
      children: [
        { label: 'Fee Structure', path: '/principal/fees/structure' },
        { label: 'Fee Collection', path: '/principal/fees/collection' },
        { label: 'Due Reports', path: '/principal/fees/due-reports' },
        { label: 'Transactions', path: '/principal/fees/transactions' }
      ]
    },
    {
      label: 'Teachers',
      icon: UserCheck,
      id: 'teachers',
      children: [
        { label: 'All Teachers', path: '/principal/teachers/all' },
        { label: 'Assign Subjects', path: '/principal/teachers/assign-subjects' },
        { label: 'Schedule', path: '/principal/teachers/schedule' }
      ]
    },
    {
      label: 'Communication',
      icon: MessageSquare,
      id: 'communication',
      children: [
        { label: 'Notices', path: '/principal/communication/notices' },
        { label: 'Events', path: '/principal/communication/events' },
        { label: 'Meeting Schedule', path: '/principal/communication/meetings' }
      ]
    },
    {
      label: 'Reports',
      icon: BarChart3,
      id: 'reports',
      children: [
        { label: 'Academic Reports', path: '/principal/reports/academic' },
        { label: 'Financial Reports', path: '/principal/reports/financial' }
      ]
    },
    {
      label: 'Settings',
      icon: Settings,
      id: 'settings',
      children: [
        { label: 'Academic Year', path: '/principal/settings/academic-year' },
        { label: 'Promotion Settings', path: '/principal/settings/promotion' }
      ]
    }
  ];

  const toggleMenu = (menuId) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  };

  const isActive = (path) => location.pathname === path;
  const isParentActive = (children) => children?.some(child => isActive(child.path));

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-5 left-5 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen transition-all duration-300 z-40 ${isOpen ? 'w-64' : 'w-20'
          } bg-gradient-to-b from-blue-600 to-blue-700 flex flex-col font-sans
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between px-5 h-20 border-b border-blue-500">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-white">
              <School className="text-blue-600" size={24} />
            </div>
            {isOpen && (
              <h1 className="text-lg font-bold text-white whitespace-nowrap tracking-tight">
                Principal
              </h1>
            )}
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden md:block text-blue-100 hover:bg-blue-500 p-1.5 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 mt-2 overflow-y-auto no-scrollbar px-3">
          {menuStructure.map((item) => {
            const hasChildren = !!item.children;
            const isExpanded = expandedMenus[item.id];
            const Active = isActive(item.path);
            const parentActive = hasChildren && isParentActive(item.children);
            const Icon = item.icon;

            return (
              <div key={item.id}>
                {/* Parent Menu Item */}
                {hasChildren ? (
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={`w-full flex items-center justify-between gap-4 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${parentActive
                      ? 'bg-white text-blue-600 shadow-lg'
                      : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                      }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Icon size={20} className="flex-shrink-0" />
                      {isOpen && (
                        <span className="font-medium text-[14px] whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                    </div>
                    {isOpen && (
                      <ChevronDown
                        size={18}
                        className={`flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${Active
                      ? 'bg-white text-blue-600 shadow-lg'
                      : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                      }`}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    {isOpen && (
                      <span className="font-medium text-[14px] whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </Link>
                )}

                {/* Child Menu Items */}
                {hasChildren && isExpanded && isOpen && (
                  <div className="ml-4 mb-2 border-l-2 border-blue-400 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${isActive(child.path)
                          ? 'bg-white text-blue-600 font-semibold'
                          : 'text-blue-200 hover:text-white hover:bg-blue-500'
                          }`}
                      >
                        <span className="w-2 h-2 rounded-full mr-3 ${isActive(child.path) ? 'bg-blue-600' : 'bg-blue-300'}" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Profile & Logout Section */}
        <div className="border-t border-blue-500 p-4 space-y-2">
          <Link
            to="/principal/profile"
            className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${isActive('/principal/profile')
              ? 'bg-white text-blue-600'
              : 'text-blue-100 hover:bg-blue-500 hover:text-white'
              }`}
          >
            <User size={20} />
            {isOpen && <span className="font-medium text-[14px]">Profile</span>}
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-500 hover:text-white transition-all duration-200"
          >
            <LogOut size={20} />
            {isOpen && <span className="font-medium text-[14px]">Logout</span>}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default PrincipalSidebar;

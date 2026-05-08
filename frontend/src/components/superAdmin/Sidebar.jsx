import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  School,
  UserPlus,
  LifeBuoy,
  Settings,
  User,
  LogOut,
  Menu,
  ChevronDown,
  Home,
  Banknote,
  BookOpen,
  GraduationCap,
  ClipboardList,
  Layers,
  Book,
  FileText,
  Percent,
  CheckCircle,
  Wallet,
  Receipt,
  Gavel,
  Library,
  GitBranch,
  Users,
  ArrowLeftRight,
  CalendarCheck,
  BarChart2,
  TrendingUp,
  BrainCircuit,
  FileBarChart,
  DollarSign,
  UserCheck,
  Megaphone,
  Radio,
  AlertTriangle,
  CalendarDays,
  ShieldAlert,
  BookMarked,
  TicketCheck,
  GitMerge,
  ListFilter,
  Bell,
  BellRing,
  BadgeAlert,
  ScrollText,
  ScanSearch,
  FileClock,
  Briefcase,
  Award,
  ClipboardCheck,
  HandCoins,
  PiggyBank,
  BadgeDollarSign,
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logoutSuperAdmin } from '../../features/auth/superAuthSlice.js';

const Sidebar = ({ isOpen, setIsOpen, isMobileOpen, setMobileOpen }) => {
  const [openSections, setOpenSections] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutSuperAdmin()).unwrap()
      .then(() => navigate('/organization/login'))
      .catch(() => navigate('/organization/login'));
  };

  const toggleSection = (label) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const menuItems = [
    { label: 'Dashboard', path: '/superadmin/dashboard', icon: LayoutDashboard },
    { label: 'All Schools', path: '/superadmin/all-school', icon: School },
    { label: 'School Request', path: '/superadmin/school-requests', icon: UserPlus },

    // ── Academic ──────────────────────────────────────────────
    {
      label: 'Academic',
      icon: GraduationCap,
      children: [
        { label: 'Classes', path: '/superadmin/academic/classes', icon: Layers },
        { label: 'Subjects', path: '/superadmin/academic/subjects', icon: Book },
        { label: 'Academic Config', path: '/superadmin/academic/config', icon: Settings },
      ],
    },

    // ── Exam ──────────────────────────────────────────────────
    {
      label: 'Exam',
      icon: ClipboardList,
      children: [
        { label: 'Exam Structure', path: '/superadmin/exam/structure', icon: FileText },
        { label: 'Exam Schedule', path: '/superadmin/exam/schedule', icon: Percent },
        { label: 'Exam Config', path: '/superadmin/exam/config', icon: CheckCircle },
      ],
    },

    // ── Finance ───────────────────────────────────────────────
    {
      label: 'Finance',
      icon: Banknote,
      children: [
        { label: 'Fees Structure', path: '/superadmin/finance/fees', icon: Receipt },
        { label: 'Revenue Overview', path: '/superadmin/finance/revenue', icon: DollarSign },
        { label: 'Fee Waivers', path: '/superadmin/finance/waivers', icon: HandCoins },
        { label: 'Pending Dues', path: '/superadmin/finance/dues', icon: PiggyBank },
        { label: 'Financial Analytics', path: '/superadmin/finance/analytics', icon: BadgeDollarSign },
      ],
    },

    // ── Staff Management ──────────────────────────────────────
    {
      label: 'Staff Management',
      icon: Users,
      children: [
        { label: 'All Staff', path: '/superadmin/staff/all', icon: Users },
        { label: 'Staff Transfers', path: '/superadmin/staff/transfers', icon: ArrowLeftRight },
        { label: 'Leave Approvals', path: '/superadmin/staff/leaves', icon: CalendarCheck },
        { label: 'Performance', path: '/superadmin/staff/performance', icon: Award },
      ],
    },

    // ── HRM ───────────────────────────────────────────────────
    {
      label: 'HRM',
      icon: Briefcase,
      children: [
        { label: 'Payroll Summary', path: '/superadmin/hrm/payroll', icon: Wallet },
        { label: 'Resignations', path: '/superadmin/hrm/resignations', icon: ClipboardCheck },
        { label: 'Benchmarking', path: '/superadmin/hrm/benchmarking', icon: UserCheck },
      ],
    },

    // ── Analytics ─────────────────────────────────────────────
    {
      label: 'Analytics',
      icon: BarChart2,
      children: [
        { label: 'Branch Comparison', path: '/superadmin/analytics/branch', icon: GitBranch },
        { label: 'Performance Trends', path: '/superadmin/analytics/trends', icon: TrendingUp },
        { label: 'AI Insights', path: '/superadmin/analytics/ai', icon: BrainCircuit },
        { label: 'Admission Trends', path: '/superadmin/analytics/admissions', icon: UserPlus },
      ],
    },

    // ── Reports ───────────────────────────────────────────────
    {
      label: 'Reports',
      icon: FileBarChart,
      children: [
        { label: 'Academic Reports', path: '/superadmin/reports/academic', icon: GraduationCap },
        { label: 'Financial Reports', path: '/superadmin/reports/financial', icon: Receipt },
        { label: 'Staff Reports', path: '/superadmin/reports/staff', icon: Users },
        { label: 'Export (PDF/Excel)', path: '/superadmin/reports/export', icon: FileText },
      ],
    },

    // ── Communication ─────────────────────────────────────────
    {
      label: 'Communication',
      icon: Megaphone,
      children: [
        { label: 'Broadcast Notices', path: '/superadmin/communication/broadcast', icon: Radio },
        { label: 'Policy Announcements', path: '/superadmin/communication/policy', icon: ScrollText },
        { label: 'Emergency Alerts', path: '/superadmin/communication/emergency', icon: AlertTriangle },
      ],
    },

    // ── Events & Policies ─────────────────────────────────────
    {
      label: 'Events & Policies',
      icon: CalendarDays,
      children: [
        { label: 'Global Events', path: '/superadmin/events/global', icon: CalendarDays },
        { label: 'Branch Events', path: '/superadmin/events/branch', icon: CalendarCheck },
        { label: 'Discipline Policy', path: '/superadmin/policies/discipline', icon: Gavel },
        { label: 'Attendance Rules', path: '/superadmin/policies/attendance', icon: ClipboardList },
        { label: 'Fee Rules', path: '/superadmin/policies/fees', icon: BookMarked },
      ],
    },

    // ── Ticket System ─────────────────────────────────────────
    {
      label: 'Ticket System',
      icon: TicketCheck,
      children: [
        { label: 'All Tickets', path: '/superadmin/tickets/all', icon: TicketCheck },
        { label: 'Escalations', path: '/superadmin/tickets/escalations', icon: GitMerge },
        { label: 'Priority Management', path: '/superadmin/tickets/priority', icon: ListFilter },
      ],
    },

    // ── Notifications ─────────────────────────────────────────
    {
      label: 'Notifications',
      icon: Bell,
      children: [
        { label: 'Global Alerts', path: '/superadmin/notifications/global', icon: BellRing },
        { label: 'Academic Alerts', path: '/superadmin/notifications/academic', icon: BadgeAlert },
        { label: 'Compliance Alerts', path: '/superadmin/notifications/compliance', icon: ShieldAlert },
      ],
    },

    // ── Compliance & Audit ────────────────────────────────────
    {
      label: 'Compliance & Audit',
      icon: ScanSearch,
      children: [
        { label: 'Audit Logs', path: '/superadmin/audit/logs', icon: FileClock },
        { label: 'Student Changes', path: '/superadmin/audit/students', icon: User },
        { label: 'Financial Anomalies', path: '/superadmin/audit/financial', icon: AlertTriangle },
      ],
    },

    // ── Static ────────────────────────────────────────────────
    { label: 'Board', path: '/superadmin/board', icon: BookOpen },
    { label: 'Support', path: '/superadmin/support', icon: LifeBuoy },
    { label: 'Settings', path: '/superadmin/settings', icon: Settings },
    { label: 'Profile', path: '/superadmin/profile', icon: User },
    { label: 'Back to Home', path: '/', icon: Home },
  ];

  const isActive = (path) => location.pathname === path;
  const isSectionActive = (children) =>
    children?.some((child) => location.pathname === child.path);

  return (
    <div
      className={`fixed top-0 left-0 h-screen transition-all duration-300 z-50 bg-white border-r border-gray-200 flex flex-col font-sans
        ${isOpen ? 'w-64' : 'w-20'} 
        /* MOBILE LOGIC: Slide out if not open, Slide in if isMobileOpen is true */
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} 
        /* DESKTOP LOGIC: Always show on large screens */
        lg:translate-x-0
      `}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between px-5 h-20 border-b border-gray-100">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center">
            <School className="text-blue-600" size={30} />
          </div>
          {isOpen && (
            <h1 className="text-xl font-bold text-[#1e293b] whitespace-nowrap tracking-tight">
              Super Admin
            </h1>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-500 hover:bg-gray-50 p-1.5 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        <button onClick={() => setMobileOpen(false)} className="lg:hidden text-gray-400">
          <LogOut size={20} className="rotate-180" />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 mt-4 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;

          // Collapsible section
          if (item.children) {
            const sectionActive = isSectionActive(item.children);
            const isExpanded = openSections[item.label];

            return (
              <div key={item.label}>
                <div
                  onClick={() => isOpen && toggleSection(item.label)}
                  className={`flex items-center justify-between group px-5 py-4 transition-all relative cursor-pointer ${sectionActive
                      ? 'bg-[#eff6ff] text-blue-600'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                    }`}
                >
                  <div className="flex items-center">
                    <Icon
                      size={22}
                      className={`${sectionActive
                          ? 'text-blue-600'
                          : 'text-gray-400 group-hover:text-gray-600'
                        }`}
                    />
                    {isOpen && (
                      <span className="ml-4 font-medium text-[15px] tracking-wide">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {isOpen && (
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''
                        }`}
                    />
                  )}
                  {sectionActive && (
                    <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-blue-600 h-full" />
                  )}
                </div>

                {/* Children */}
                {isOpen && isExpanded && (
                  <div className="bg-gray-50">
                    {item.children.map((child) => {
                      const childActive = isActive(child.path);
                      return (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center pl-12 pr-5 py-3 transition-all relative text-[14px] ${childActive
                              ? 'text-blue-600 bg-[#eff6ff] font-semibold'
                              : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                            }`}
                        >
                          <child.icon className="text-gray-400/70 h-4 mr-2" />
                          {child.label}
                          {childActive && (
                            <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-blue-600 h-full" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Regular item
          const Active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between group px-5 py-4 transition-all relative ${Active
                  ? 'bg-[#eff6ff] text-blue-600'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
            >
              <div className="flex items-center">
                <Icon
                  size={22}
                  className={`${Active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                    }`}
                />
                {isOpen && (
                  <span className="ml-4 font-medium text-[15px] tracking-wide">
                    {item.label}
                  </span>
                )}
              </div>
              {isOpen && item.children && (
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform ${openSections[item.label] ? 'rotate-180' : ''
                    }`}
                />
              )}
              {Active && (
                <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-blue-600 h-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout Footer */}
      <div className="border-t border-gray-100 p-2">
        <div
          onClick={handleLogout}
          className={`flex items-center p-4 rounded-lg text-[#ef4444] hover:bg-red-50 transition-colors cursor-pointer ${!isOpen ? 'justify-center' : ''
            }`}
        >
          <LogOut size={22} strokeWidth={2} />
          {isOpen && (
            <span className="ml-4 font-bold text-[15px]">Logout</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
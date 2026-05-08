import React, { useEffect } from 'react';
import {
    School,
    GraduationCap,
    BookMarked,
    UserPlus,
    Users,
    CheckSquare,
    CalendarDays,
    CalendarCheck,
    Bell,
    Settings,
    UserCircle2,
    LogOut,
    Menu,
    X,
    ChevronDown,
    LayoutDashboard,
    ClipboardList
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

// Sidebar items aligned with Document Sections 1.3, 3.1, and 4.8
const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },

    // 1.3 ACADEMIC STANDARDIZATION [cite: 37]
    {
        icon: GraduationCap,
        label: 'Academic',
        hasDropdown: true,
        dropdownItems: [
            { label: 'Add Lectures', path: '/admin/classes', icon: BookMarked },
            
        ]
    },

    // 3.1 STUDENT MANAGEMENT [cite: 259]
    {
        icon: UserPlus,
        label: 'Staff & Students',
        hasDropdown: true,
        dropdownItems: [
            { label: 'Add Teachers', path: '/admin/teachers', icon: UserPlus },
            { label: 'Manage Staff', path: '/admin/teachers/manage', icon: Users },
        ],
    },

    { icon: CheckSquare, label: 'Tasks', path: '/admin/tasks' },
    { icon: CalendarDays, label: 'Exam Schedule', path: '/admin/exam' },

    // 4.8 LEAVE SYSTEM [cite: 314]
    { icon: CalendarCheck, label: 'Leave Requests', path: '/admin/leaves' },

    { icon: Bell, label: 'Notice Board', path: '/admin/notice' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
    { icon: UserCircle2, label: 'My Profile', path: '/admin/profile' },
];

export default function Sidebar({
    sidebarOpen,
    setSidebarOpen,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    openDropdown,
    setOpenDropdown,
    handleLogout,
}) {
    const navigate = useNavigate();
    const location = useLocation();

    // Workable functionality: Close mobile menu after navigation 
    useEffect(() => {
        setMobileSidebarOpen(false);
    }, [location.pathname, setMobileSidebarOpen]);

    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* MOBILE BACKDROP  */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR CONTAINER */}
            <div className={`
                fixed top-0 left-0 h-full bg-white shadow-2xl z-50 transition-all duration-300 flex flex-col border-r border-slate-100
                ${sidebarOpen ? 'w-64' : 'w-20'}
                ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>

                {/* HEADER */}
                <div className="p-4 h-16 border-b border-slate-100 flex items-center justify-between">
                    {(sidebarOpen || mobileSidebarOpen) ? (
                        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                            <div className="bg-blue-600 p-1.5 rounded-lg">
                                <School className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-bold text-slate-800 text-lg tracking-tight">EduAI Admin</span>
                        </div>
                    ) : (
                        <div className="w-full flex justify-center">
                            <School className="w-8 h-8 text-blue-600" />
                        </div>
                    )}

                    {/* Mobile Close Toggle */}
                    <button
                        onClick={() => setMobileSidebarOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-red-50 lg:hidden text-slate-400 hover:text-red-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* NAVIGATION ITEMS [cite: 13, 258] */}
                <div className="flex-1 py-4 overflow-y-auto px-3 space-y-1">
                    {sidebarItems.map((item, index) => (
                        <div key={index}>
                            {item.hasDropdown ? (
                                <div>
                                    <button
                                        onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                                        className={`w-full flex items-center p-3 rounded-xl transition-all
                                            ${(sidebarOpen || mobileSidebarOpen) ? 'justify-start' : 'justify-center'}
                                            ${openDropdown === index ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}
                                        `}
                                    >
                                        <item.icon className={`w-5 h-5 ${(sidebarOpen || mobileSidebarOpen) ? 'mr-3' : ''}`} />
                                        {(sidebarOpen || mobileSidebarOpen) && (
                                            <>
                                                <span className="text-sm font-semibold flex-1 text-left">{item.label}</span>
                                                <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === index ? 'rotate-180' : ''}`} />
                                            </>
                                        )}
                                    </button>

                                    {openDropdown === index && (sidebarOpen || mobileSidebarOpen) && (
                                        <div className="ml-4 mt-1 space-y-1 border-l-2 border-slate-100 pl-4">
                                            {item.dropdownItems.map((sub, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => navigate(sub.path)}
                                                    className={`w-full flex items-center p-2.5 text-sm rounded-lg transition-colors
                                                        ${isActive(sub.path) ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-blue-500'}
                                                    `}
                                                >
                                                    <sub.icon className="w-4 h-4 mr-3 opacity-70" />
                                                    {sub.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <button
                                    onClick={() => navigate(item.path)}
                                    className={`w-full flex items-center p-3 rounded-xl transition-all
                                        ${(sidebarOpen || mobileSidebarOpen) ? 'justify-start' : 'justify-center'}
                                        ${isActive(item.path)
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                                            : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600'}
                                    `}
                                >
                                    <item.icon className={`w-5 h-5 ${(sidebarOpen || mobileSidebarOpen) ? 'mr-3' : ''}`} />
                                    {(sidebarOpen || mobileSidebarOpen) && (
                                        <span className="text-sm font-semibold">{item.label}</span>
                                    )}
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {/* LOGOUT [cite: 308] */}
                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={handleLogout}
                        className={`w-full flex items-center p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all
                            ${(sidebarOpen || mobileSidebarOpen) ? 'justify-start' : 'justify-center'}
                        `}
                    >
                        <LogOut className={`w-5 h-5 ${(sidebarOpen || mobileSidebarOpen) ? 'mr-3' : ''}`} />
                        {(sidebarOpen || mobileSidebarOpen) && <span className="text-sm font-bold">Logout</span>}
                    </button>
                </div>
            </div>
        </>
    );
}
// components/accountant/AccountantSidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, HandCoins, Users, TrendingDown,
    ClipboardList, Settings, FileBarChart, UserCircle,
    LogOut, X
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', path: '/accountant', icon: <LayoutDashboard size={20} /> },
    { name: 'Fee Entry', path: '/accountant/fees', icon: <HandCoins size={20} /> },
    { name: 'Student Dues', path: '/accountant/students', icon: <Users size={20} /> },
    { name: 'Fee Structure', path: '/accountant/structure', icon: <Settings size={20} /> },
    { name: 'Reports', path: '/accountant/reports', icon: <FileBarChart size={20} /> },
    { name: 'Payroll', path: '/accountant/payroll', icon: <ClipboardList size={20} /> },
    { name: 'Expenses', path: '/accountant/expenses', icon: <TrendingDown size={20} /> },
    { name: 'My HRM', path: '/accountant/hrm', icon: <UserCircle size={20} /> },
];

const AccountantSidebar = ({ isOpen, onClose, onLogout }) => {
    const location = useLocation();

    return (
        <aside className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-[#2563eb] text-white flex flex-col shadow-xl transition-transform duration-300 transform
            lg:translate-x-0 lg:static lg:inset-0
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
            <div className="p-6 flex items-center justify-between border-b border-blue-400/30">
                <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg text-[#2563eb] font-bold text-xl leading-none">Edu</div>
                    <span className="text-xl font-bold tracking-tight">Accountant</span>
                </div>
                <button onClick={onClose} className="lg:hidden text-white/70 hover:text-white">
                    <X size={24} />
                </button>
            </div>

            <nav className="flex-1 mt-6 px-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname === item.path
                                ? 'bg-white text-[#2563eb] shadow-lg font-bold'
                                : 'hover:bg-white/10 text-blue-50'
                            }`}
                    >
                        <span className="mr-3">{item.icon}</span>
                        <span className="text-sm">{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-blue-400/30">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center px-4 py-3 text-blue-100 hover:text-white transition-colors"
                >
                    <LogOut size={20} className="mr-3" />
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default AccountantSidebar;
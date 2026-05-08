// components/accountant/AccountantHeader.jsx
import React from 'react';
import { Bell, Menu } from 'lucide-react';

const AccountantHeader = ({ onMenuOpen, accountant }) => {
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const initials = accountant?.name
        ? accountant.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
        : 'A';

    return (
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 lg:px-10 shadow-sm z-10">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuOpen}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden"
                >
                    <Menu size={24} />
                </button>
                <div>
                    <h2 className="text-base md:text-xl font-bold text-slate-800 line-clamp-1">
                        {getGreeting()}, {accountant?.name || 'Accountant'}
                    </h2>
                    <p className="text-[10px] md:text-xs text-slate-500">{today}</p>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
                <div className="relative cursor-pointer text-slate-400 hover:text-[#2563eb] transition-colors">
                    <Bell size={22} />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] text-white w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                        3
                    </span>
                </div>

                <div className="flex items-center gap-2 md:gap-3 border-l pl-3 md:pl-6 border-slate-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs md:text-sm font-bold text-slate-800 leading-tight">
                            {accountant?.name || 'Accountant'}
                        </p>
                        <p className="text-[9px] md:text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Online</p>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-md text-sm md:text-base">
                        {initials}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AccountantHeader;
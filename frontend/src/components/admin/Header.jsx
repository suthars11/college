import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';

export default function Header({ setMobileSidebarOpen }) {
    return (
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-30">
            <div className="flex items-center gap-4">
                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setMobileSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="font-bold text-slate-800 hidden sm:block">Admin Panel</h1>
            </div>

            <div className="flex items-center gap-3">
                <button className="p-2 text-slate-400 hover:text-blue-600"><Bell className="w-5 h-5" /></button>
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">AD</div>
            </div>
        </header>
    );
}
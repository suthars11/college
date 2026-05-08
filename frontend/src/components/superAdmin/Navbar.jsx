import React from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Sparkles,
  Menu
} from 'lucide-react';
import { selectSuperAdmin } from '../../features/auth/superAuthSlice';
import { useSelector } from 'react-redux';
import ZebraBadge from './BranchCreationId';

const Navbar = ({ userName = 'Super Admin', onMenuClick }) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const authUser = useSelector(selectSuperAdmin);
  const branchCreationId = authUser?.organization?.branchCreationId;

  return (
    <nav className="fixed top-0 right-0 left-0 h-20 flex items-center justify-between px-4 md:px-8 z-30 transition-all duration-300 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm font-sans">

      <div className="flex items-center gap-4 flex-1">
        {/* MOBILE MENU BUTTON - Only shows on mobile/tablet */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-blue-50 transition-colors"
        >
          <Menu size={20} />
        </button>

        {/* Search Bar - ml-72 is now lg:ml-72 so it resets on mobile */}
        <div className="hidden md:block flex-1 max-w-md lg:ml-72 transition-all duration-300">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search everything..."
              className="w-full bg-slate-100/50 border-none rounded-2xl pl-12 pr-4 py-2.5 text-sm font-medium outline-none ring-2 ring-transparent focus:ring-blue-100 focus:bg-white transition-all shadow-inner font-sans"
            />
          </div>
        </div>
      </div>

      {/* Badge - Hidden on very small screens */}
      <div className="hidden sm:block">
        <ZebraBadge value={branchCreationId} />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-4">

        {/* Quick Actions */}
        <div className="flex items-center gap-1 md:gap-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
          <button className="relative p-2 md:p-2.5 rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-500 hover:text-blue-600 group">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
          </button>

          <button className="hidden xs:flex relative p-2 md:p-2.5 rounded-xl hover:bg-white hover:shadow-sm transition-all text-slate-500 hover:text-blue-600">
            <MessageSquare size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Vertical Divider */}
        <div className="hidden sm:block h-8 w-[1px] bg-slate-200 mx-1 md:mx-2"></div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`flex items-center gap-2 md:gap-3 p-1.5 pr-2 md:pr-4 rounded-2xl transition-all ${isDropdownOpen ? 'bg-slate-100' : 'hover:bg-slate-50'
              }`}
          >
            <div className="relative">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-blue-200 text-xs md:text-base">
                {userName.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>

            <div className="text-left hidden xl:block">
              <p className="text-xs font-black text-slate-800 leading-tight">
                {userName}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`text-slate-400 transition-transform duration-300 hidden sm:block ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-[2rem] shadow-2xl shadow-blue-900/10 border border-slate-100 overflow-hidden p-2 animate-in fade-in zoom-in duration-200 origin-top-right">
              <button
                onClick={() => { window.location.href = '/superadmin/profile'; setIsDropdownOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all font-bold text-sm"
              >
                <User size={16} /> View Profile
              </button>

              <button
                onClick={() => { window.location.href = '/settings'; setIsDropdownOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all font-bold text-sm"
              >
                <Settings size={16} /> Settings
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-all font-bold text-sm mt-1 border-t border-slate-50">
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
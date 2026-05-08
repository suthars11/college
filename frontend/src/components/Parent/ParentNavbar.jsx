import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bell,
  MessageSquare,
  ChevronDown,
  PlusCircle,
  User,
  Settings,
  LogOut,
} from 'lucide-react';

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Hardcoded Data
  const teacher = {
    name: "Aman Gupta",
    email: "aman@example.com",
    photo: "https://ui-avatars.com/api/?name=Aman+Gupta&background=0D8ABC&color=fff"
  };

  const notifications = [
    { id: 1, text: "New assignment submitted by John Doe", time: "5 min ago" },
    { id: 2, text: "Meeting scheduled with Principal", time: "1 hour ago" },
    { id: 3, text: "Update: Science Lab schedules changed", time: "2 hours ago" },
  ];

  return (
    <nav className="border-b border-slate-200 bg-white py-2 shadow-sm relative">
      <div className="flex items-center justify-between px-6">
        
        {/* 1. Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search classes, students, assignments..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 
                text-slate-700 transition-all placeholder:text-slate-400 focus:border-blue-400 
                focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* 2. Right Side Icons */}
        <div className="flex items-center space-x-4">

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 z-50 mt-2 w-80 rounded-lg border border-slate-200 bg-white shadow-xl overflow-hidden">
                <div className="border-b border-slate-200 p-4 bg-slate-50">
                  <h3 className="font-semibold text-slate-800">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((item) => (
                    <div key={item.id} className="border-b border-slate-100 p-4 hover:bg-slate-50 cursor-pointer">
                      <p className="text-sm text-slate-700">{item.text}</p>
                      <span className="text-xs text-slate-500">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Messages Icon */}
          <button className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className="flex items-center space-x-2 rounded-lg p-2 transition-colors hover:bg-slate-100"
            >
              <img 
                src={teacher.photo} 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-slate-200 object-cover"
              />
              <ChevronDown className="w-4 h-4 text-slate-600" />
            </button>

            {showProfile && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-slate-200 bg-white shadow-xl overflow-hidden">
                {/* User Info Section */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 bg-slate-50">
                  <img src={teacher.photo} alt="User" className="w-10 h-10 rounded-full" />
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold text-slate-800 truncate">{teacher.name}</p>
                    <p className="text-xs text-slate-500 truncate">{teacher.email}</p>
                  </div>
                </div>

                <div className="py-2">
                  <Link
                    to="/profile"
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <User className="w-4 h-4 mr-2 text-slate-400" /> My Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Settings className="w-4 h-4 mr-2 text-slate-400" /> Settings
                  </Link>
                  <hr className="my-2 border-slate-100" />
                  <button
                    onClick={() => alert("Logout Clicked")}
                    className="flex items-center w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
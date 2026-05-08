import React, { useState, useEffect } from 'react';
import {
  Bell,
  Settings,
  Search,
  Moon,
  Sun,
  ChevronDown,
  UserPlus
} from 'lucide-react';
import AddAdminModal from './AddAdminModal';

const PrincipalHeader = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [notifications] = useState([
    { id: 1, message: 'New student admission request', time: '5m ago' },
    { id: 2, message: 'Teacher leave approval pending', time: '2h ago' },
    { id: 3, message: 'Parent complaint filed', time: '1h ago' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="fixed top-0 left-0 md:left-64 right-0 h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-30">
      {/* Left Section */}
      <div className="hidden md:flex items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{getGreeting()}, Principal</h2>
          <p className="text-sm text-gray-500">{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      {/* Mobile Title */}
      <div className="md:hidden">
        <h2 className="text-lg font-bold text-gray-800">Principal Dashboard</h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setShowAddAdminModal(true)}
          className="group relative flex items-center gap-3 bg-blue-500 hover:bg-blue-700 active:scale-95 text-white px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-blue-500/30 ml-2 overflow-hidden"
        >
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none" />
          <UserPlus
            size={18}
            className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 flex-shrink-0"
          />
          <span className="text-sm font-semibold tracking-wide">Add Admin</span>
        </button>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm"
          />
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Bell size={20} />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold">Notifications ({notifications.length})</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                    >
                      <p className="text-sm text-gray-700">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center text-gray-500">
                    No notifications
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Settings */}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings size={20} />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 pl-3 pr-2 py-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
              P
            </div>
            <ChevronDown size={18} className="text-gray-500" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
              <div className="p-4 border-b border-gray-200">
                <p className="font-semibold">Dr. Principal Name</p>
                <p className="text-xs text-gray-500">School Operations Admin</p>
              </div>
              <div className="p-2">
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 rounded transition-colors">
                  Profile Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 rounded transition-colors">
                  Change Password
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition-colors">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Admin Modal */}
      <AddAdminModal
        isOpen={showAddAdminModal}
        onClose={() => setShowAddAdminModal(false)}
      />
    </div>
  );
};

export default PrincipalHeader;

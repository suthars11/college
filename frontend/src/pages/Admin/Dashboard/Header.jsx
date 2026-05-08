import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Bell, Settings, Sun, Moon, User, Settings as SettingsIcon, HelpCircle, LogOut, Plus, Clock, Calendar, Cloud } from 'lucide-react';

const Header = ({
  adminName,
  searchQuery,
  setSearchQuery,
  refreshing,
  handleRefresh,
  notifications,
  showNotifications,
  setShowNotifications,
  markAllNotificationsRead,
  showSettings,
  setShowSettings,
  darkMode,
  setDarkMode,
  addNotification,
  setShowTeacherForm,
  setAccountantForm,
  currentTime
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminName');
    localStorage.removeItem('schoolName');
    navigate('/login');
  };

  return (
    <>
      {/* Top Header with Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, {adminName}. Here's what's happening today.</p>
        </div>

        <div className="w-full lg:w-auto flex flex-wrap items-center gap-2 sm:gap-3 lg:justify-end">
          <div className="relative w-full sm:w-auto sm:min-w-[240px] lg:min-w-[260px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            />
          </div>

          <button
            onClick={() => setAccountantForm(true)}
            className="px-4 py-2.5  bg-violet-600 text-white rounded-xl hover:bg-violet-700 active:scale-95 transition-all flex items-center gap-2 text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            <span>Add Accountant</span>
          </button>

          <button
            onClick={() => addNotification('Filter panel opened', 'info')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative hover:shadow-md"
          >
            <Filter className="w-5 h-5 text-gray-600" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-100 z-50">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Notifications</h3>
                    <button onClick={markAllNotificationsRead} className="text-xs text-blue-600 hover:text-blue-700">
                      Mark all as read
                    </button>
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">No new notifications</div>
                  ) : (
                    notifications.map(notification => (
                      <div key={notification.id} className="p-4 hover:bg-gray-50 border-b border-gray-100">
                        <p className="text-sm">{notification.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.timestamp.toLocaleTimeString()}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button onClick={() => setShowSettings(!showSettings)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>

            {showSettings && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50">
                <div className="py-2">
                  <button
                    onClick={() => navigate('/admin/dashboard/profile')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" /><span>Profile</span>
                  </button>
                  <button
                    onClick={() => navigate('/admin/dashboard/settings')}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <SettingsIcon className="w-4 h-4" /><span>Settings</span>
                  </button>
                  <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2">
                    <HelpCircle className="w-4 h-4" /><span>Help</span>
                  </button>
                  <hr className="my-2" />
                  <button onClick={() => setDarkMode(!darkMode)} className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2">
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                  <hr className="my-2" />
                  <button onClick={handleLogout} className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2 text-red-600">
                    <LogOut className="w-4 h-4" /><span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button onClick={handleRefresh} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" disabled={refreshing}>
            <svg className={`w-5 h-5 text-gray-600 ${refreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-5 sm:p-6 lg:p-8 mb-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-700 rounded-full filter blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 rounded-full filter blur-2xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Welcome Back, {adminName}</h1>
              <span className="px-3 py-1 bg-green-500 bg-opacity-20 rounded-full text-sm shrink-0">Admin</span>
            </div>
            <p className="text-blue-200 text-sm sm:text-base lg:text-lg mb-4">Have a great day at work. Here's your daily summary.</p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-5">
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{currentTime.toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center space-x-2 bg-blue-800 bg-opacity-50 px-3 py-1.5 rounded-full text-sm w-fit">
                <Cloud className="w-4 h-4 shrink-0" />
                <span>24°C | Partly Cloudy</span>
              </div>
            </div>
          </div>

          <div className="flex items-center mt-5 lg:mt-0 lg:ml-8">
            <div className="text-left lg:text-right">
              <p className="text-blue-200 text-sm">Last Login</p>
              <p className="font-medium">Today, 8:30 AM</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
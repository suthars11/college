import React, { useState, useEffect } from 'react';
import {motion , AnimatePresence } from 'framer-motion';
import { 
  Bell, Moon, Sun, ChevronDown, User, Settings, LogOut, HelpCircle, Menu, X,
  Clock, Calendar, Sparkles, Coffee, Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentHeader = ({ 
  studentData, 
  currentTime, 
  notifications,
  showNotifications,
  setShowNotifications,
  darkMode,
  setDarkMode,
  handleLogout,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
  sidebarOpen,
  setMobileSidebarOpen
}) => {
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getGreetingData = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      return { greeting: 'Good Morning', icon: <Coffee className="w-4 h-4 text-yellow-500" /> };
    } else if (hour < 17) {
      return { greeting: 'Good Afternoon', icon: <Sun className="w-4 h-4 text-orange-500" /> };
    } else {
      return { greeting: 'Good Evening', icon: <Star className="w-4 h-4 text-purple-500" /> };
    }
  };

  const { greeting, icon: greetingIcon } = getGreetingData();

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'warning': return <Bell className="w-4 h-4 text-orange-500" />;
      case 'success': return <Star className="w-4 h-4 text-green-500" />;
      case 'info': return <Bell className="w-4 h-4 text-blue-500" />;
      default: return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getNotificationBg = (type) => {
    switch(type) {
      case 'warning': return 'bg-orange-50 border-orange-100';
      case 'success': return 'bg-green-50 border-green-100';
      case 'info': return 'bg-blue-50 border-blue-100';
      default: return 'bg-gray-50 border-gray-100';
    }
  };

  return (
    <header 
      className={`fixed top-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300 ease-in-out`}
      style={{
        left: sidebarOpen ? '256px' : '80px',
      }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section - Menu Button & Greeting */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="hidden md:block">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {greetingIcon}
              </motion.div>
              <h1 className="text-lg font-semibold text-gray-800">
                {greeting}, <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{studentData?.name?.split(' ')[0] || 'Student'}</span>
              </h1>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">{studentData?.class} • Roll No: {studentData?.rollNo}</p>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-3">
          {/* Date & Time */}
          <div className="hidden md:block text-right">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <Clock className="w-4 h-4 text-indigo-600" />
              <div>
                <p className="text-xs font-semibold text-gray-700">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-[10px] text-gray-500">
                  {currentTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={setDarkMode}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] rounded-full flex items-center justify-center animate-pulse shadow-lg">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50">
                    <div>
                      <h3 className="font-semibold text-gray-800">Notifications</h3>
                      <p className="text-xs text-gray-500">You have {unreadCount} unread</p>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-all cursor-pointer ${!notification.read ? 'bg-indigo-50/30' : ''}`}
                          onClick={() => {
                            markNotificationRead(notification.id);
                            if (notification.link) {
                              navigate(notification.link);
                              setShowNotifications(false);
                            }
                          }}
                        >
                          <div className="flex gap-3">
                            <div className={`p-2 rounded-xl ${getNotificationBg(notification.type)}`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-gray-800">{notification.title}</h4>
                              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{notification.message}</p>
                              <p className="text-xs text-gray-400 mt-2">
                                {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              className="text-gray-400 hover:text-red-500"
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Bell className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium">No notifications</p>
                        <p className="text-xs text-gray-400 mt-1">You're all caught up!</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div> 

          {/* User Menu - Only Profile, Settings, Logout */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-indigo-200">
                {studentData?.name?.charAt(0) || 'S'}
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500 hidden sm:block" />
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                  <div className="p-3 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-purple-50">
                    <p className="font-semibold text-gray-800">{studentData?.name}</p>
                    <p className="text-xs text-gray-500">{studentData?.email}</p>
                    <p className="text-xs text-indigo-600 mt-1">{studentData?.class}</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/student/profile');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <User className="w-4 h-4" /> My Profile
                    </button>
                    <button
                      onClick={() => {
                        navigate('/student/settings');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" /> Settings
                    </button>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Greeting */}
      <div className="md:hidden px-6 pb-3">
        <div className="flex items-center gap-2">
          {greetingIcon}
          <div>
            <p className="text-sm font-medium text-gray-700">{greeting}, {studentData?.name?.split(' ')[0] || 'Student'}</p>
            <p className="text-xs text-gray-500">{studentData?.class} • Roll: {studentData?.rollNo}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;
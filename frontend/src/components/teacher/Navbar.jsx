// components/Layout/Navbar.jsx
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
import { useSelector } from 'react-redux';
import { selectTeacher } from '../../features/auth/teacherAuthSlice';
import UserAvatar from '../common/UserAvatar';
import LogoutModal from '../common/LogoutModal';
import { selectTeacherLoading } from '../../features/auth/teacherAuthSlice';
import { teacherLogout } from '../../features/auth/teacherAuthSlice';

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const teacher = useSelector(selectTeacher);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const isLoggingOut = useSelector(selectTeacherLoading);

  return (
    <nav className="border-b border-slate-200 bg-white px-6 py-3 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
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

        {/* Right Side Icons */}
        <div className="flex items-center space-x-4">
          {/* Quick Action Button */}
          <button
            className="flex items-center space-x-2 rounded-lg border border-blue-100 bg-blue-600 
              px-4 py-2 text-white hover:bg-blue-700 hover:shadow-md transition-all duration-200"
          >
            <PlusCircle className="w-5 h-5" />
            <span className="hidden md:inline">Create Assignment</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 z-50 mt-2 w-80 rounded-lg border border-slate-200 bg-white shadow-xl">
                <div className="border-b border-slate-200 p-4">
                  <h3 className="font-semibold">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b border-slate-100 p-4 hover:bg-slate-50">
                      <p className="text-sm">New assignment submitted by John Doe</p>
                      <span className="text-xs text-slate-500">5 min ago</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Messages */}
          <button className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-2 rounded-lg p-2 transition-colors hover:bg-slate-100"
            >
              <UserAvatar name={teacher?.name} photo={teacher?.photo} size="sm" />
              <ChevronDown className="w-4 h-4 text-slate-600" />
            </button>

            {showProfile && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-slate-200 bg-white shadow-xl">
                {/* Profile Header */}
                {teacher && (
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                    <UserAvatar name={teacher?.name} photo={teacher?.photo} size="md" />
                    <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-slate-800 truncate">{teacher?.name}</p>
                      <p className="text-xs text-slate-500 truncate">{teacher?.email}</p>
                    </div>
                  </div>
                )}

                <div className="py-2">
                  <Link
                    to="/teacher/profile"
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    onClick={() => setShowProfile(false)}
                  >
                    <User className="w-4 h-4 mr-2 text-slate-400" /> Profile
                  </Link>
                  <Link
                    to="/teacher/settings"
                    className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    onClick={() => setShowProfile(false)}
                  >
                    <Settings className="w-4 h-4 mr-2 text-slate-400" /> Settings
                  </Link>
                  <hr className="my-2 border-slate-100" />
                  <button
                    onClick={() => setShowLogoutModal(true)}
                    className="flex items-center w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-red-50">
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Logout Modal — rendered outside aside to avoid clipping */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        isLoggingOut={isLoggingOut}
        logout={teacherLogout}
      />
    </nav>
  );
};

export default Navbar;
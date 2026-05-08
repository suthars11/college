import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, Moon, Sun, Bell, User, Settings, HelpCircle } from 'lucide-react';
import StudentSidebar from '../components/Student/StudentSidebar';
import StudentHeader from '../components/Student/StudentHeader';
import StudentNotificationModal from '../components/Student/StudentNotificationModal';
import toast from 'react-hot-toast';

const StudentLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(() => [
    {
      id: 1,
      title: 'New Homework Assigned',
      message: 'Mathematics homework has been assigned for Chapter 8',
      type: 'info',
      read: false,
      timestamp: new Date(),
      link: '/student/homework'
    },
    {
      id: 2,
      title: 'Attendance Alert',
      message: 'Your attendance is below 75%. Please ensure regular attendance.',
      type: 'warning',
      read: false,
      timestamp: new Date(Date.now() - 3600000),
      link: '/student/attendance'
    },
    {
      id: 3,
      title: 'Exam Schedule Released',
      message: 'Mid-term exam schedule has been released. Check the timetable.',
      type: 'success',
      read: true,
      timestamp: new Date(Date.now() - 86400000),
      link: '/student/exams'
    }
  ]);

  const [studentData] = useState({
    name: 'Alex Johnson',
    rollNo: '2024001',
    class: 'Class 10 - Section A',
    email: 'alex.johnson@school.com'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem('studentToken');
    localStorage.removeItem('studentData');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      toast.success('Dark mode enabled');
    } else {
      document.documentElement.classList.remove('dark');
      toast.success('Light mode enabled');
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <StudentSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
        location={location}
        navigate={navigate}
        studentData={studentData}
        handleLogout={handleLogout}
      />

      {/* Main Content - Adjusted margin based on sidebar state */}
      <div className={`transition-all duration-300 ease-in-out ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header - Fixed position with proper left offset */}
        <StudentHeader
          studentData={studentData}
          currentTime={currentTime}
          notifications={notifications}
          showNotifications={showNotifications}
          setShowNotifications={setShowNotifications}
          darkMode={darkMode}
          setDarkMode={toggleDarkMode}
          handleLogout={handleLogout}
          markNotificationRead={markNotificationRead}
          markAllNotificationsRead={markAllNotificationsRead}
          deleteNotification={deleteNotification}
          sidebarOpen={sidebarOpen}
          setMobileSidebarOpen={setMobileSidebarOpen}
        />

        {/* Page Content - Proper padding to account for fixed header */}
        <main className="p-6 pt-24 min-h-screen">
          <Outlet />
        </main>
      </div>

      {/* Notification Modal */}
      <StudentNotificationModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        setNotifications={setNotifications}
        markNotificationRead={markNotificationRead}
        markAllNotificationsRead={markAllNotificationsRead}
        deleteNotification={deleteNotification}
        navigate={navigate}
      />
    </div>
  );
};

export default StudentLayout;
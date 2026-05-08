import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Calendar, Award, Users, BookOpen, FileText, DollarSign, Plus, User, LogOut } from 'lucide-react';
import Header from './Header';
import OverviewStats from './OverviewStats';
import ScheduleAttendance from './ScheduleAttendance';
import NoticesFinance from './NoticesFinance';
import ActivitiesProgress from './ActivitiesProgress';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { selectDashboardStats, selectAdminLoading, getDashboardStats } from '../../../features/admin/adminSlice';
import AddAccountantModal from '../../../components/admin/modals/AddAccountant';
import { addAccountant } from '../../../services/api/adminApi';

const Dashboard = () => {
  // inside component
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeAttendanceTab, setActiveAttendanceTab] = useState('Students');
  const [showSettings, setShowSettings] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const dashboardStats = useSelector(selectDashboardStats);
  const adminLoading = useSelector(selectAdminLoading);
  const loading = adminLoading.dashboardStats; // specific flag

  const dispatch = useDispatch();
  const { authUser } = useSelector((state) => state.adminAuth);
  const adminName = authUser?.adminProfile?.name || 'Admin';
  const statistics = dashboardStats || {
    students: { total: 0, active: 0, inactive: 0, trend: '+0%' },
    teachers: { total: 0, active: 0, inactive: 0, trend: '+0%' },
    staff: { total: 0, active: 0, inactive: 0, trend: '+0%' },
    subjects: { total: 0, active: 0, inactive: 0, trend: '+0%' },
  };

  const attendanceData = {
    Students: { emergency: 28, absent: 1, late: 1, percentage: 98.8 },
    Teachers: { emergency: 5, absent: 2, late: 0, percentage: 97.5 },
    Staff: { emergency: 3, absent: 1, late: 1, percentage: 96.9 }
  };

  const [upcomingEvents, setUpcomingEvents] = useState([]);

  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      name: 'John Smith',
      type: 'Sick Leave',
      dates: '12-15 Jan',
      avatar: '/api/placeholder/40/40',
      role: 'Mathematics',
      status: 'pending',
      appliedOn: '2024-01-10',
      reason: 'Flu and fever'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      type: 'Vacation',
      dates: '20-25 Jan',
      avatar: '/api/placeholder/40/40',
      role: 'Physics',
      status: 'pending',
      appliedOn: '2024-01-12',
      reason: 'Family trip'
    },
    {
      id: 3,
      name: 'Michael Brown',
      type: 'Personal Leave',
      dates: '18-19 Jan',
      avatar: '/api/placeholder/40/40',
      role: 'Chemistry',
      status: 'approved',
      appliedOn: '2024-01-08',
      reason: 'Personal matters'
    },
  ]);

  const [notices, setNotices] = useState([
    { id: 1, title: 'New Syllabus Instructions', date: '2024-01-15', daysLeft: 5, priority: 'high', category: 'academic', views: 245 },
    { id: 2, title: 'World Environment Day Program', date: '2024-01-20', daysLeft: 10, priority: 'medium', category: 'event', views: 189 },
    { id: 3, title: 'Exam Preparation Notification', date: '2024-01-18', daysLeft: 8, priority: 'high', category: 'exam', views: 567 },
    { id: 4, title: 'Online Classes Preparation', date: '2024-01-22', daysLeft: 12, priority: 'medium', category: 'academic', views: 123 },
    { id: 5, title: 'Exam Time Table Release', date: '2024-01-25', daysLeft: 15, priority: 'high', category: 'exam', views: 892 },
  ]);

  const activities = [
    { id: 1, student: 'Alex Chen', achievement: '1st place in Chess', avatar: '/api/placeholder/32/32', time: '2h ago', likes: 45, comments: 12 },
    { id: 2, student: 'Maria Garcia', achievement: 'Participated in Carrom', avatar: '/api/placeholder/32/32', time: '5h ago', likes: 23, comments: 8 },
    { id: 3, student: 'James Wilson', achievement: 'Science Fair Winner', avatar: '/api/placeholder/32/32', time: '1d ago', likes: 67, comments: 15 },
    { id: 4, student: 'Emma Davis', achievement: 'Math Olympiad Finalist', avatar: '/api/placeholder/32/32', time: '2d ago', likes: 89, comments: 23 },
  ];

  // Chart Data
  const performanceData = [
    { name: 'Top Students', value: 45, color: '#10b981', students: 45, average: 92.5 },
    { name: 'Average Students', value: 11, color: '#f59e0b', students: 11, average: 75.3 },
    { name: 'Below Average', value: 2, color: '#ef4444', students: 2, average: 58.7 },
  ];

  const parseEventDate = (value) => {
    if (!value) return null;
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [year, month, day] = value.split('-').map(Number);
      return new Date(year, month - 1, day);
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const monthlyAttendanceData = [
    { month: 'Sep', attendance: 96.5, target: 95 },
    { month: 'Oct', attendance: 97.2, target: 95 },
    { month: 'Nov', attendance: 98.1, target: 95 },
    { month: 'Dec', attendance: 97.8, target: 95 },
    { month: 'Jan', attendance: 98.8, target: 95 },
  ];

  const subjectPerformanceData = [
    { subject: 'Mathematics', score: 85, class: 'XII', students: 120 },
    { subject: 'Physics', score: 78, class: 'XII', students: 95 },
    { subject: 'Chemistry', score: 82, class: 'XII', students: 98 },
    { subject: 'Biology', score: 88, class: 'XII', students: 87 },
    { subject: 'English', score: 91, class: 'XII', students: 110 },
  ];

  // Financial Summary
  const financialSummary = [
    { id: 1, label: 'Total Fees Collected', amount: '$125,430', trend: '+12.5%', icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-50', value: 125430, previous: 111500 },
    { id: 2, label: 'Fine Collected', amount: '$3,240', trend: '+5.2%', icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-50', value: 3240, previous: 3080 },
    { id: 3, label: 'Students Not Paid', amount: '24', trend: '-3.1%', icon: TrendingDown, color: 'text-red-600', bgColor: 'bg-red-50', value: 24, previous: 28 },
    { id: 4, label: 'Total Outstanding', amount: '$12,450', trend: '+2.3%', icon: TrendingUp, color: 'text-yellow-600', bgColor: 'bg-yellow-50', value: 12450, previous: 12170 },
  ];

  // Quick Links
  const quickLinks = [
    { label: 'Calendar', icon: Calendar, color: 'bg-blue-100 text-blue-600', hover: 'hover:bg-blue-200', route: '/calendar', count: 5 },
    { label: 'Exam Results', icon: Award, color: 'bg-green-100 text-green-600', hover: 'hover:bg-green-200', route: '/exams', count: 3 },
    { label: 'Attendance', icon: Users, color: 'bg-purple-100 text-purple-600', hover: 'hover:bg-purple-200', route: '/attendance', count: 12 },
    { label: 'Fees', icon: DollarSign, color: 'bg-yellow-100 text-yellow-600', hover: 'hover:bg-yellow-200', route: '/fees', count: 8 },
    { label: 'Homework', icon: BookOpen, color: 'bg-pink-100 text-pink-600', hover: 'hover:bg-pink-200', route: '/homework', count: 15 },
    { label: 'Reports', icon: FileText, color: 'bg-indigo-100 text-indigo-600', hover: 'hover:bg-indigo-200', route: '/reports', count: 7 },
  ];

  // State for Calendar
  const [calendarDate, setCalendarDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [likedActivities, setLikedActivities] = useState({});

  // Form states
  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [showTeacherForm, setShowTeacherForm] = useState(false);
  const [showAccountantForm, setShowAccountantForm] = useState(false);
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    priority: 'medium'
  });
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    date: '',
    category: 'academic',
    priority: 'medium'
  });

  // Calendar helpers
  const calendarYear = calendarDate.getFullYear();
  const calendarMonth = calendarDate.getMonth();
  const firstDayOfMonth = new Date(calendarYear, calendarMonth, 1);
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const calendarStartOffset = (firstDayOfMonth.getDay() + 6) % 7;
  const calendarCells = Math.ceil((calendarStartOffset + daysInMonth) / 7) * 7;

  const isSameDate = (a, b) => (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );

  const calendarDays = Array.from({ length: calendarCells }, (_, i) => {
    const dayNumber = i - calendarStartOffset + 1;
    if (dayNumber < 1 || dayNumber > daysInMonth) return null;
    return new Date(calendarYear, calendarMonth, dayNumber);
  });

  const eventDateKeys = new Set(
    upcomingEvents
      .map((event) => {
        const date = parseEventDate(event.date);
        if (!date) return null;
        return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      })
      .filter(Boolean)
  );

  // Effects
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddSchedule = (e) => {
    e.preventDefault();
    const newEvent = {
      id: Date.now(),
      title: scheduleForm.title,
      time: scheduleForm.time,
      date: scheduleForm.date,
      participants: 0,
      avatars: [],
      priority: scheduleForm.priority,
      location: scheduleForm.location
    };
    setUpcomingEvents(prev => [newEvent, ...prev]);
    setShowScheduleForm(false);
    setScheduleForm({ title: '', date: '', time: '', location: '', priority: 'medium' });
    toast.success('New schedule added successfully');
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(getDashboardStats())
      .unwrap()
      .catch(() => toast.error("Refresh failed"));
    setRefreshing(false);
    toast.success("Dashboard refreshed");
  };

  const handleQuickLinkClick = (link) => {
    addNotification(`Opening ${link.label}`, 'success');
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    addNotification(`Selected: ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`, 'success');
  };

  const handlePreviousMonth = () => {
    setCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const getDaysLeft = (dateString) => {
    const target = new Date(dateString);
    const today = new Date();
    const diffMs = target.setHours(0, 0, 0, 0) - today.setHours(0, 0, 0, 0);
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  };
  const handleAddNotice = (e) => {
    e.preventDefault();
    const newNotice = {
      id: Date.now(),
      title: noticeForm.title,
      date: noticeForm.date,
      daysLeft: getDaysLeft(noticeForm.date),
      priority: noticeForm.priority,
      category: noticeForm.category,
      views: 0
    };
    setNotices(prev => [newNotice, ...prev]);
    setShowNoticeForm(false);
    setNoticeForm({ title: '', date: '', category: 'academic', priority: 'medium' });
    addNotification('Notice created successfully', 'success');
  };

  const [accountantLoading, setAccountantLoading] = useState(false);
  const [accountantSuccess, setAccountantSuccess] = useState(false);

  const handleAddAccountant = async (formData) => {
    setAccountantLoading(true);
    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("phone", formData.phone.trim());
      if (formData.gender) payload.append("gender", formData.gender);
      if (formData.dob) payload.append("dob", formData.dob);
      if (formData.address) payload.append("address", formData.address.trim());
      if (formData.qualification) payload.append("qualification", formData.qualification);
      if (formData.experience) payload.append("experience", formData.experience);
      if (formData.joiningDate) payload.append("joiningDate", formData.joiningDate);
      if (formData.salary) payload.append("salary", formData.salary);
      if (formData.photo) payload.append("photo", formData.photo);

      await addAccountant(payload);
      setAccountantSuccess(true);
      toast.success("Accountant added! Credentials sent to their email.");
      setTimeout(() => {
        setShowAccountantForm(false);
        setAccountantSuccess(false);
      }, 1500);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add accountant.");
    } finally {
      setAccountantLoading(false);
    }
  };

  const handleActivityLike = (activityId) => {
    setLikedActivities(prev => ({
      ...prev,
      [activityId]: !prev[activityId]
    }));
  };

  const handleApproveLeave = (id) => {
    setLeaveRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: 'approved' } : req
      )
    );
    addNotification(`Leave request approved`, 'success');
  };

  const handleRejectLeave = (id) => {
    setLeaveRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: 'rejected' } : req
      )
    );
    addNotification(`Leave request rejected`, 'error');
  };

  const addNotification = (message, type) => {
    const newNotification = {
      id: Date.now(),
      message,
      type,
      read: false,
      timestamp: new Date()
    };
    setNotifications(prev => [newNotification, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Filter functions
  const getFilteredNotices = () => {
    let filtered = [...notices];
    if (searchQuery) {
      filtered = filtered.filter(notice =>
        notice.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterType !== 'all') {
      filtered = filtered.filter(notice => notice.category === filterType);
    }
    return filtered;
  };

  const getFilteredEvents = () => {
    let filtered = [...upcomingEvents];
    if (searchQuery) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${darkMode ? 'dark' : ''}`}>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Component 1: Header */}
        <Header
          adminName={adminName}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          refreshing={refreshing}
          handleRefresh={handleRefresh}
          notifications={notifications}
          showNotifications={showNotifications}
          setShowNotifications={setShowNotifications}
          markAllNotificationsRead={markAllNotificationsRead}
          showSettings={showSettings}
          setShowSettings={setShowSettings}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          addNotification={addNotification}
          setShowTeacherForm={setShowTeacherForm}
          setAccountantForm={setShowAccountantForm}
          currentTime={currentTime}
        />

        {/* Component 2: Overview Stats */}
        <OverviewStats statistics={statistics} loading={loading} />

        {/* Component 3: Schedule & Attendance */}
        <ScheduleAttendance
          calendarDate={calendarDate}
          calendarDays={calendarDays}
          isSameDate={isSameDate}
          selectedDate={selectedDate}
          eventDateKeys={eventDateKeys}
          handlePreviousMonth={handlePreviousMonth}
          handleNextMonth={handleNextMonth}
          handleDateSelect={handleDateSelect}
          getFilteredEvents={getFilteredEvents}
          onAddEvent={(event) => setUpcomingEvents(prev => [event, ...prev])}
          addNotification={addNotification}
          activeAttendanceTab={activeAttendanceTab}
          setActiveAttendanceTab={setActiveAttendanceTab}
          setShowScheduleForm={setShowScheduleForm}
          attendanceData={attendanceData}
          monthlyAttendanceData={monthlyAttendanceData}
          quickLinks={quickLinks}
          handleQuickLinkClick={handleQuickLinkClick}
        />

        {/* Component 4: Notices & Finance */}
        <NoticesFinance
          filterType={filterType}
          setFilterType={setFilterType}
          getFilteredNotices={getFilteredNotices}
          setShowNoticeForm={setShowNoticeForm}
          addNotification={addNotification}
          financialSummary={financialSummary}
          leaveRequests={leaveRequests}
          handleApproveLeave={handleApproveLeave}
          handleRejectLeave={handleRejectLeave}
          performanceData={performanceData}
          subjectPerformanceData={subjectPerformanceData}
        />

        {/* Component 5: Activities & Progress */}
        <ActivitiesProgress
          activities={activities}
          likedActivities={likedActivities}
          handleActivityLike={handleActivityLike}
          addNotification={addNotification}
          progressData={[
            { label: 'Class X', progress: 75, color: 'bg-blue-500', students: 120, completed: 90 },
            { label: 'Class XI', progress: 60, color: 'bg-green-500', students: 98, completed: 59 },
            { label: 'Class XII', progress: 90, color: 'bg-purple-500', students: 85, completed: 76 },
          ]}
        />
      </div>

      {(showNoticeForm || showTeacherForm || showAccountantForm || showScheduleForm) && (
        //           login added
        <div className="fixed inset-0 bg-black bg-opacity-40 z-[60] flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          {showNoticeForm && (
            <form onSubmit={handleAddNotice} className="bg-white w-full max-w-md rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-semibold">Add Notice</h3>
              <input required value={noticeForm.title} onChange={(e) => setNoticeForm(prev => ({ ...prev, title: e.target.value }))} placeholder="Notice title" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <input required type="date" value={noticeForm.date} onChange={(e) => setNoticeForm(prev => ({ ...prev, date: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <select value={noticeForm.category} onChange={(e) => setNoticeForm(prev => ({ ...prev, category: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                <option value="academic">Academic</option>
                <option value="exam">Exam</option>
                <option value="event">Event</option>
              </select>
              <select value={noticeForm.priority} onChange={(e) => setNoticeForm(prev => ({ ...prev, priority: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setShowNoticeForm(false)} className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Save</button>
              </div>
            </form>
          )}

          {showScheduleForm && (
            <form onSubmit={handleAddSchedule} className="bg-white w-full max-w-md rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-semibold">Add Schedule</h3>
              <input required value={scheduleForm.title} onChange={(e) => setScheduleForm(prev => ({ ...prev, title: e.target.value }))} placeholder="Event title" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <input required type="date" value={scheduleForm.date} onChange={(e) => setScheduleForm(prev => ({ ...prev, date: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <input required type="time" value={scheduleForm.time} onChange={(e) => setScheduleForm(prev => ({ ...prev, time: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <input value={scheduleForm.location} onChange={(e) => setScheduleForm(prev => ({ ...prev, location: e.target.value }))} placeholder="Location" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              <select value={scheduleForm.priority} onChange={(e) => setScheduleForm(prev => ({ ...prev, priority: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setShowScheduleForm(false)} className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Save</button>
              </div>
            </form>
          )}

          {showAccountantForm && (
            <AddAccountantModal
              isOpen={showAccountantForm}
              onClose={() => setShowAccountantForm(false)}
              onSubmit={handleAddAccountant}
              loading={accountantLoading}
              success={accountantSuccess}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
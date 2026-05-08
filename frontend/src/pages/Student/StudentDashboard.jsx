import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';          // added
import StudentStatsCard from '../../components/Student/StudentStatsCard';
import StudentAlertCard from '../../components/Student/StudentAlertCard';
import StudentPerformanceGraph from '../../components/Student/StudentPerformanceGraph';
import { useNavigate } from 'react-router-dom';

import { 
  TrendingUp, Calendar, BookOpen, Award, Clock, Star, 
  Activity, Zap, Target, Trophy, BarChart, Download,
  CheckCircle, Heart, Bus, Ticket, Eye, GraduationCap,
  Users, Coffee, Sun, Cloud, Bell, AlertCircle, Video,
  FileText, Upload, HeartPulse, IdCard, MessageSquare, 
  TrendingDown, Sparkles, ChevronRight, Loader2, X,
  LineChart, PieChart, AlertTriangle, Gift, Rocket,
  Medal
} from 'lucide-react';
import { Line, Bar, Doughnut, Radar, PolarArea } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import toast from 'react-hot-toast';
import { fetchStudentHomework } from '../../features/student/studentSlice';  // added

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const StudentDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();                                   // added

  // Get homework from Redux store
  const { homework, loading } = useSelector((state) => state.student);   // added

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveForm, setLeaveForm] = useState({ reason: '', startDate: '', endDate: '', type: 'sick' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [greetingEmoji, setGreetingEmoji] = useState('');
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Mock Data - Other sections (will be replaced later)
  const [studentData] = useState({
    name: 'Alex Johnson',
    class: 'Class 10 - Section A',
    rollNo: '2024001',
    email: 'alex.johnson@school.com'
  });

  const [attendanceData, setAttendanceData] = useState({
    present: 85,
    absent: 5,
    late: 2,
    percentage: 92.5,
    trend: '+2.5%',
    monthlyTrend: [95, 92, 88, 94, 90, 93, 91, 94, 96, 92, 88, 90],
    subjectWise: [
      { name: 'Mathematics', percentage: 94, status: 'excellent' },
      { name: 'Science', percentage: 88, status: 'good' },
      { name: 'English', percentage: 96, status: 'excellent' },
      { name: 'Social Studies', percentage: 83, status: 'average' },
      { name: 'Computer', percentage: 98, status: 'excellent' }
    ]
  });

  const [performanceData, setPerformanceData] = useState({
    overall: 85.5,
    rank: 15,
    totalStudents: 120,
    cgpa: 8.6,
    improvement: '+5.2%',
    subjects: [
      { name: 'Mathematics', score: 88, color: '#3b82f6', grade: 'A', trend: '+5%', rank: 8 },
      { name: 'Science', score: 82, color: '#10b981', grade: 'A-', trend: '+3%', rank: 12 },
      { name: 'English', score: 91, color: '#f59e0b', grade: 'A+', trend: '+8%', rank: 5 },
      { name: 'Social Studies', score: 78, color: '#8b5cf6', grade: 'B+', trend: '+2%', rank: 18 },
      { name: 'Computer', score: 95, color: '#ec489a', grade: 'A+', trend: '+12%', rank: 3 }
    ],
    monthlyData: [78, 82, 85, 88, 86, 90, 89, 92, 94, 91, 88, 85],
    weeklyData: [85, 88, 82, 90, 87]
  });

  // removed local homeworkData (now using Redux)

  const [examsData, setExamsData] = useState([
    { id: 1, subject: 'Mathematics', date: 'Apr 10', time: '9:00 AM', room: 'Hall A', marks: 100 },
    { id: 2, subject: 'Science', date: 'Apr 12', time: '9:00 AM', room: 'Hall B', marks: 100 },
    { id: 3, subject: 'English', date: 'Apr 15', time: '9:00 AM', room: 'Hall A', marks: 100 }
  ]);

  const [busData, setBusData] = useState({
    morning: '7:30 AM',
    evening: '2:30 PM',
    busNumber: 'SCH-101',
    stops: ['Sector 15', 'Sector 14', 'School'],
    driverContact: '+91 98765 43210'
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', title: 'Low Attendance Alert', message: 'Your attendance is below 75%. Parents have been notified.', date: '2024-03-20', icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 2, type: 'info', title: 'Online Class Alert', message: 'Mathematics online class starts in 30 minutes.', date: '2024-03-20', icon: Video, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 3, type: 'success', title: 'New Results Available', message: 'Mid-term results have been published. Parents notified.', date: '2024-03-19', icon: Award, color: 'text-green-600', bg: 'bg-green-50' },
    { id: 4, type: 'info', title: 'Parent-Teacher Meeting', message: 'PTM scheduled for March 25, 2024 at 10:00 AM', date: '2024-03-18', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' }
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Parent-Teacher Meeting', date: 'Mar 25', time: '10:00 AM', venue: 'School Auditorium', type: 'meeting' },
    { id: 2, title: 'Science Exhibition', date: 'Apr 5', time: '9:00 AM', venue: 'Science Block', type: 'event' },
    { id: 3, title: 'Annual Sports Day', date: 'Apr 20', time: '8:00 AM', venue: 'Sports Ground', type: 'sports' }
  ]);

  const [studyMaterial, setStudyMaterial] = useState([
    { id: 1, title: 'Mathematics - Chapter 8', subject: 'Math', type: 'PDF', size: '2.5 MB', downloads: 45 },
    { id: 2, title: 'Science - Physics Notes', subject: 'Science', type: 'PDF', size: '1.8 MB', downloads: 38 },
    { id: 3, title: 'English Grammar Guide', subject: 'English', type: 'PDF', size: '3.2 MB', downloads: 52 },
    { id: 4, title: 'Computer Science PPT', subject: 'CS', type: 'PPT', size: '5.1 MB', downloads: 67 }
  ]);

  const [achievements, setAchievements] = useState([
    { id: 1, title: 'Perfect Attendance', date: 'Feb 28, 2024', icon: Award, color: 'bg-green-500' },
    { id: 2, title: 'Top Performer - Mathematics', date: 'Feb 15, 2024', icon: Trophy, color: 'bg-yellow-500' },
    { id: 3, title: 'Science Fair Winner', date: 'Feb 10, 2024', icon: Medal, color: 'bg-blue-500' },
    { id: 4, title: 'English Essay Competition', date: 'Jan 20, 2024', icon: Star, color: 'bg-purple-500' }
  ]);

  const [recommendations, setRecommendations] = useState([
    { id: 1, subject: 'Mathematics', suggestion: 'Practice algebra problems daily', difficulty: 'Medium', resources: 'Chapter 8 exercises' },
    { id: 2, subject: 'Science', suggestion: 'Focus on lab experiments', difficulty: 'Easy', resources: 'Lab manual' },
    { id: 3, subject: 'English', suggestion: 'Read one story per week', difficulty: 'Easy', resources: 'Story books' },
    { id: 4, subject: 'Social Studies', suggestion: 'Create timeline for history', difficulty: 'Medium', resources: 'Online resources' }
  ]);

  const [healthData, setHealthData] = useState({
    lastCheckup: 'Feb 15, 2024',
    nextCheckup: 'Apr 10, 2024',
    bloodGroup: 'O+',
    height: '165 cm',
    weight: '52 kg',
    bmi: '19.1',
    vision: '20/20',
    dental: 'Good'
  });

  const [leaveApplications, setLeaveApplications] = useState([
    { id: 1, type: 'Sick', startDate: '2024-03-10', endDate: '2024-03-12', status: 'approved', reason: 'Fever' },
    { id: 2, type: 'Vacation', startDate: '2024-02-20', endDate: '2024-02-25', status: 'approved', reason: 'Family trip' }
  ]);

  // Chart Data (unchanged)
  const performanceLineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Performance %',
        data: performanceData?.monthlyData || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      }
    ]
  };

  const subjectBarData = {
    labels: performanceData?.subjects?.map(s => s.name) || [],
    datasets: [
      {
        label: 'Score (%)',
        data: performanceData?.subjects?.map(s => s.score) || [],
        backgroundColor: performanceData?.subjects?.map(s => s.color) || [],
        borderRadius: 12,
        barPercentage: 0.7,
        categoryPercentage: 0.8,
      }
    ]
  };

  const attendanceDoughnutData = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [
      {
        data: [attendanceData?.present || 0, attendanceData?.absent || 0, attendanceData?.late || 0],
        backgroundColor: ['#10b981', '#ef4444', '#f59e0b'],
        borderWidth: 0,
        hoverOffset: 5,
      }
    ]
  };

  const subjectWiseRadarData = {
    labels: attendanceData?.subjectWise?.map(s => s.name) || [],
    datasets: [
      {
        label: 'Attendance %',
        data: attendanceData?.subjectWise?.map(s => s.percentage) || [],
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        borderColor: '#8b5cf6',
        borderWidth: 2,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: 'white',
        pointHoverRadius: 8,
        pointRadius: 5,
      }
    ]
  };

  const polarData = {
    labels: performanceData?.subjects?.map(s => s.name) || [],
    datasets: [
      {
        data: performanceData?.subjects?.map(s => s.score) || [],
        backgroundColor: performanceData?.subjects?.map(s => s.color) || [],
        borderWidth: 0,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { size: 11, weight: '500' }, usePointStyle: true } },
      tooltip: { backgroundColor: 'white', titleColor: '#1f2937', bodyColor: '#4b5563', borderColor: '#e5e7eb', borderWidth: 1, padding: 8, cornerRadius: 8 }
    },
    scales: {
      y: { beginAtZero: true, max: 100, grid: { color: '#e5e7eb' }, title: { display: true, text: 'Percentage (%)', font: { size: 10 } } },
      x: { grid: { display: false } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } },
    cutout: '65%'
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } },
    scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20, backdropColor: 'transparent' } } }
  };

  const polarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } }
  };

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
      setGreetingEmoji('🌅');
    } else if (hour < 17) {
      setGreeting('Good Afternoon');
      setGreetingEmoji('☀️');
    } else {
      setGreeting('Good Evening');
      setGreetingEmoji('🌙');
    }
    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch homework from backend when component mounts
  useEffect(() => {
    dispatch(fetchStudentHomework());
  }, [dispatch]);

  const handleDownload = (item) => {
    toast.success(`Downloading ${item.title}`);
  };

  const handleLeaveApply = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success('Leave application submitted! Parents will be notified.');
      setShowLeaveForm(false);
      setLeaveForm({ reason: '', startDate: '', endDate: '', type: 'sick' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleMarkAlertRead = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
    toast.success('Alert marked as read');
  };

  const handleApplyEvent = (event) => {
    toast.success(`Applied for ${event.title}!`);
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  const statsCards = [
    { label: 'Attendance', value: `${attendanceData.percentage}%`, change: attendanceData.trend, icon: Activity, gradient: 'from-emerald-400 to-teal-500', path: '/student/attendance' },
    { label: 'Performance', value: `${performanceData.overall}%`, change: performanceData.improvement, icon: TrendingUp, gradient: 'from-blue-400 to-cyan-500', path: '/student/performance' },
    { label: 'Class Rank', value: `${performanceData.rank}/${performanceData.totalStudents}`, change: '↑ 3', icon: Trophy, gradient: 'from-amber-400 to-orange-500', path: '/student/performance' },
    { label: 'CGPA', value: performanceData.cgpa, change: '+0.4', icon: Star, gradient: 'from-purple-400 to-pink-500', path: '/student/results' }
  ];

  const quickActions = [
    { icon: BookOpen, label: 'Homework', path: '/student/homework', lightBg: 'bg-sky-50', textColor: 'text-sky-600' },
    { icon: Calendar, label: 'Attendance', path: '/student/attendance', lightBg: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { icon: Award, label: 'Results', path: '/student/results', lightBg: 'bg-amber-50', textColor: 'text-amber-600' },
    { icon: Heart, label: 'Leave', action: 'leave', lightBg: 'bg-rose-50', textColor: 'text-rose-600' },
    { icon: Bus, label: 'Bus Info', path: '/student/bus-timing', lightBg: 'bg-cyan-50', textColor: 'text-cyan-600' },
    { icon: MessageSquare, label: 'Support', path: '/student/support-ticket', lightBg: 'bg-orange-50', textColor: 'text-orange-600' },
    { icon: Eye, label: 'ID Card', path: '/student/id-card', lightBg: 'bg-indigo-50', textColor: 'text-indigo-600' },
    { icon: Ticket, label: 'Admit Card', path: '/student/admit-card', lightBg: 'bg-fuchsia-50', textColor: 'text-fuchsia-600' }
  ];

  if (!isDataLoaded) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading dashboard...</span>
      </div>
    );
  }

  // Helper to sort homework by due date for the dashboard preview
  const sortedHomework = [...homework].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{greetingEmoji}</span>
              <h2 className="text-2xl font-bold">{greeting}, {studentData.name.split(' ')[0]}! 🎓</h2>
            </div>
            <p className="text-indigo-100">Track your progress, stay updated, and achieve your goals!</p>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-xl px-5 py-2 text-center">
            <p className="text-sm opacity-90">Class Rank</p>
            <p className="text-2xl font-bold">{performanceData.rank}/{performanceData.totalStudents}</p>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            Important Alerts
            <span className="text-xs px-2 py-0.5 bg-red-100 text-red-600 rounded-full">{alerts.length} new</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {alerts.slice(0, 4).map((alert) => (
              <StudentAlertCard
                key={alert.id}
                type={alert.type}
                title={alert.title}
                message={alert.message}
                date={alert.date}
                onDismiss={() => handleMarkAlertRead(alert.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statsCards.map((stat, idx) => (
          <StudentStatsCard
            key={idx}
            title={stat.label}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            trend={stat.change.startsWith('+') ? 'up' : 'down'}
            color={stat.gradient}
            onClick={() => handleNavigate(stat.path)}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <StudentPerformanceGraph
          title="Performance Trend"
          subtitle="Monthly academic progress"
          type="line"
          data={performanceLineData}
          options={chartOptions}
          showDownload={true}
          onDownload={() => toast.success('Chart downloaded')}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all"
        />
        <StudentPerformanceGraph
          title="Subject-wise Performance"
          subtitle="Score distribution by subject"
          type="bar"
          data={subjectBarData}
          options={chartOptions}
          showDownload={true}
          onDownload={() => toast.success('Chart downloaded')}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all"
        />
      </div>

      {/* Second Row of Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Attendance Doughnut Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-green-600" />
            Attendance Overview
          </h3>
          <div className="h-48">
            <Doughnut data={attendanceDoughnutData} options={doughnutOptions} />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div className="p-2 bg-green-50 rounded-lg">
              <p className="text-lg font-bold text-green-600">{attendanceData.present}</p>
              <p className="text-xs text-gray-500">Present</p>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
              <p className="text-lg font-bold text-red-600">{attendanceData.absent}</p>
              <p className="text-xs text-gray-500">Absent</p>
            </div>
            <div className="p-2 bg-yellow-50 rounded-lg">
              <p className="text-lg font-bold text-yellow-600">{attendanceData.late}</p>
              <p className="text-xs text-gray-500">Late</p>
            </div>
          </div>
        </div>

        {/* Subject-wise Radar Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-600" />
            Subject-wise Attendance
          </h3>
          <div className="h-56">
            {subjectWiseRadarData.labels.length > 0 ? (
              <Radar data={subjectWiseRadarData} options={radarOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No attendance data available</div>
            )}
          </div>
        </div>

        {/* Polar Area Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-rose-600" />
            Performance Distribution
          </h3>
          <div className="h-56">
            {polarData.labels.length > 0 ? (
              <PolarArea data={polarData} options={polarOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No performance data available</div>
            )}
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Homework Section */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">📚 Upcoming Homework</h3>
                <p className="text-sm text-gray-500">{homework.length} pending assignments</p>
              </div>
              <button onClick={() => handleNavigate('/student/homework')} className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            {loading.homework ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
              </div>
            ) : sortedHomework.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No homework assigned.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sortedHomework.slice(0, 4).map((hw) => (
                  <div key={hw.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:shadow-md transition-all">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {hw.priority === 'high' && <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">High</span>}
                        <span className="text-xs text-gray-400">{hw.type || 'Homework'}</span>
                      </div>
                      <h4 className="font-medium text-gray-800">{hw.title}</h4>
                      <p className="text-xs text-gray-500">Due: {new Date(hw.dueDate).toLocaleDateString()} ({hw.daysLeft || '?'} days left)</p>
                    </div>
                    <button onClick={() => handleDownload(hw)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Exams & Bus Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Exams */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">📝 Upcoming Exams</h3>
                <button onClick={() => handleNavigate('/student/exams')} className="text-sm text-purple-600">View All</button>
              </div>
              <div className="space-y-3">
                {examsData.slice(0, 3).map((exam) => (
                  <div key={exam.id} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-800">{exam.subject}</span>
                      <span className="text-xs text-purple-600">{exam.date}</span>
                    </div>
                    <p className="text-xs text-gray-500">{exam.time} • Room {exam.room}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Material */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Recent Study Material
                </h3>
                <button onClick={() => handleNavigate('/student/study-material')} className="text-sm text-indigo-600">View All</button>
              </div>
              <div className="space-y-3">
                {studyMaterial.slice(0, 3).map((material) => (
                  <div key={material.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:shadow-md transition-all">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{material.title}</p>
                      <p className="text-xs text-gray-500">{material.subject} • {material.size} • {material.downloads} downloads</p>
                    </div>
                    <button onClick={() => handleDownload(material)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Bus Info */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Bus className="w-5 h-5 text-cyan-600" />
                  Bus Information
                </h3>
                <button onClick={() => handleNavigate('/student/bus-timing')} className="text-sm text-cyan-600">Details →</button>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between"><span className="text-gray-600">Morning Pickup</span><span className="font-semibold">{busData.morning}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Evening Drop</span><span className="font-semibold">{busData.evening}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Bus Number</span><span className="font-semibold">{busData.busNumber}</span></div>
                <div className="mt-2 text-sm text-gray-500">Route: {busData.stops.join(' → ')}</div>
              </div>
            </div>

            {/* Health Checkup */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <HeartPulse className="w-5 h-5 text-emerald-600" />
                  Health Checkup
                </h3>
                <button onClick={() => handleNavigate('/student/health-checkup')} className="text-sm text-emerald-600">Details →</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-2 text-center">
                  <p className="text-xs text-gray-500">Last Checkup</p>
                  <p className="font-semibold text-sm">{healthData.lastCheckup}</p>
                </div>
                <div className="bg-white rounded-xl p-2 text-center">
                  <p className="text-xs text-gray-500">Next Checkup</p>
                  <p className="font-semibold text-sm text-emerald-600">{healthData.nextCheckup}</p>
                </div>
                <div className="bg-white rounded-xl p-2 text-center">
                  <p className="text-xs text-gray-500">Blood Group</p>
                  <p className="font-semibold text-sm">{healthData.bloodGroup}</p>
                </div>
                <div className="bg-white rounded-xl p-2 text-center">
                  <p className="text-xs text-gray-500">BMI</p>
                  <p className="font-semibold text-sm">{healthData.bmi}</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  Recent Achievements
                </h3>
                <button onClick={() => handleNavigate('/student/achievements')} className="text-sm text-amber-600">View All</button>
              </div>
              <div className="space-y-3">
                {achievements.slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 bg-white rounded-xl">
                    <div className={`p-2 rounded-lg ${achievement.color}`}>
                      <achievement.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-800">{achievement.title}</p>
                      <p className="text-xs text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Events */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Upcoming Events
                </h3>
                <button onClick={() => handleNavigate('/student/events')} className="text-sm text-purple-600">View All</button>
              </div>
              <div className="space-y-3">
                {events.map((event) => (
                  <div key={event.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:shadow-md transition-all">
                    <div className={`p-2 rounded-lg ${
                      event.type === 'meeting' ? 'bg-blue-100' : 
                      event.type === 'event' ? 'bg-green-100' : 'bg-orange-100'
                    }`}>
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} • {event.time}</p>
                      <p className="text-xs text-gray-400">{event.venue}</p>
                    </div>
                    <button onClick={() => handleApplyEvent(event)} className="px-3 py-1 text-xs bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200">
                      Apply
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - 1/3 */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">⚡ Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => action.action === 'leave' ? setShowLeaveForm(true) : handleNavigate(action.path)}
                  className={`p-3 ${action.lightBg} rounded-xl text-center hover:shadow-md transition-all group`}
                >
                  <action.icon className={`mx-auto mb-2 w-6 h-6 ${action.textColor} group-hover:scale-110 transition-transform`} />
                  <span className={`text-sm font-medium ${action.textColor}`}>{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Leave Applications Section */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border border-rose-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-600" />
                Leave Applications
              </h3>
              <button onClick={() => setShowLeaveForm(true)} className="text-sm text-rose-600 hover:underline">Apply New</button>
            </div>
            <div className="space-y-3">
              {leaveApplications.length > 0 ? (
                leaveApplications.map((leave) => (
                  <div key={leave.id} className="bg-white rounded-xl p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-800">{leave.type} Leave</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        leave.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                      }`}>{leave.status}</span>
                    </div>
                    <p className="text-xs text-gray-500">{leave.startDate} to {leave.endDate}</p>
                    <p className="text-xs text-gray-400 mt-1">{leave.reason}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500">
                  <Heart className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No leave applications</p>
                  <p className="text-xs">Click "Apply New" to request leave</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <h3 className="text-lg font-bold">AI Recommendations</h3>
            </div>
            <p className="text-sm text-purple-100 mb-4">Personalized suggestions to improve your performance:</p>
            <div className="space-y-3">
              {recommendations.slice(0, 3).map((rec, idx) => (
                <div key={rec.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/20 transition-all">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-sm">{rec.subject}</p>
                    <span className="text-xs px-2 py-0.5 bg-white/20 rounded-full">{rec.difficulty}</span>
                  </div>
                  <p className="text-xs text-white/80">{rec.suggestion}</p>
                  <p className="text-xs text-white/60 mt-1">📚 {rec.resources}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leave Application Modal */}
      {showLeaveForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-4 rounded-t-2xl flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Apply for Leave</h3>
              <button onClick={() => setShowLeaveForm(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleLeaveApply} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
                <select
                  value={leaveForm.type}
                  onChange={(e) => setLeaveForm({...leaveForm, type: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                >
                  <option value="sick">Sick Leave</option>
                  <option value="vacation">Vacation</option>
                  <option value="personal">Personal Leave</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={leaveForm.startDate}
                    onChange={(e) => setLeaveForm({...leaveForm, startDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={leaveForm.endDate}
                    onChange={(e) => setLeaveForm({...leaveForm, endDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                <textarea
                  rows="3"
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({...leaveForm, reason: e.target.value})}
                  placeholder="Please provide reason for leave..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowLeaveForm(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all disabled:opacity-50">
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
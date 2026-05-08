import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, CheckCircle, XCircle, AlertCircle, 
  TrendingUp, TrendingDown, Activity, PieChart, BarChart,
  Download, Filter, Eye, Info, Bell,
  Award, Target, Zap, Sparkles, Star, Trophy, Heart,
  User, BookOpen, Users, ArrowRight,
  FileText, Loader2, Grid3x3, List, LayoutGrid,
  CalendarDays, ChevronLeft, ChevronRight, Maximize2
} from 'lucide-react';
import { Line, Bar, Doughnut, Radar } from "react-chartjs-2";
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

const StudentAttendance = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month'); // week, month, year
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(2); // March (index 2)
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedYear, setSelectedYear] = useState(2024);
  const [viewMode, setViewMode] = useState('card');
  const [selectedSubjectDetails, setSelectedSubjectDetails] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Mock Data (complete)
  const [attendanceData] = useState({
    summary: {
      totalDays: 174,
      present: 158,
      absent: 12,
      late: 4,
      percentage: 90.8,
      rank: 15,
      totalStudents: 120,
      streak: 5,
      bestMonth: 'March',
      bestMonthPercentage: 94.7
    },
    monthly: [
      { month: 'Jan', present: 22, absent: 2, late: 1, total: 25, percentage: 88 },
      { month: 'Feb', present: 20, absent: 1, late: 1, total: 22, percentage: 90.9 },
      { month: 'Mar', present: 18, absent: 1, late: 0, total: 19, percentage: 94.7 },
      { month: 'Apr', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'May', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Jun', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Jul', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Aug', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Sep', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Oct', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Nov', present: 0, absent: 0, late: 0, total: 0, percentage: 0 },
      { month: 'Dec', present: 0, absent: 0, late: 0, total: 0, percentage: 0 }
    ],
    weekly: [
      { week: 1, present: 5, absent: 0, late: 0, total: 5, percentage: 100 },
      { week: 2, present: 4, absent: 1, late: 0, total: 5, percentage: 80 },
      { week: 3, present: 5, absent: 0, late: 0, total: 5, percentage: 100 },
      { week: 4, present: 4, absent: 0, late: 1, total: 5, percentage: 80 }
    ],
    subjects: [
      { name: 'Mathematics', present: 42, absent: 2, late: 1, total: 45, percentage: 93.3, trend: '+2%', teacher: 'Mr. Sharma', color: '#3b82f6' },
      { name: 'Science', present: 40, absent: 3, late: 2, total: 45, percentage: 88.9, trend: '+1%', teacher: 'Ms. Gupta', color: '#10b981' },
      { name: 'English', present: 44, absent: 1, late: 0, total: 45, percentage: 97.8, trend: '+3%', teacher: 'Mrs. Verma', color: '#f59e0b' },
      { name: 'Social Studies', present: 38, absent: 4, late: 3, total: 45, percentage: 84.4, trend: '-1%', teacher: 'Mr. Kumar', color: '#8b5cf6' },
      { name: 'Computer Science', present: 43, absent: 1, late: 1, total: 45, percentage: 95.6, trend: '+5%', teacher: 'Ms. Singh', color: '#ec489a' }
    ],
    dailyRecords: [
      { date: '2024-03-18', day: 'Monday', status: 'present', checkIn: '8:05 AM', checkOut: '2:10 PM' },
      { date: '2024-03-19', day: 'Tuesday', status: 'present', checkIn: '8:02 AM', checkOut: '2:08 PM' },
      { date: '2024-03-20', day: 'Wednesday', status: 'present', checkIn: '7:58 AM', checkOut: '2:05 PM' },
      { date: '2024-03-21', day: 'Thursday', status: 'absent', checkIn: '-', checkOut: '-', reason: 'Sick leave' },
      { date: '2024-03-22', day: 'Friday', status: 'late', checkIn: '8:25 AM', checkOut: '2:15 PM', reason: 'Traffic' }
    ],
    alerts: [
      { id: 1, type: 'warning', title: 'Low Attendance in Social Studies', message: 'Below 85%. Please attend regularly.', icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-50' },
      { id: 2, type: 'success', title: '95% Attendance Achieved', message: 'Great job this month!', icon: Star, color: 'text-green-600', bg: 'bg-green-50' }
    ]
  });

  // Helper functions
  const getFilteredData = () => {
    if (selectedPeriod === 'month') {
      const monthData = attendanceData.monthly[selectedMonthIndex];
      return { ...attendanceData.summary, ...monthData };
    } else if (selectedPeriod === 'week') {
      const weekData = attendanceData.weekly[selectedWeek - 1];
      return { ...attendanceData.summary, ...weekData };
    } else {
      // Yearly: use overall summary, but also we might want to show yearly chart (months aggregated)
      return attendanceData.summary;
    }
  };

  const filteredSummary = getFilteredData();

  const filteredSubjects = selectedSubject === 'all' 
    ? attendanceData.subjects 
    : attendanceData.subjects.filter(s => s.name === selectedSubject);

  // Chart data for monthly trend (only months with data)
  const chartLabels = attendanceData.monthly.filter(m => m.percentage > 0).map(m => m.month);
  const chartData = attendanceData.monthly.filter(m => m.percentage > 0).map(m => m.percentage);
  const monthlyChartData = {
    labels: chartLabels,
    datasets: [{ data: chartData, borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 }]
  };

  // Weekly chart data
  const weeklyChartData = {
    labels: attendanceData.weekly.map(w => `Week ${w.week}`),
    datasets: [{ data: attendanceData.weekly.map(w => w.percentage), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', fill: true, tension: 0.4 }]
  };

  // Yearly chart: show monthly percentages for all months in the year (with zero values for future months)
  const yearlyChartData = {
    labels: attendanceData.monthly.map(m => m.month),
    datasets: [{ data: attendanceData.monthly.map(m => m.percentage), borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', fill: true, tension: 0.4 }]
  };

  const overallDoughnutData = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [{ data: [attendanceData.summary.present, attendanceData.summary.absent, attendanceData.summary.late], backgroundColor: ['#10b981', '#ef4444', '#f59e0b'], borderWidth: 0 }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
    scales: { y: { beginAtZero: true, max: 100, grid: { color: '#e5e7eb' } } }
  };
  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
    cutout: '65%'
  };

  // Period navigation
  const handlePrevPeriod = () => {
    if (selectedPeriod === 'month') {
      setSelectedMonthIndex(prev => Math.max(0, prev - 1));
    } else if (selectedPeriod === 'week') {
      setSelectedWeek(prev => Math.max(1, prev - 1));
    } else {
      setSelectedYear(prev => prev - 1);
    }
  };

  const handleNextPeriod = () => {
    if (selectedPeriod === 'month') {
      setSelectedMonthIndex(prev => Math.min(11, prev + 1));
    } else if (selectedPeriod === 'week') {
      setSelectedWeek(prev => Math.min(4, prev + 1));
    } else {
      setSelectedYear(prev => prev + 1);
    }
  };

  const getPeriodLabel = () => {
    if (selectedPeriod === 'month') {
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      return `${monthNames[selectedMonthIndex]} ${selectedYear}`;
    } else if (selectedPeriod === 'week') {
      return `Week ${selectedWeek}, ${selectedYear}`;
    } else {
      return `${selectedYear}`;
    }
  };

  // Export report
  const handleExport = () => {
    const reportData = {
      student: 'Alex Johnson',
      class: 'Class 10 - Section A',
      exportDate: new Date().toISOString(),
      summary: attendanceData.summary,
      monthly: attendanceData.monthly,
      weekly: attendanceData.weekly,
      subjects: attendanceData.subjects,
      dailyRecords: attendanceData.dailyRecords
    };
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = `attendance_report_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    toast.success('Attendance report downloaded!');
  };

  // View details for a subject – open modal
  const handleViewDetails = (subject) => {
    const subjectData = attendanceData.subjects.find(s => s.name === subject);
    if (subjectData) {
      setSelectedSubjectDetails(subjectData);
      setShowDetailsModal(true);
    } else {
      toast.info('Showing detailed attendance');
    }
  };

  // Apply leave
  const handleApplyLeave = () => {
    navigate('/student/leave');
  };

  // Status badge component
  const getStatusBadge = (status) => {
    const styles = {
      present: 'bg-green-100 text-green-700 border-green-200',
      absent: 'bg-red-100 text-red-700 border-red-200',
      late: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    };
    const icons = {
      present: <CheckCircle className="w-3 h-3 mr-1" />,
      absent: <XCircle className="w-3 h-3 mr-1" />,
      late: <Clock className="w-3 h-3 mr-1" />
    };
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {icons[status]} {status}
      </span>
    );
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Attendance Tracker</h1>
          <p className="text-sm text-gray-500">Monitor your academic presence</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {/* View mode toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded ${viewMode === 'card' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`p-2 rounded ${viewMode === 'compact' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
          </div>
          <button onClick={handleExport} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
            <Download className="w-4 h-4" /> Export
          </button>
          <button onClick={handleApplyLeave} className="px-4 py-2 border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-50 flex items-center gap-2">
            <Heart className="w-4 h-4" /> Leave
          </button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Overall</span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{attendanceData.summary.percentage}%</p>
          <p className="text-xs text-gray-500 mt-1">{attendanceData.summary.present} / {attendanceData.summary.totalDays} days</p>
          <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${getProgressColor(attendanceData.summary.percentage)}`} style={{ width: `${attendanceData.summary.percentage}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Best Month</span>
            <Trophy className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-xl font-bold text-gray-800">{attendanceData.summary.bestMonth}</p>
          <p className="text-xs text-green-600">{attendanceData.summary.bestMonthPercentage}% attendance</p>
          <p className="text-xs text-gray-400 mt-1">Highest this year</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Current Streak</span>
            <Zap className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{attendanceData.summary.streak}</p>
          <p className="text-xs text-gray-500">consecutive days</p>
          <p className="text-xs text-green-600 mt-1">Keep it up!</p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Class Rank</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{attendanceData.summary.rank}/{attendanceData.summary.totalStudents}</p>
          <p className="text-xs text-gray-500">in attendance</p>
          <p className="text-xs text-green-600 mt-1">Top 15%</p>
        </div>
      </div>

      {/* Alerts */}
      {attendanceData.alerts.length > 0 && (
        <div className="space-y-2">
          {attendanceData.alerts.map(alert => {
            const IconComponent = alert.icon;
            return (
              <div key={alert.id} className={`${alert.bg} rounded-xl p-3 flex items-start gap-3 border-l-4 border-${alert.color.split('-')[1]}-500`}>
                <IconComponent className={`${alert.color} w-5 h-5 flex-shrink-0 mt-0.5`} />
                <div className="flex-1">
                  <p className={`text-sm font-medium ${alert.color}`}>{alert.title}</p>
                  <p className="text-xs text-gray-600">{alert.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Period Selector */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex bg-gray-100 rounded-lg p-1">
          {['week', 'month', 'year'].map(period => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-1.5 text-sm rounded-md capitalize transition-all ${selectedPeriod === period ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              {period}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handlePrevPeriod} className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
          <span className="text-sm font-medium">{getPeriodLabel()}</span>
          <button onClick={handleNextPeriod} className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
        </div>
        <select
          className="text-sm border rounded-lg px-3 py-1.5"
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        >
          <option value="all">All Subjects</option>
          {attendanceData.subjects.map(s => <option key={s.name}>{s.name}</option>)}
        </select>
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">
              {selectedPeriod === 'week' ? 'Weekly Trend' : selectedPeriod === 'year' ? 'Yearly Trend' : 'Monthly Trend'}
            </h3>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <div className="h-56">
            {selectedPeriod === 'week' && <Line data={weeklyChartData} options={chartOptions} />}
            {selectedPeriod === 'month' && <Line data={monthlyChartData} options={chartOptions} />}
            {selectedPeriod === 'year' && <Line data={yearlyChartData} options={chartOptions} />}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Overall Distribution</h3>
            <PieChart className="w-4 h-4 text-purple-500" />
          </div>
          <div className="h-48">
            <Doughnut data={overallDoughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      {/* Subject Performance Grid */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Subject-wise Performance</h3>
          <button className="text-xs text-indigo-600" onClick={() => handleViewDetails('All Subjects')}>View Details</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filteredSubjects.map(subject => (
            <div key={subject.name} className="p-3 bg-gray-50 rounded-xl text-center hover:shadow-md transition-all cursor-pointer" onClick={() => handleViewDetails(subject.name)}>
              <p className="text-sm font-medium text-gray-700">{subject.name}</p>
              <p className="text-2xl font-bold mt-1" style={{ color: subject.color }}>{subject.percentage}%</p>
              <p className="text-xs text-gray-500 mt-1">{subject.teacher}</p>
              <span className={`text-xs ${subject.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{subject.trend}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Details Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Detailed Subject Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Present</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Absent</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Late</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">%</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSubjects.map(subject => (
                <tr key={subject.name} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-sm font-medium text-gray-800">{subject.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.teacher}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.present}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.absent}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.late}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.total}</td>
                  <td className="px-5 py-3 text-sm font-semibold" style={{ color: subject.color }}>{subject.percentage}%</td>
                  <td className="px-5 py-3 text-sm"><span className={`${subject.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{subject.trend}</span></td>
                  <td className="px-5 py-3 text-sm">
                    <button onClick={() => handleViewDetails(subject.name)} className="text-indigo-600 hover:text-indigo-700">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Records */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Recent Activity</h3>
          <div className="flex gap-1">
            <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">Present</span>
            <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">Absent</span>
            <span className="px-2 py-0.5 text-xs bg-yellow-100 text-yellow-700 rounded-full">Late</span>
          </div>
        </div>
        <div className="space-y-2">
          {attendanceData.dailyRecords.map(record => (
            <div key={record.date} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 text-center">
                  <p className="text-xs font-medium text-gray-500">{new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  <p className="text-[10px] text-gray-400">{record.day}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{record.status === 'present' ? 'Attended' : record.status === 'absent' ? 'Missed' : 'Arrived Late'}</p>
                  <p className="text-xs text-gray-500">Check-in: {record.checkIn} | Check-out: {record.checkOut}</p>
                  {record.reason && <p className="text-xs text-gray-400 mt-0.5">Reason: {record.reason}</p>}
                </div>
              </div>
              {getStatusBadge(record.status)}
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <h3 className="font-semibold">Attendance Tips</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-xl mb-1">⏰</div>
            <p className="text-sm font-medium">Set Alarm</p>
            <p className="text-xs text-white/70">30 min before class</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-xl mb-1">📅</div>
            <p className="text-sm font-medium">Plan Ahead</p>
            <p className="text-xs text-white/70">Mark important dates</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-xl mb-1">📊</div>
            <p className="text-sm font-medium">Track Weekly</p>
            <p className="text-xs text-white/70">Review every Friday</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <div className="text-xl mb-1">💪</div>
            <p className="text-sm font-medium">Stay Consistent</p>
            <p className="text-xs text-white/70">Build the habit</p>
          </div>
        </div>
      </div>

      {/* Subject Details Modal */}
      {showDetailsModal && selectedSubjectDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">{selectedSubjectDetails.name} - Attendance Details</h3>
              <button onClick={() => setShowDetailsModal(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <CheckCircle className="w-5 h-5 mx-auto text-green-600 mb-1" />
                  <p className="text-2xl font-bold text-green-600">{selectedSubjectDetails.present}</p>
                  <p className="text-xs text-gray-500">Present Days</p>
                </div>
                <div className="bg-red-50 rounded-xl p-3 text-center">
                  <XCircle className="w-5 h-5 mx-auto text-red-600 mb-1" />
                  <p className="text-2xl font-bold text-red-600">{selectedSubjectDetails.absent}</p>
                  <p className="text-xs text-gray-500">Absent Days</p>
                </div>
                <div className="bg-yellow-50 rounded-xl p-3 text-center">
                  <Clock className="w-5 h-5 mx-auto text-yellow-600 mb-1" />
                  <p className="text-2xl font-bold text-yellow-600">{selectedSubjectDetails.late}</p>
                  <p className="text-xs text-gray-500">Late Days</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <BarChart className="w-5 h-5 mx-auto text-purple-600 mb-1" />
                  <p className="text-2xl font-bold text-purple-600">{selectedSubjectDetails.percentage}%</p>
                  <p className="text-xs text-gray-500">Overall</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-sm text-gray-600"><span className="font-medium">Teacher:</span> {selectedSubjectDetails.teacher}</p>
                <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Trend:</span> <span className={selectedSubjectDetails.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{selectedSubjectDetails.trend}</span></p>
                <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Total Days:</span> {selectedSubjectDetails.total}</p>
              </div>
              <button onClick={() => setShowDetailsModal(false)} className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentAttendance;
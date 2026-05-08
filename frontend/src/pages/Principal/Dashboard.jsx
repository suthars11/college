import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  BarChart3,
  Clock,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Bell,
  FileText,
  Eye
} from 'lucide-react';
import StatCard from './StatCard';
import { getAdmissionRequests } from '../../services/api/principalApi';

const PrincipalDashboard = () => {
   const navigate = useNavigate();
  const [admissionRequests, setAdmissionRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  
  // Dummy statistics data - Note: school_id will be added when API integration happens
  const stats = {
    totalStudents: 2845,
    studentsChange: '+5.2%',
    studentsUp: true,
    attendancePercentage: 94.5,
    attendanceChange: '+2.1%',
    attendanceUp: true,
    pendingApprovals: 12,
    approvalsChange: '-3.8%',
    approvalsUp: false,
    upcomingEvents: 8,
    eventsChange: '+1.2%',
    eventsUp: true
  };

  // Dummy recent notices - school_id needed for API
  const recentNotices = [
    {
      id: 1,
      title: 'Annual Sports Day - March 25th',
      date: '2026-03-18',
      type: 'event'
    },
    {
      id: 2,
      title: 'Parent-Teacher Conference Scheduled',
      date: '2026-03-17',
      type: 'meeting'
    },
    {
      id: 3,
      title: 'Exam Hall Allocation Notice',
      date: '2026-03-16',
      type: 'exam'
    }
  ];

  // Dummy low attendance alerts - school_id needed for API
  const lowAttendanceAlerts = [
    {
      id: 1,
      studentName: 'Aarav Kumar',
      admissionNo: 'STU001',
      class: 'X-A',
      attendance: 68.5
    },
    {
      id: 2,
      studentName: 'Anjali Singh',
      admissionNo: 'STU004',
      class: 'XI-B',
      attendance: 72.3
    },
    {
      id: 3,
      studentName: 'Neha Iyer',
      admissionNo: 'STU010',
      class: 'XII-A',
      attendance: 65.8
    }
  ];

  // Fetch admission requests
  useEffect(() => {
    fetchAdmissionRequests();
  }, []);

  const fetchAdmissionRequests = async () => {
    setLoadingRequests(true);
    try {
      const response = await getAdmissionRequests({ status: 'pending', limit: 5 });
      setAdmissionRequests(response.data || []);
    } catch (error) {
      console.error('Error fetching admission requests:', error);
      // Fallback dummy data for demo
      setAdmissionRequests([
        {
          _id: '1',
          applicationId: 'APP-2024001',
          parent: { fullName: 'Rajesh Kumar' },
          students: [{ fullName: 'Aarav Kumar' }],
          createdAt: new Date().toISOString(),
          status: 'pending'
        },
        {
          _id: '2',
          applicationId: 'APP-2024002',
          parent: { fullName: 'Neha Sharma' },
          students: [{ fullName: 'Anjali Sharma' }],
          createdAt: new Date().toISOString(),
          status: 'pending'
        },
        {
          _id: '3',
          applicationId: 'APP-2024003',
          parent: { fullName: 'Vikram Singh' },
          students: [{ fullName: 'Rahul Singh' }],
          createdAt: new Date().toISOString(),
          status: 'pending'
        }
      ]);
    } finally {
      setLoadingRequests(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleViewRequest = (requestId) => {
     navigate(`/principal/admissions/request`)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your school overview.</p>
        </div>

        {/* Summary Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Students Enrolled"
            value={stats.totalStudents.toLocaleString()}
            icon={Users}
            trend={stats.studentsChange}
            trendUp={stats.studentsUp}
            color="text-blue-600"
            bgColor="bg-blue-50"
          />
          <StatCard
            title="Today's Attendance %"
            value={`${stats.attendancePercentage}%`}
            icon={BarChart3}
            trend={stats.attendanceChange}
            trendUp={stats.attendanceUp}
            color="text-green-600"
            bgColor="bg-green-50"
          />
          <StatCard
            title="Pending Approvals"
            value={stats.pendingApprovals}
            icon={Clock}
            trend={stats.approvalsChange}
            trendUp={stats.approvalsUp}
            color="text-orange-600"
            bgColor="bg-orange-50"
          />
          <StatCard
            title="Upcoming Events"
            value={stats.upcomingEvents}
            icon={Calendar}
            trend={stats.eventsChange}
            trendUp={stats.eventsUp}
            color="text-purple-600"
            bgColor="bg-purple-50"
          />
        </div>

        {/* Three Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Recent Notices */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <Bell size={24} className="text-blue-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Recent Notices</h2>
                <p className="text-sm text-gray-500">Latest school notifications</p>
              </div>
            </div>

            <div className="space-y-4">
              {recentNotices.length > 0 ? (
                recentNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">
                          {notice.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(notice.date)}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${
                        notice.type === 'event'
                          ? 'bg-purple-100 text-purple-700'
                          : notice.type === 'meeting'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {notice.type.charAt(0).toUpperCase() + notice.type.slice(1)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Bell size={32} className="mx-auto mb-3 opacity-50" />
                  <p>No notices yet</p>
                </div>
              )}
            </div>

            <button className="w-full mt-6 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
              View All Notices
            </button>
          </div>

          {/* Admission Requests - New Section */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <FileText size={24} className="text-indigo-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Admission Requests</h2>
                <p className="text-sm text-gray-500">New student applications pending</p>
              </div>
            </div>

            <div className="space-y-4">
              {loadingRequests ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-2">Loading...</p>
                </div>
              ) : admissionRequests.length > 0 ? (
                admissionRequests.map((request) => (
                  <div
                    key={request._id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm group-hover:text-indigo-600 transition-colors">
                          {request.parent?.fullName || 'Unknown Parent'}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          Student: {request.students?.[0]?.fullName || 'N/A'} | ID: {request.applicationId}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {formatDate(request.createdAt)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleViewRequest(request._id)}
                        className="flex items-center gap-1 px-3 py-1.5 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors text-sm"
                      >
                        <Eye size={14} />
                        View
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText size={32} className="mx-auto mb-3 opacity-50" />
                  <p>No admission requests</p>
                </div>
              )}
            </div>

            {admissionRequests.length > 0 && (
              <button 
                onClick={() => window.open('/principal/admission-requests', '_blank')}
                className="w-full mt-6 px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition-colors"
              >
                View All Requests
              </button>
            )}
          </div>

          {/* Low Attendance Alerts */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle size={24} className="text-red-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Low Attendance Alerts</h2>
                <p className="text-sm text-gray-500">Students below 75% threshold</p>
              </div>
            </div>

            <div className="space-y-4">
              {lowAttendanceAlerts.length > 0 ? (
                lowAttendanceAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-4 border border-red-200 bg-red-50 rounded-lg hover:border-red-400 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm">
                          {alert.studentName}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1">
                          Admission: {alert.admissionNo} | {alert.class}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold text-lg ${
                          alert.attendance < 60
                            ? 'text-red-600'
                            : alert.attendance < 70
                            ? 'text-orange-600'
                            : 'text-yellow-600'
                        }`}>
                          {alert.attendance}%
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          alert.attendance < 60
                            ? 'bg-red-600'
                            : alert.attendance < 70
                            ? 'bg-orange-600'
                            : 'bg-yellow-600'
                        }`}
                        style={{ width: `${alert.attendance}%` }}
                      ></div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <AlertTriangle size={32} className="mx-auto mb-3 opacity-50" />
                  <p>No low attendance alerts</p>
                </div>
              )}
            </div>

            <button className="w-full mt-6 px-4 py-2 text-red-600 border border-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors">
              View Attendance Reports
            </button>
          </div>
        </div>

        {/* Quick Stats Footer */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-6">At a Glance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">284</p>
              <p className="text-sm text-gray-600 mt-2">Total Teachers</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">42</p>
              <p className="text-sm text-gray-600 mt-2">Active Classes</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">18</p>
              <p className="text-sm text-gray-600 mt-2">Pending Approvals</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrincipalDashboard;
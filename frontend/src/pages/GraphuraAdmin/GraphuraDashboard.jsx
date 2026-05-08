import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  School, Users, TrendingUp, DollarSign, Calendar,
  ArrowUp, ArrowDown, Download, RefreshCw,
  Building2, UserCheck, Clock, Activity, CheckCircle,
  XCircle, Eye, AlertCircle, Filter, Search,
  ChevronDown, ChevronUp, Printer, FileSpreadsheet,
  Mail, Phone, MapPin, Award, Star
} from 'lucide-react';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import * as api from '../../services/api/graphuraApi';

const GraphuraDashboard = () => {
  const [platformAnalytics, setPlatformAnalytics] = useState(null);
  const [schools, setSchools] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [timeRange, setTimeRange] = useState('month');
  const [selectedChart, setSelectedChart] = useState('schools');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('pending');
  const [exporting, setExporting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [localRequests, setLocalRequests] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  const [recentActivities, setRecentActivities] = useState([]);
  const [userActivity, setUserActivity] = useState([]);
  const [platformDistribution, setPlatformDistribution] = useState([]);



  // Initialize local requests from API
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setRefreshing(true);
    try {
      const [analyticsRes, schoolsRes, usersRes, requestsRes] = await Promise.allSettled([
        api.fetchPlatformAnalytics(),
        api.fetchAllOrganizations(),
        api.fetchAllUsers(),
        api.fetchOrganizationRequests()
      ]);

      if (analyticsRes.status === 'fulfilled' && analyticsRes.value.data?.data) {
        const analytics = analyticsRes.value.data.data;
        setPlatformAnalytics(analytics);
        setRecentActivities(analytics.recentActivitiesFeed || []);
        setUserActivity(analytics.userActivity7Days || []);
        setPlatformDistribution(analytics.schoolDistribution || []);
      }
      if (schoolsRes.status === 'fulfilled') setSchools(schoolsRes.value.data?.data || []);
      if (usersRes.status === 'fulfilled') setUsers(usersRes.value.data?.data || []);
      
      if (requestsRes.status === 'fulfilled') {
        const reqs = requestsRes.value.data?.data?.requests || [];
        setLocalRequests(reqs);
      }

      toast.success('Dashboard refreshed successfully!');
    } catch (error) {
      console.error('Refresh error:', error);
      toast.error('Failed to refresh data');
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const handleApprove = async (request) => {
    try {
      await api.approveOrganizationRequest(request._id || request.id);
      toast.success(`${request.schoolName} approved successfully!`);
      fetchAllData();
    } catch (error) {
      console.error('Approve error:', error);
      toast.error(error.response?.data?.message || 'Failed to approve request');
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    
    try {
      await api.rejectOrganizationRequest(selectedRequest._id || selectedRequest.id, rejectReason);
      toast.success(`${selectedRequest.schoolName} rejected successfully`);
      setShowRejectModal(false);
      setRejectReason('');
      fetchAllData();
    } catch (error) {
      console.error('Reject error:', error);
      toast.error(error.response?.data?.message || 'Failed to reject request');
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const exportData = {
        schools: schools || [],
        users: users || [],
        analytics: platformAnalytics || {},
        pendingRequests: localRequests.filter(r => r.status === 'pending'),
        timestamp: new Date().toISOString()
      };
      
      const workbook = XLSX.utils.book_new();
      const schoolsSheet = XLSX.utils.json_to_sheet(exportData.schools);
      XLSX.utils.book_append_sheet(workbook, schoolsSheet, 'Schools');
      const usersSheet = XLSX.utils.json_to_sheet(exportData.users);
      XLSX.utils.book_append_sheet(workbook, usersSheet, 'Users');
      const pendingSheet = XLSX.utils.json_to_sheet(exportData.pendingRequests);
      XLSX.utils.book_append_sheet(workbook, pendingSheet, 'Pending Requests');
      const analyticsSheet = XLSX.utils.json_to_sheet([exportData.analytics]);
      XLSX.utils.book_append_sheet(workbook, analyticsSheet, 'Analytics');
      
      XLSX.writeFile(workbook, `graphura_dashboard_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
      toast.success('Report exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export report');
    } finally {
      setExporting(false);
    }
  };

  const [growthData, setGrowthData] = useState([
    { month: 'Current', schools: 0, students: 0, teachers: 0, active: 0 }
  ]);

  useEffect(() => {
    if (platformAnalytics?.metricsSnapshot) {
      setGrowthData([
        { 
          month: format(new Date(), 'MMM'), 
          schools: platformAnalytics.metricsSnapshot.totalOrganizations, 
          students: platformAnalytics.metricsSnapshot.totalStudents,
          teachers: platformAnalytics.metricsSnapshot.totalTeachers,
          active: platformAnalytics.metricsSnapshot.activeOrganizations
        }
      ]);
    }
  }, [platformAnalytics]);

  const getChartData = () => growthData;

  const getXAxisKey = () => 'month';

  const stats = platformAnalytics ? {
    totalSchools: platformAnalytics.totalOrganizations,
    activeSchools: platformAnalytics.activeOrganizations,
    totalStudents: platformAnalytics.totalStudents,
    totalTeachers: platformAnalytics.totalTeachers,
    totalUsers: platformAnalytics.totalStudents + platformAnalytics.totalTeachers,
    monthlyGrowth: 0,
    revenue: 0,
    revenueGrowth: 0
  } : {
    totalSchools: 0,
    activeSchools: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalUsers: 0,
    monthlyGrowth: 0,
    revenue: 0,
    revenueGrowth: 0
  };

  const pendingRequests = (localRequests || []).filter(r => r?.status === 'pending');
  const approvedRequests = (localRequests || []).filter(r => r?.status === 'approved');
  const rejectedRequests = (localRequests || []).filter(r => r?.status === 'rejected');

  const filteredRequests = (localRequests || []).filter(request => {
    const matchesSearch = (request?.schoolName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (request?.city || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (request?.email || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request?.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getPlanBadge = (plan) => {
    switch(plan) {
      case 'Premium':
        return <span className="px-2 py-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs flex items-center gap-1"><Star className="w-3 h-3" /> Premium</span>;
      case 'Standard':
        return <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">Standard</span>;
      default:
        return <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">Basic</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      case 'approved':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Approved</span>;
      case 'rejected':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1"><XCircle className="w-3 h-3" /> Rejected</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{status}</span>;
    }
  };

  const statCards = [
    { title: 'Total Schools', value: stats.totalSchools, change: 'Live', trend: 'up', icon: School, bgColor: 'bg-indigo-50', textColor: 'text-indigo-600' },
    { title: 'Active Schools', value: stats.activeSchools, change: 'Live', trend: 'up', icon: Building2, bgColor: 'bg-green-50', textColor: 'text-green-600' },
    { title: 'Total Students', value: stats.totalStudents?.toLocaleString() || '0', change: 'Live', trend: 'up', icon: Users, bgColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { title: 'Total Teachers', value: stats.totalTeachers?.toLocaleString() || '0', change: 'Live', trend: 'up', icon: UserCheck, bgColor: 'bg-purple-50', textColor: 'text-purple-600' },
    { title: 'Platform Revenue', value: `₹${((stats.revenue || 0) / 1000).toFixed(1)}K`, change: '0%', trend: 'up', icon: DollarSign, bgColor: 'bg-yellow-50', textColor: 'text-yellow-600' },
    { title: 'Pending Requests', value: pendingRequests.length, change: 'New', trend: pendingRequests.length > 0 ? 'up' : 'down', icon: Clock, bgColor: 'bg-orange-50', textColor: 'text-orange-600' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, Admin! Here's what's happening with your platform today.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchAllData}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Exporting...' : 'Export Report'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.textColor}`} />
              </div>
              <span className={`text-xs font-medium ${stat.trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-2 py-1 rounded-full`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Pending Requests Section - Displayed Directly */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Pending School Registration Requests</h2>
                <p className="text-sm text-orange-100 mt-1">Review and approve/reject school registrations</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="bg-white/20 rounded-lg px-3 py-1">
                <span className="text-white font-bold text-lg">{pendingRequests.length}</span>
                <span className="text-white text-sm ml-1">Pending</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by school name, city, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="pending">Pending Only</option>
              <option value="all">All Requests</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Requests List */}
        <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-5 hover:bg-gray-50 transition-all ${request.status === 'pending' ? 'bg-white' : 'bg-gray-50/50'}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Left Section - School Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                          <School className="w-5 h-5 text-indigo-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{request.schoolName}</h3>
                      </div>
                      {getPlanBadge(request.subscriptionPlan)}
                      {getStatusBadge(request.status)}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {request.email}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {request.phone}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {request.city}, {request.state}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4 text-gray-400" />
                        Students: {request.studentCount}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <UserCheck className="w-4 h-4 text-gray-400" />
                        Teachers: {request.teacherCount}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        Applied: {format(new Date(request.submittedDate), 'dd MMM yyyy')}
                      </div>
                    </div>

                    {/* Expandable Details */}
                    {expandedId === request.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">School Details</p>
                            <div className="space-y-1 text-sm text-gray-600">
                              <p><span className="font-medium">Registration No:</span> {request.registrationNumber}</p>
                              <p><span className="font-medium">Board:</span> {request.board}</p>
                              <p><span className="font-medium">Established:</span> {request.establishedYear}</p>
                              <p><span className="font-medium">Website:</span> {request.website}</p>
                              <p><span className="font-medium">Address:</span> {request.address}</p>
                              <p><span className="font-medium">Pincode:</span> {request.pincode}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">Principal Details</p>
                            <div className="space-y-1 text-sm text-gray-600">
                              <p><span className="font-medium">Name:</span> {request.principalName}</p>
                              <p><span className="font-medium">Email:</span> {request.principalEmail}</p>
                              <p><span className="font-medium">Phone:</span> {request.principalPhone}</p>
                            </div>
                            {request.documents && (
                              <div className="mt-3">
                                <p className="text-sm font-medium text-gray-700 mb-1">Documents</p>
                                <div className="flex flex-wrap gap-2">
                                  {request.documents.map((doc, idx) => (
                                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                      {doc}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Section - Action Buttons */}
                  <div className="flex gap-2 items-start">
                    <button
                      onClick={() => setExpandedId(expandedId === request.id ? null : request.id)}
                      className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {request.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(request)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowRejectModal(true);
                          }}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <School className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No school requests found</p>
              <p className="text-xs text-gray-400 mt-1">All caught up!</p>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h2 className="text-lg font-bold text-gray-800">Platform Growth</h2>
            <div className="flex gap-2">
              <select
                value={selectedChart}
                onChange={(e) => setSelectedChart(e.target.value)}
                className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="schools">Schools</option>
                <option value="students">Students</option>
                <option value="teachers">Teachers</option>
                <option value="revenue">Revenue</option>
              </select>
              <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                {['week', 'month', 'year'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      timeRange === range
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={getChartData()}>
              <defs>
                <linearGradient id={`color${selectedChart}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={getXAxisKey()} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey={selectedChart} stroke="#4F46E5" fillOpacity={1} fill={`url(#color${selectedChart})`} name={selectedChart.charAt(0).toUpperCase() + selectedChart.slice(1)} />
              <Line type="monotone" dataKey="active" stroke="#10B981" name="Active" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* School Distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">School Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={platformDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {platformDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {platformDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-600">{item.name}</span>
                <span className="text-xs font-medium text-gray-800 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Activity & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">User Activity (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="active" fill="#4F46E5" name="Active Users" radius={[8, 8, 0, 0]} />
              <Bar dataKey="new" fill="#10B981" name="New Users" radius={[8, 8, 0, 0]} />
              <Bar dataKey="returning" fill="#F59E0B" name="Returning Users" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Recent Activities</h2>
            <button className="text-sm text-indigo-600 hover:text-indigo-700">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'school' ? 'bg-blue-50' :
                  activity.type === 'user' ? 'bg-green-50' :
                  activity.type === 'subscription' ? 'bg-purple-50' : 'bg-yellow-50'
                }`}>
                  {activity.type === 'school' && <School className="w-4 h-4 text-blue-600" />}
                  {activity.type === 'user' && <Users className="w-4 h-4 text-green-600" />}
                  {activity.type === 'subscription' && <DollarSign className="w-4 h-4 text-purple-600" />}
                  {activity.type === 'alert' && <Activity className="w-4 h-4 text-yellow-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{format(new Date(activity.time), 'h:mm a, dd MMM')}</p>
                </div>
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  activity.status === 'approved' ? 'bg-green-100 text-green-700' :
                  activity.status === 'active' ? 'bg-green-100 text-green-700' :
                  activity.status === 'success' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      <AnimatePresence>
        {showRejectModal && selectedRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowRejectModal(false)}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Reject School Request</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Are you sure you want to reject <span className="font-medium">{selectedRequest.schoolName}</span>'s registration request?
                </p>
                <textarea
                  rows="3"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Please provide a reason for rejection..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 mb-4"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRejectModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Reject Request
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Loading State */}
      {(loading?.platformAnalytics || refreshing) && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Syncing data...</span>
        </div>
      )}
    </div>
  );
};

export default GraphuraDashboard;
import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Users, School, DollarSign, Calendar,
  Download, RefreshCw, ArrowUp, ArrowDown,
  BarChart3, PieChart, LineChart, Activity,
  UserCheck, UserPlus, Eye, Clock, AlertCircle
} from 'lucide-react';
import * as graphuraApi from '../../services/api/graphuraApi';
import { 
  Line, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, PieChart as RePieChart, 
  Pie, Cell, ComposedChart, BarChart
} from 'recharts';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const PlatformAnalytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  
  const [dateRange, setDateRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const fetchAnalytics = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    
    setError(null);
    try {
      const response = await graphuraApi.fetchPlatformAnalytics();
      setData(response.data.data);
    } catch (err) {
      console.error("Analytics fetch error:", err);
      setError("Failed to load platform analytics");
      toast.error("Unable to load latest analytics");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  // Enhanced Mock trend data (as backend doesn't provide historical data yet)
  const monthlyTrendData = [
    { month: 'Jan', schools: 12, students: 1250, revenue: 25000, growth: 5 },
    { month: 'Feb', schools: 15, students: 1850, revenue: 32000, growth: 8 },
    { month: 'Mar', schools: 18, students: 2450, revenue: 38000, growth: 10 },
    { month: 'Apr', schools: 22, students: 3150, revenue: 45000, growth: 12 },
    { month: 'May', schools: 28, students: 4250, revenue: 52000, growth: 15 },
    { month: 'Jun', schools: 32, students: 4850, revenue: 58000, growth: 18 }
  ];

  const engagementData = [
    { day: 'Mon', active: 1250, new: 85, returning: 1165 },
    { day: 'Tue', active: 1380, new: 92, returning: 1288 },
    { day: 'Wed', active: 1420, new: 78, returning: 1342 },
    { day: 'Thu', active: 1510, new: 105, returning: 1405 },
    { day: 'Fri', active: 1650, new: 112, returning: 1538 },
    { day: 'Sat', active: 1420, new: 68, returning: 1352 },
    { day: 'Sun', active: 980, new: 45, returning: 935 }
  ];

  const topSchools = [
    { name: 'Delhi Public School', students: 2500, revenue: 4999, growth: 15 },
    { name: 'St. Mary\'s School', students: 1800, revenue: 2999, growth: 12 },
    { name: 'Green Valley School', students: 1200, revenue: 999, growth: 8 }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium animate-pulse">Gathering platform insights...</p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-bold text-gray-800">Connection Error</h3>
        <p className="text-gray-500 max-w-xs mx-auto mt-2">{error}</p>
        <button 
          onClick={() => fetchAnalytics()}
          className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  const snapshot = data?.metricsSnapshot || {};
  const boardDistribution = data?.schoolDistribution || [
    { name: 'CBSE', value: 0, color: '#4F46E5' },
    { name: 'ICSE', value: 0, color: '#10B981' },
    { name: 'Others', value: 0, color: '#F59E0B' }
  ];

  const statsCards = [
    {
      title: 'Total Schools',
      value: snapshot.totalSchools || snapshot.totalOrganizations || 0,
      change: '+12%',
      icon: School,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Active Schools',
      value: snapshot.activeOrganizations || 0,
      change: '+5%',
      icon: School,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Total Students',
      value: (snapshot.totalStudents || 0).toLocaleString(),
      change: '+18%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Teachers',
      value: (snapshot.totalTeachers || 0).toLocaleString(),
      change: '+8%',
      icon: UserCheck,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Total Revenue',
      value: `₹${((snapshot.totalRevenue || 0) / 1000).toFixed(1)}K`,
      change: '+15%',
      icon: DollarSign,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Growth Rate',
      value: `${snapshot.growth || 12.5}%`,
      change: '+2%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Platform Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Comprehensive analytics and insights</p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button
            onClick={() => fetchAnalytics(true)}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Platform Growth Trend</h2>
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={monthlyTrendData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              yAxisId="left" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(v) => `₹${v/1000}k`}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
            <Area 
              yAxisId="left" 
              type="monotone" 
              dataKey="students" 
              stroke="#4F46E5" 
              fill="url(#colorRevenue)" 
              name="Total Students" 
              strokeWidth={3}
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="revenue" 
              stroke="#10B981" 
              name="Revenue (₹)" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Bar 
              yAxisId="left" 
              dataKey="schools" 
              fill="#F59E0B" 
              name="New Schools" 
              radius={[4, 4, 0, 0]} 
              barSize={20}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">User Engagement</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
              <Tooltip cursor={{ fill: '#F9FAFB' }} />
              <Legend verticalAlign="top" align="right" />
              <Bar dataKey="active" fill="#4F46E5" name="Active Users" radius={[4, 4, 0, 0]} />
              <Bar dataKey="new" fill="#10B981" name="New Users" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* School Distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">School Distribution by Board</h2>
          <ResponsiveContainer width="100%" height={250}>
            <RePieChart>
              <Pie
                data={boardDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {boardDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </RePieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {boardDistribution?.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-600">{item.name}</span>
                <span className="text-xs font-medium text-gray-800 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Schools */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Top Performing Schools</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">School Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Students</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Revenue</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topSchools.map((school, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">{school.name}</td>
                  <td className="px-4 py-3 text-gray-600 font-medium">{school.students.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600 font-medium">₹{school.revenue.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className="text-green-600 font-bold flex items-center gap-1">
                      <ArrowUp className="w-3 h-3" />
                      {school.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlatformAnalytics;
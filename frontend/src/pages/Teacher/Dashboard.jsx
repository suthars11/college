import React from 'react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  Calendar,
  TrendingUp,
  Clock,
  MapPin,
  Bell,
  MessageSquare,
  Award,
  CheckCircle,
  UserCheck,
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import { PieChartComponent } from '../../components/teacher/Charts';
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  LineChart,
  Line,
} from 'recharts';

const Dashboard = () => {
  const summaryCards = [
    { 
      title: 'Total Classes', 
      value: '8', 
      icon: BookOpen, 
      trend: '+2 this week',
      trendUp: true,
      gradient: 'from-blue-600 to-blue-500'
    },
    { 
      title: 'Total Students', 
      value: '245', 
      icon: Users, 
      trend: '+12 this month',
      trendUp: true,
      gradient: 'from-blue-600 to-sky-500'
    },
    { 
      title: 'Pending Assignments', 
      value: '32', 
      icon: FileText, 
      trend: '8 due today',
      trendUp: false,
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Upcoming Classes', 
      value: '4', 
      icon: Calendar, 
      trend: 'Next in 30 min',
      trendUp: true,
      gradient: 'from-blue-600 to-indigo-500'
    }
  ];

  const schedule = [
    { 
      subject: 'Mathematics', 
      class: 'Grade 10-A', 
      time: '09:00 AM', 
      room: 'Room 101', 
      status: 'upcoming',
      color: 'blue'
    },
    { 
      subject: 'Physics', 
      class: 'Grade 11-B', 
      time: '11:00 AM', 
      room: 'Lab 3', 
      status: 'next',
      color: 'purple'
    },
    { 
      subject: 'Chemistry', 
      class: 'Grade 12-A', 
      time: '02:00 PM', 
      room: 'Lab 1', 
      status: 'upcoming',
      color: 'green'
    },
  ];

  const attendanceData = [
    { name: 'Present', value: 85, color: '#10B981' },
    { name: 'Absent', value: 12, color: '#EF4444' },
    { name: 'Late', value: 3, color: '#F59E0B' }
  ];

  const weeklyAttendance = [
    { day: 'Mon', present: 42, absent: 3, late: 2 },
    { day: 'Tue', present: 40, absent: 5, late: 2 },
    { day: 'Wed', present: 43, absent: 2, late: 2 },
    { day: 'Thu', present: 41, absent: 4, late: 2 },
    { day: 'Fri', present: 39, absent: 6, late: 2 },
  ];

  const recentActivities = [
    { 
      icon: FileText, 
      text: 'John Doe submitted Mathematics assignment',
      time: '5 minutes ago',
      color: 'text-blue-500',
      bgColor: 'bg-blue-100'
    },
    { 
      icon: CheckCircle, 
      text: 'Attendance marked for Grade 10-A',
      time: '1 hour ago',
      color: 'text-green-500',
      bgColor: 'bg-green-100'
    },
    { 
      icon: Award, 
      text: 'Grades updated for Physics exam',
      time: '2 hours ago',
      color: 'text-purple-500',
      bgColor: 'bg-purple-100'
    },
    { 
      icon: Bell, 
      text: 'Announcement posted for Grade 11-B',
      time: '3 hours ago',
      color: 'text-orange-500',
      bgColor: 'bg-orange-100'
    },
    { 
      icon: MessageSquare, 
      text: 'New message from Sarah Johnson',
      time: '5 hours ago',
      color: 'text-pink-500',
      bgColor: 'bg-pink-100'
    }
  ];

  const subjectColors = {
    blue: '#3B82F6',
    purple: '#8B5CF6',
    green: '#10B981'
  };

  const performanceMetricsData = [
    { month: 'Jan', attendance: 89, assignmentRate: 84, avgScore: 78 },
    { month: 'Feb', attendance: 91, assignmentRate: 86, avgScore: 80 },
    { month: 'Mar', attendance: 88, assignmentRate: 83, avgScore: 79 },
    { month: 'Apr', attendance: 92, assignmentRate: 88, avgScore: 82 },
    { month: 'May', attendance: 90, assignmentRate: 89, avgScore: 84 },
    { month: 'Jun', attendance: 93, assignmentRate: 91, avgScore: 86 },
  ];

  return (
    <div className="space-y-6 text-gray-900">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-500">Welcome back, Mr. Smith! Here's what's happening today.</p>
        </div>
        <div className="flex space-x-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-600">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => (
          <Card key={index} gradient={true} className={`bg-gradient-to-br ${card.gradient}`}>
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-white/80 text-sm">{card.title}</p>
                  <p className="text-white text-3xl font-bold mt-2">{card.value}</p>
                  <p className={`text-white/60 text-xs mt-2 flex items-center`}>
                    <TrendingUp className={`w-3 h-3 mr-1 ${!card.trendUp && 'transform rotate-180'}`} />
                    {card.trend}
                  </p>
                </div>
                <card.icon className="w-12 h-12 text-white/30" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div 
                  key={index} 
                  className="group flex items-center justify-between rounded-xl bg-gray-50 p-4 transition-all hover:bg-gray-100"
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-2 rounded-full" style={{ backgroundColor: subjectColors[item.color] || '#3B82F6' }} />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">{item.subject}</h3>
                        {item.status === 'next' && (
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-600">
                            Next
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{item.class}</p>
                      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.time}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {item.room}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 
                    text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity
                    hover:shadow-lg transform hover:scale-105">
                    Start Class
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Attendance Overview */}
        <Card>
          <div className="p-6">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Attendance Overview</h2>
            <PieChartComponent data={attendanceData} height={200} />
            <div className="grid grid-cols-3 gap-2 mt-4">
              {attendanceData.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: item.color }} />
                  </div>
                  <p className="mt-1 text-sm font-medium text-gray-700">{item.value}%</p>
                  <p className="text-xs text-gray-500">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly Attendance and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Attendance Chart */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Weekly Attendance</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyAttendance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.5rem',
                      color: '#0f172a',
                      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="present" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="absent" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="late" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Recent Activities */}
        <Card>
          <div className="p-6">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Recent Activities</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                    <activity.icon className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{activity.text}</p>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                  {index === 0 && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Metrics Graph */}
      <Card>
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Performance Metrics</h2>
            <span className="inline-flex items-center rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
              <UserCheck className="mr-1.5 h-3.5 w-3.5" />
              Last 6 Months
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceMetricsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.5rem',
                    color: '#0f172a',
                    boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="attendance" stroke="#3B82F6" strokeWidth={3} name="Attendance %" />
                <Line type="monotone" dataKey="assignmentRate" stroke="#10B981" strokeWidth={3} name="Assignment Completion %" />
                <Line type="monotone" dataKey="avgScore" stroke="#8B5CF6" strokeWidth={3} name="Average Score %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card>
        <div className="p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 bg-blue-50 text-blue-600 
              rounded-xl hover:shadow-md hover:bg-blue-100 transition-all duration-200
              flex flex-col items-center space-y-2">
              <Users className="w-6 h-6" />
              <span className="text-sm">Mark Attendance</span>
            </button>
            <button className="p-4 bg-sky-50 text-sky-700 
              rounded-xl hover:shadow-md hover:bg-sky-100 transition-all duration-200
              flex flex-col items-center space-y-2">
              <FileText className="w-6 h-6" />
              <span className="text-sm">Create Assignment</span>
            </button>
            <button className="p-4 bg-indigo-50 text-indigo-700 
              rounded-xl hover:shadow-md hover:bg-indigo-100 transition-all duration-200
              flex flex-col items-center space-y-2">
              <BookOpen className="w-6 h-6" />
              <span className="text-sm">Upload Material</span>
            </button>
            <button className="p-4 bg-blue-50 text-blue-700 
              rounded-xl hover:shadow-md hover:bg-blue-100 transition-all duration-200
              flex flex-col items-center space-y-2">
              <Bell className="w-6 h-6" />
              <span className="text-sm">Post Announcement</span>
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;

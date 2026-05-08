import React from 'react';
import { Bell, BookOpen, FileText, Calendar, Plus, CreditCard, TrendingUp, TrendingDown, Clock as ClockIcon, CheckCircle, XCircle, Eye, Target, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const NoticesFinance = ({
  filterType,
  setFilterType,
  getFilteredNotices,
  setShowNoticeForm,
  addNotification,
  financialSummary,
  leaveRequests,
  handleApproveLeave,
  handleRejectLeave,
  performanceData,
  subjectPerformanceData
}) => {
  const paymentMethods = [
    { label: 'Online', percentage: 65, color: 'bg-blue-500' },
    { label: 'Cash',   percentage: 25, color: 'bg-green-500' },
    { label: 'Cheque', percentage: 10, color: 'bg-purple-500' },
  ];

  return (
    <>
      {/* Row 1: Notice Board | Financial Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Notice Board */}
        <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg flex items-center">
              <Bell className="w-5 h-5 mr-2 text-orange-600" />
              Notice Board
            </h3>
            <div className="flex items-center space-x-2">
              <select value={filterType} onChange={(e) => { setFilterType(e.target.value); addNotification(`Filter changed to: ${e.target.value === 'all' ? 'All Categories' : e.target.value}`, 'success'); }}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">All Categories</option>
                <option value="academic">Academic</option>
                <option value="exam">Exam</option>
                <option value="event">Event</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-2 flex-1">
            {getFilteredNotices().map((notice) => (
              <div key={notice.id} className="group p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${notice.category === 'academic' ? 'bg-blue-100 text-blue-600' : notice.category === 'exam' ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'}`}>
                      {notice.category === 'academic' ? <BookOpen className="w-5 h-5" /> : notice.category === 'exam' ? <FileText className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
                    </div>
                    <div>
                      <h5 className="font-medium group-hover:text-blue-600 transition-colors">{notice.title}</h5>
                      <p className="text-xs text-gray-500 mt-1">Added: {notice.date} • {notice.views} views</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full whitespace-nowrap ${notice.priority === 'high' ? 'bg-red-100 text-red-600' : notice.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                    {notice.daysLeft} days left
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <button onClick={() => setShowNoticeForm(true)} className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
              <Plus className="w-4 h-4 mr-1" /> Add Notice
            </button>
            <span className="text-xs text-gray-400">{getFilteredNotices().length} notices</span>
          </div>
        </div>

        {/* Financial Overview */}
        <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow h-full flex flex-col">
          <h3 className="font-semibold text-lg mb-6 flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-green-600" />
            Financial Overview
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {financialSummary.map((item) => {
              const Icon = item.icon;
              const trendUp = item.trend.startsWith('+');
              return (
                <div key={item.id} className={`${item.bgColor} p-5 rounded-xl hover:shadow-md transition-all cursor-pointer group`}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 bg-white rounded-lg group-hover:scale-110 transition-transform">
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <span className={`flex items-center text-xs ${trendUp ? 'text-green-600' : 'text-red-600'} bg-white px-2 py-1 rounded-full`}>
                      {trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {item.trend}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                  <p className="text-xl font-bold mb-2">{item.amount}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">vs last month</span>
                    <span className={trendUp ? 'text-green-600' : 'text-red-600'}>
                      {((item.value - item.previous) / item.previous * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Payment Methods */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Payment Methods</h4>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div key={method.label} className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${method.color} rounded-full`} style={{ width: `${method.percentage}%` }} />
                  </div>
                  <span className="text-xs text-gray-500 w-24 text-right">{method.label} {method.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Leave Requests | Performance Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Leave Requests */}
        <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg flex items-center">
              <ClockIcon className="w-5 h-5 mr-2 text-orange-600" />
              Leave Requests
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="space-y-4">
            {leaveRequests.filter(r => r.status === 'pending').map((request) => (
              <div key={request.id} className="group bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${request.status === 'pending' ? 'bg-yellow-400' : request.status === 'approved' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                    </div>
                    <div>
                      <p className="font-medium group-hover:text-blue-600 transition-colors">{request.name}</p>
                      <p className="text-sm text-gray-600">{request.role}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${request.type === 'Sick Leave' ? 'bg-red-100 text-red-600' : request.type === 'Vacation' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                    {request.type}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 mb-3 gap-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{request.dates}</span>
                  </div>
                  <span className="text-xs sm:text-sm break-words">{request.reason}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Applied: {request.appliedOn}</span>
                  <div className="flex space-x-2">
                    <button onClick={() => handleApproveLeave(request.id)} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-all hover:scale-110">
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleRejectLeave(request.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all hover:scale-110">
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-all">
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2">
            <div className="text-center">
              <p className="text-lg font-bold text-yellow-600">{leaveRequests.filter(r => r.status === 'pending').length}</p>
              <p className="text-xs text-gray-500">Pending</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-green-600">{leaveRequests.filter(r => r.status === 'approved').length}</p>
              <p className="text-xs text-gray-500">Approved</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-red-600">{leaveRequests.filter(r => r.status === 'rejected').length}</p>
              <p className="text-xs text-gray-500">Rejected</p>
            </div>
          </div>
        </div>

        {/* Performance Analytics */}
        <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg flex items-center">
              <Target className="w-5 h-5 mr-2 text-purple-600" />
              Performance Analytics
            </h3>
            <button className="px-3 py-1 text-sm bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100">This Term</button>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="space-y-4">
              {performanceData.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 group cursor-pointer">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <div>
                    <span className="text-sm font-medium">{item.name}</span>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{item.students} students</span>
                      <span>•</span>
                      <span>Avg: {item.average}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative h-48 w-48">
              <ResponsiveContainer width={192} height={192}>
                <PieChart>
                  <Pie data={performanceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-bold">58</span>
                <span className="text-xs text-gray-500">Total Students</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-500 mb-3">Subject-wise Performance</h4>
            <div className="space-y-3">
              {subjectPerformanceData.map((subject, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium w-20">{subject.subject}</span>
                    <span className="text-xs text-gray-500">Class {subject.class}</span>
                  </div>
                  <div className="flex items-center space-x-3 flex-1 ml-4">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${subject.score}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold w-12">{subject.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NoticesFinance;
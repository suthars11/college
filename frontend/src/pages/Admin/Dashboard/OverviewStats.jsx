import React from 'react';
import { Users, Briefcase, BookOpen, TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const OverviewStats = ({ statistics, loading }) => {
  const statsConfig = [
    { key: 'students', title: 'Total Students', data: statistics?.students || { total: 0, active: 0, inactive: 0, trend: '+0%', previous: 0 }, icon: Users, lightColor: 'bg-blue-50', iconColor: 'text-blue-600' },
    { key: 'teachers', title: 'Total Teachers', data: statistics?.teachers || { total: 0, active: 0, inactive: 0, trend: '+0%', previous: 0 }, icon: Briefcase, lightColor: 'bg-green-50', iconColor: 'text-green-600' },
    { key: 'staff', title: 'Total Staff', data: statistics?.staff || { total: 0, active: 0, inactive: 0, trend: '+0%', previous: 0 }, icon: Users, lightColor: 'bg-purple-50', iconColor: 'text-purple-600' },
    { key: 'subjects', title: 'Total Subjects', data: statistics?.subjects || { total: 0, active: 0, inactive: 0, trend: '+0%', previous: 0 }, icon: BookOpen, lightColor: 'bg-orange-50', iconColor: 'text-orange-600' },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
              <div className="w-16 h-6 bg-gray-200 rounded-full"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-20 mb-3"></div>
            <div className="flex justify-between">
              <div className="h-3 bg-gray-200 rounded w-16"></div>
              <div className="h-3 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statsConfig.map((stat, idx) => {
        const Icon = stat.icon;
        const trendUp = stat.data.trend.startsWith('+');
        
        return (
          <div key={idx} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 group cursor-pointer transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.lightColor} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
              <div className="flex items-center space-x-2">
                <span className={`flex items-center text-sm ${trendUp ? 'text-green-600' : 'text-red-600'} bg-gray-50 px-2 py-1 rounded-full`}>
                  {trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stat.data.trend}
                </span>
              </div>
            </div>
            
            <h3 className="text-gray-500 text-sm mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold mb-3">{stat.data.total}</p>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  <span className="text-xs text-gray-600">Active {stat.data.active}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-300 rounded-full mr-1"></div>
                  <span className="text-xs text-gray-600">Inactive {stat.data.inactive}</span>
                </div>
              </div>
              
              <div className="w-16 h-8">
                <ResponsiveContainer width={64} height={32}>
                  <LineChart data={[
                    { value: stat.data.previous * 0.95 },
                    { value: stat.data.previous * 0.98 },
                    { value: stat.data.previous * 1.02 },
                    { value: stat.data.total }
                  ]}>
                    <Line type="monotone" dataKey="value" stroke={trendUp ? '#10b981' : '#ef4444'} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewStats;
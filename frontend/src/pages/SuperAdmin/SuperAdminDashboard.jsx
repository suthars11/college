import React, { useEffect, useState } from 'react';
import {
  School,
  CheckCircle,
  Users,
  Ticket,
  Plus,
  ClipboardList,
  BarChart3,
  Target,
  TrendingUp,
  Activity,
  ArrowUpRight
} from 'lucide-react';
// Import Recharts components
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { FaRupeeSign } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardAnalytics, clearError } from '../../features/superAdmin/superAdminSlice';

// --- Styled Dashboard Card Component ---
const DashboardCard = ({ icon, title, value, subtitle, color, trend, trendDirection, activeCount, inactiveCount }) => {
  const colorMap = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    pink: "bg-pink-50 text-pink-600",
    yellow: "bg-yellow-50 text-yellow-600",
  };

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 flex flex-col justify-between min-h-[220px] transition-all hover:shadow-md">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-xl ${colorMap[color] || colorMap.blue}`}>
          {React.cloneElement(icon, { size: 24 })}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[13px] font-bold ${trendDirection === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {trendDirection === 'up' ? <ArrowUpRight size={14} strokeWidth={3} /> : <Activity size={14} />}
            <span>{trendDirection === 'up' ? '+' : '-'}{trend}</span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-gray-50">
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-gray-400 text-[11px] font-medium uppercase tracking-tighter">Active</span>
            <span className="text-slate-700 text-[11px] font-bold">{activeCount || '0'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
            <span className="text-gray-400 text-[11px] font-medium uppercase tracking-tighter">Inactive</span>
            <span className="text-slate-700 text-[11px] font-bold">{inactiveCount || '0'}</span>
          </div>
        </div>
        <div className="w-12 h-[3px] bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 w-[75%] rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

const QuickActionButton = ({ icon, label, color }) => {
  const colorMap = {
    orange: "hover:bg-orange-50 hover:text-orange-600",
    purple: "hover:bg-purple-50 hover:text-purple-600",
    green: "hover:bg-green-50 hover:text-green-600",
    blue: "hover:bg-blue-50 hover:text-blue-600",
  };
  return (
    <button className={`flex items-center justify-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 font-semibold text-slate-700 transition-all shadow-sm ${colorMap[color]}`}>
      {icon} {label}
    </button>
  );
};

const ChartCard = ({ title, icon, children }) => (
  <div className="bg-white/90 backdrop-blur-md rounded-[32px] p-6 shadow-sm border border-white/50 h-full flex flex-col">
    <div className="flex items-center gap-2 mb-6 text-xl font-bold text-slate-800">
      {icon} {title}
    </div>
    <div className="flex-grow min-h-[300px] w-full">
      {children}
    </div>
  </div>
);

const SuperAdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboard, loading, error } = useSelector((state) => state.superAdmin);

  const [selectedSchool, setSelectedSchool] = useState(null);

  useEffect(() => {
    dispatch(getDashboardAnalytics());
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  // Prepare data from Redux state
  const kpiData = dashboard?.kpi || {
    totalSchools: 0,
    activeSchools: 0,
    inactiveSchools: 0,
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
    monthlyRevenue: 0,
    paidCount: 0,
    pendingCount: 0,
    totalTickets: 0,
    openTickets: 0,
    resolvedTickets: 0
  };

  const schoolGrowthData = dashboard?.schoolGrowthData || [];
  const revenueData = dashboard?.revenueData || [];

  // Transform recent schools data
  const recentSchools = dashboard?.recentSchools?.map((school) => ({
    id: school._id,
    name: school.name,
    students: school.students,
    status: school.status,
    revenue: 'N/A' // We don't have revenue per school in current data model
  })) || [];

  return (
    <div
      className="font-sans min-h-screen relative overflow-x-hidden"
      style={{
        backgroundColor: '#eef2f7',
        backgroundImage: `
          radial-gradient(circle at 50% 0%, #dae5ff 0%, #eef2f7 70%),
          linear-gradient(to right, rgba(85, 132, 234, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(160, 190, 255, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-1">
          Welcome Back, Super Admin!
        </h1>
        <p className="text-gray-500 font-medium">
          Here's what's happening with your ERP platform today
        </p>
      </div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <DashboardCard
          icon={<School />}
          title="Total Schools"
          value={kpiData.totalSchools}
          color="orange"
          trend={kpiData.totalSchools > 0 ? Math.round((kpiData.activeSchools / kpiData.totalSchools) * 100) + '%' : '0%'}
          trendDirection="up"
          activeCount={kpiData.activeSchools}
          inactiveCount={kpiData.inactiveSchools}
        />
        <DashboardCard
          icon={<CheckCircle />}
          title="Active Schools"
          value={kpiData.activeSchools}
          color="green"
          activeCount={kpiData.activeSchools}
        />
        <DashboardCard
          icon={<Users />}
          title="Total Students"
          value={kpiData.totalStudents.toLocaleString()}
          color="blue"
          activeCount={kpiData.activeStudents.toLocaleString()}
          inactiveCount={kpiData.inactiveStudents.toLocaleString()}
        />
        <DashboardCard
          icon={<FaRupeeSign />}
          title="Monthly Revenue"
          value={`₹${kpiData.monthlyRevenue.toLocaleString()}`}
          color="pink"
          activeCount={`${kpiData.paidCount} Paid`}
          inactiveCount={`${kpiData.pendingCount} Pending`}
        />
        <DashboardCard
          icon={<Ticket />}
          title="Support Tickets"
          value={kpiData.totalTickets}
          color="yellow"
          activeCount={`${kpiData.openTickets} Open`}
          inactiveCount={`${kpiData.resolvedTickets} Resolved`}
        />
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionButton icon={<Plus size={20} />} label="Add New School" color="orange" />
          <QuickActionButton icon={<ClipboardList size={20} />} label="Manage Subscriptions" color="purple" />
          <QuickActionButton icon={<BarChart3 size={20} />} label="View Reports" color="green" />
          <QuickActionButton icon={<Target size={20} />} label="Analytics" color="blue" />
        </div>
      </div>

      {/* --- PROFESSIONAL GRAPHS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="School Growth Trend" icon={<TrendingUp size={20} className="text-blue-600" />}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={schoolGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Bar
                dataKey="schools"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Analytics" icon={<Activity size={20} className="text-blue-600" />}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRev)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Schools Table */}
      <div className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 shadow-sm border border-white/50">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center space-x-2">
            <ClipboardList className="text-blue-500" size={24} />
            <span>Recent Schools</span>
          </h2>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:shadow-lg transition-all">
            View All
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading schools...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">Error: {error}</div>
        ) : recentSchools.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No schools registered yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">School Name</th>
                  <th className="text-center pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Students</th>
                  <th className="text-center pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Status</th>
                  <th className="text-center pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentSchools.map((school) => (
                  <tr key={school.id} className="hover:bg-blue-50/20 transition-all">
                    <td className="py-5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                        {school.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-700">{school.name}</span>
                    </td>
                    <td className="py-5 text-center text-slate-600 font-semibold">{school.students}</td>
                    <td className="py-5 text-center">
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest ${school.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                        {school.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-5 text-center text-slate-600 font-semibold">{school.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
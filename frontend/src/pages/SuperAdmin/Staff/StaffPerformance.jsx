import React, { useState } from 'react';
import { 
  Users, UserCheck, Star, TrendingUp, 
  Eye, Search, Filter, ArrowUpRight, 
  ArrowDownRight, X, LayoutDashboard 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

const UserPerformanceSystem = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  // 1. DATA: Overall Comparison (Multiple Lines)
  const comparisonData = [
    { month: 'Jan', student: 65, teacher: 80, admin: 90, staff: 70 },
    { month: 'Feb', student: 70, teacher: 85, admin: 88, staff: 72 },
    { month: 'Mar', student: 85, teacher: 82, admin: 92, staff: 75 },
    { month: 'Apr', student: 78, teacher: 90, admin: 95, staff: 80 },
  ];

  // 2. DATA: Role-wise Dynamic Performance (For Modal)
  const getRoleSpecificData = (role) => {
    const data = {
      student: [
        { name: 'Unit 1', score: 60 }, { name: 'Unit 2', score: 85 }, 
        { name: 'MidTerm', score: 75 }, { name: 'Final', score: 90 }
      ],
      teacher: [
        { name: 'Feedback', score: 95 }, { name: 'Syllabus', score: 80 }, 
        { name: 'Punctuality', score: 98 }, { name: 'Results', score: 88 }
      ],
      admin: [
        { name: 'Operations', score: 90 }, { name: 'Finance', score: 85 }, 
        { name: 'Compliance', score: 95 }, { name: 'Management', score: 92 }
      ],
      staff: [
        { name: 'Tasks', score: 70 }, { name: 'Speed', score: 75 }, 
        { name: 'Accuracy', score: 80 }, { name: 'Maintenance', score: 85 }
      ]
    };
    return data[role.toLowerCase()] || data.student;
  };

  const users = [
    { id: 1, name: "Rahul Verma", role: "Student", performance: 85, attendance: "92%", status: "Excellent" },
    { id: 2, name: "Dr. Anjali Rai", role: "Teacher", performance: 94, attendance: "98%", status: "Top Rated" },
    { id: 3, name: "Suresh Singh", role: "Staff", performance: 72, attendance: "88%", status: "Average" },
    { id: 4, name: "Amit Kumar", role: "Admin", performance: 88, attendance: "95%", status: "Good" },
  ];

  const filteredUsers = users.filter(user => 
    (filterRole === 'all' || user.role.toLowerCase() === filterRole) &&
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen space-y-6 text-gray-800">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Performance Dashboard</h1>
        <p className="text-slate-500 font-medium">Review and manage staff performance metrics</p>
      </div>

      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Users" value="1,250" icon={<Users />} change="+12%" color="blue" />
        <StatCard title="Avg Attendance" value="94.2%" icon={<UserCheck />} change="+2%" color="green" />
        <StatCard title="Overall Rating" value="4.8/5" icon={<Star />} change="+0.4" color="yellow" />
        <StatCard title="Efficiency" value="89%" icon={<TrendingUp />} change="+5%" color="purple" />
      </div>

      {/* --- NEW: Overall Comparison Graph Section --- */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="text-indigo-600 w-5 h-5" />
          Overall Performance Comparison (Role-wise)
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend iconType="circle" verticalAlign="top" height={36}/>
              <Line type="monotone" dataKey="student" stroke="#4f46e5" strokeWidth={3} name="Students" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="teacher" stroke="#10b981" strokeWidth={3} name="Teachers" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="admin" stroke="#f59e0b" strokeWidth={3} name="Admins" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="staff" stroke="#8b5cf6" strokeWidth={3} name="Staff" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Search & Table */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" placeholder="Search by name..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="border rounded-lg px-4 py-2 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="teacher">Teachers</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-gray-600">User Name</th>
              <th className="p-4 font-semibold text-gray-600">Role</th>
              <th className="p-4 font-semibold text-gray-600">Performance</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/80 transition-colors">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-sm">{user.role}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-1.5">
                      <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${user.performance}%` }}></div>
                    </div>
                    <span className="text-xs font-bold">{user.performance}%</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${user.performance > 80 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => setSelectedUser(user)} className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dynamic Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-indigo-600 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg"><LayoutDashboard /></div>
                <div>
                  <h2 className="text-xl font-bold">{selectedUser.name}'s Analysis</h2>
                  <p className="text-xs opacity-80 uppercase tracking-widest font-semibold">{selectedUser.role} Metrics</p>
                </div>
              </div>
              <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-white/20 rounded-full transition-colors"><X /></button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="font-bold mb-4 text-indigo-900">Performance Breakdown</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={getRoleSpecificData(selectedUser.role)}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="stepAfter" dataKey="score" stroke="#4f46e5" strokeWidth={4} dot={{ r: 6, fill: '#4f46e5' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-4">
                    <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                        <p className="text-sm text-indigo-600 font-bold">Role Summary</p>
                        <p className="text-gray-600 text-sm mt-1">This graph shows specific metrics for {selectedUser.role}s, including exam units for students or task speed for staff.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white border rounded-2xl">
                            <p className="text-xs text-gray-400">Punctuality</p>
                            <p className="text-xl font-bold">98%</p>
                        </div>
                        <div className="p-4 bg-white border rounded-2xl">
                            <p className="text-xs text-gray-400">Quality Score</p>
                            <p className="text-xl font-bold">4.2/5</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon, change, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        yellow: 'bg-yellow-50 text-yellow-600',
        purple: 'bg-purple-50 text-purple-600'
    };
    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-sm font-semibold text-gray-400">{title}</p>
                <h3 className="text-2xl font-black mt-1">{value}</h3>
                <span className={`text-[10px] font-bold flex items-center gap-1 mt-1 ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {change} VS LAST MONTH
                </span>
            </div>
            <div className={`p-3 rounded-2xl ${colors[color]}`}>
                {React.cloneElement(icon, { size: 24 })}
            </div>
        </div>
    );
};

export default UserPerformanceSystem;
import React, { useState, useMemo, useCallback } from 'react';
import {
  BarChart3, Users, Clock, ShieldCheck, Plus, Search,
  AlertTriangle, Save, Trash2, CheckCircle, X,
  ChevronRight, Download, History as HistoryIcon,
  Activity, ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown,
  Minus, LayoutGrid, List, RefreshCcw, Database,
  Globe
} from 'lucide-react';

const AttendanceGovernance = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [searchTerm, setSearchTerm] = useState('');
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [filterCategory, setFilterCategory] = useState('All');

  // Data
  const [attendanceRules, setAttendanceRules] = useState([
    { id: 1, title: "Standard Late Entry Grace Period", value: "15 mins", status: true, category: "Timing", scope: "All Branches", lastModified: '2026-04-01' },
    { id: 2, title: "Critical Low Attendance Alert", value: "75%", status: true, category: "Threshold", scope: "All Branches", lastModified: '2026-04-02' },
    { id: 3, title: "Auto-SMS to Parents (Absent)", value: "Instant", status: false, category: "Notification", scope: "Branch 1, Branch 4", lastModified: '2026-04-03' },
    { id: 4, title: "Saturday Half-Day Policy", value: "1:00 PM", status: true, category: "Timing", scope: "All Branches", lastModified: '2026-04-05' },
    { id: 5, title: "Faculty Minimum Check-in", value: "09:00 AM", status: true, category: "Compliance", scope: "All Branches", lastModified: '2026-04-06' }
  ]);

  const [branchData, setBranchData] = useState([
    { id: 'B1', name: 'Downtown International', attendance: 94, trend: 'up', students: 1200, status: 'Healthy', head: 'Dr. Sarah Jenkins' },
    { id: 'B2', name: 'Green Valley Branch', attendance: 88, trend: 'down', students: 850, status: 'Warning', head: 'Marcus Thorne' },
    { id: 'B3', name: 'North Ridge Academy', attendance: 72, trend: 'down', students: 980, status: 'Critical', head: 'Elena Rodriguez' },
    { id: 'B4', name: 'East Side Prep', attendance: 96, trend: 'up', students: 1100, status: 'Excellent', head: 'James Wilson' },
    { id: 'B5', name: 'South Bay Campus', attendance: 81, trend: 'up', students: 760, status: 'Improving', head: 'Sarah Lee' }
  ]);

  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  // Notifications
  const notify = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  }, []);

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      notify("All branch data synchronized successfully");
    }, 1200);
  };

  const toggleRule = (id) => {
    setAttendanceRules(prev => prev.map(rule =>
      rule.id === id ? { ...rule, status: !rule.status, lastModified: new Date().toISOString().split('T')[0] } : rule
    ));
    notify("Rule status updated globally");
  };

  const deleteRule = (id) => {
    setAttendanceRules(prev => prev.filter(r => r.id !== id));
    notify("Rule permanently removed from registry", "error");
  };

  const toggleAllRules = () => {
    const allActive = attendanceRules.every(r => r.status);
    setAttendanceRules(prev => prev.map(rule => ({
      ...rule,
      status: !allActive,
      lastModified: new Date().toISOString().split('T')[0]
    })));
    notify(allActive ? "All rules deactivated" : "All rules activated globally");
  };

  const handleAddRule = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newRule = {
      id: Date.now(),
      title: formData.get('title'),
      value: formData.get('value'),
      category: formData.get('category'),
      scope: formData.get('scope'),
      status: true,
      lastModified: new Date().toISOString().split('T')[0]
    };

    setAttendanceRules(prev => [newRule, ...prev]);
    setShowRuleModal(false);
    notify("New attendance policy successfully broadcasted to all nodes!");
  };

  const exportRules = () => {
    const dataStr = JSON.stringify(attendanceRules, null, 2);
    const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = `attendance_rules_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    notify("Rules exported successfully");
  };

  const filteredRules = useMemo(() => {
    return attendanceRules.filter(rule => {
      const matchesSearch = rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.value.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'All' || rule.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [attendanceRules, searchTerm, filterCategory]);

  const STATUS_COLORS = {
    Healthy: 'bg-green-100 text-green-700 border-green-200',
    Warning: 'bg-amber-100 text-amber-700 border-amber-200',
    Critical: 'bg-red-100 text-red-700 border-red-200',
    Excellent: 'bg-blue-100 text-blue-700 border-blue-200',
    Improving: 'bg-indigo-100 text-indigo-700 border-indigo-200'
  };

  return (
    <div className="min-h-screen  text-slate-900 font-sans pb-20">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-[200] space-y-3 w-full max-w-[380px] pointer-events-none px-4">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`pointer-events-auto flex items-start gap-4 p-5 rounded-3xl shadow-2xl border border-white/30 backdrop-blur-xl text-sm ${n.type === 'success' ? 'bg-slate-900 text-white' : 'bg-red-600 text-white'
              }`}
          >
            <div className="mt-0.5">
              {n.type === 'success' ? <ShieldCheck size={22} className="text-blue-400" /> : <AlertCircle size={22} />}
            </div>
            <div className="flex-1 pr-2">
              <p className="font-medium leading-snug">{n.msg}</p>
            </div>
            <button
              onClick={() => setNotifications(prev => prev.filter(item => item.id !== n.id))}
              className="text-white/60 hover:text-white flex-shrink-0"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
            <div className="space-y-1">
              <div className="flex items-center gap-3 text-blue-600 font-black text-[10px] sm:text-xs uppercase tracking-widest">
                <Activity size={20} />
                Centralized Attendance Governance v2.0
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter">Strategic Oversight</h1>
              <p className="text-slate-500 text-sm flex items-center gap-2">
                <Globe size={18} /> Monitoring {branchData.length} branches in real time
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              {/* View Toggle */}
              <div className="flex bg-slate-100 p-1 rounded-2xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 sm:p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
                >
                  <LayoutGrid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2.5 sm:p-3 rounded-xl transition-all ${viewMode === 'table' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
                >
                  <List size={20} />
                </button>
              </div>

              <button
                onClick={refreshData}
                className={`flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl font-semibold text-sm hover:border-blue-200 transition-all ${isRefreshing ? 'animate-pulse' : ''}`}
              >
                <RefreshCcw size={18} className={isRefreshing ? 'animate-spin' : ''} />
                <span className="hidden sm:inline">Sync All</span>
              </button>

              <button
                onClick={() => setShowRuleModal(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg active:scale-95 transition-all whitespace-nowrap"
              >
                <Plus size={20} /> New Policy
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <nav className="flex border-b border-slate-200 mb-8 overflow-x-auto hide-scrollbar">
          {[
            { id: 'analytics', label: 'Behavioral Insights', icon: BarChart3 },
            { id: 'rules', label: 'Policy Registry', icon: Database },
            { id: 'logs', label: 'Audit Trail', icon: HistoryIcon }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 sm:px-8 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
            >
              <tab.icon size={20} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-10">
            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: 'Global Attendance', value: '86.2%', sub: 'Average across sectors', icon: Users, color: 'blue', trend: 'up' },
                { label: 'Active Students', value: '4,891', sub: 'Total registered', icon: CheckCircle, color: 'green', trend: 'up' },
                { label: 'Critical Alerts', value: '12', sub: 'Require immediate action', icon: AlertTriangle, color: 'red', trend: 'down' },
                { label: 'Compliance Rate', value: '98.4%', sub: 'System sync status', icon: ShieldCheck, color: 'indigo', trend: 'neutral' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 rounded-2xl bg-${item.color}-50 text-${item.color}-600`}>
                      <item.icon size={28} />
                    </div>
                    <div className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${item.trend === 'up' ? 'bg-green-100 text-green-700' :
                        item.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                      {item.trend === 'up' && <ArrowUpRight size={14} />}
                      {item.trend === 'down' && <ArrowDownRight size={14} />}
                      {item.trend === 'neutral' && <Minus size={14} />}
                    </div>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black tabular-nums">{item.value}</h3>
                  <p className="text-slate-500 text-sm mt-1">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-4">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Branch Performance */}
            <div className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-black">Branch Performance Matrix</h3>
                  <p className="text-slate-500 text-sm">Live attendance telemetry</p>
                </div>
                <button
                  onClick={exportRules}
                  className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-2xl hover:bg-slate-50 text-sm font-medium whitespace-nowrap"
                >
                  <Download size={18} /> Export Data
                </button>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {branchData.map((branch) => {
                    const offset = circumference - (branch.attendance / 100) * circumference;
                    const isCritical = branch.attendance < 75;

                    return (
                      <div key={branch.id} className="bg-slate-50 hover:bg-white border border-transparent hover:border-blue-100 rounded-3xl p-6 transition-all group">
                        <div className="flex justify-end mb-4">
                          <span className={`px-4 py-1 text-xs font-bold rounded-full border ${STATUS_COLORS[branch.status]}`}>
                            {branch.status}
                          </span>
                        </div>

                        <div className="flex justify-center mb-6">
                          <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                              <circle cx="64" cy="64" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="11" />
                              <circle
                                cx="64" cy="64" r={radius}
                                fill="none"
                                stroke={isCritical ? "#ef4444" : branch.attendance < 90 ? "#f59e0b" : "#2563eb"}
                                strokeWidth="11"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                strokeLinecap="round"
                                className="transition-all duration-1000"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-3xl sm:text-4xl font-black tabular-nums">{branch.attendance}</span>
                              <span className="text-xs -mt-1 text-slate-400">%</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-center px-2">
                          <p className="font-bold text-base sm:text-lg leading-tight">{branch.name}</p>
                          <p className="text-xs text-slate-500 mt-1">Admin: {branch.head}</p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <p className="text-slate-400">Trend</p>
                            <div className={`flex items-center gap-1 font-bold ${branch.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {branch.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                              {branch.trend.toUpperCase()}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-slate-400">Students</p>
                            <p className="font-bold">{branch.students.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full min-w-[700px]">
                    <thead className="bg-white sticky top-0 z-10 border-b">
                      <tr>
                        <th className="text-left py-5 px-6 font-bold text-slate-400 text-xs uppercase tracking-widest">Branch</th>
                        <th className="text-left py-5 px-6 font-bold text-slate-400 text-xs uppercase tracking-widest">Attendance</th>
                        <th className="text-left py-5 px-6 font-bold text-slate-400 text-xs uppercase tracking-widest">Status</th>
                        <th className="text-left py-5 px-6 font-bold text-slate-400 text-xs uppercase tracking-widest">Head</th>
                        <th className="w-16"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {branchData.map(branch => (
                        <tr key={branch.id} className="hover:bg-slate-50">
                          <td className="py-6 px-6">
                            <div className="font-semibold">{branch.name}</div>
                            <div className="text-xs text-slate-500">{branch.id}</div>
                          </td>
                          <td className="py-6 px-6">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 rounded-full" style={{ width: `${branch.attendance}%` }} />
                              </div>
                              <span className="font-bold tabular-nums w-12">{branch.attendance}%</span>
                            </div>
                          </td>
                          <td className="py-6 px-6">
                            <span className={`px-4 py-1 text-xs font-bold rounded-full border ${STATUS_COLORS[branch.status]}`}>
                              {branch.status}
                            </span>
                          </td>
                          <td className="py-6 px-6 text-sm text-slate-600">{branch.head}</td>
                          <td className="py-6 px-6 text-right">
                            <ChevronRight size={20} className="text-slate-400" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rules Tab - Fully Responsive */}
        {activeTab === 'rules' && (
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
            <div className="p-5 sm:p-8 border-b bg-slate-50 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
              <div className="relative w-full sm:max-w-md">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search policies..."
                  className="w-full pl-14 py-4 bg-white border border-slate-200 rounded-2xl focus:border-blue-500 outline-none text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', ...new Set(attendanceRules.map(r => r.category))].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-5 py-2 text-xs font-bold rounded-2xl transition-all border whitespace-nowrap ${filterCategory === cat
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={toggleAllRules}
                  className="flex-1 sm:flex-none px-5 py-3 text-sm font-medium border border-slate-200 rounded-2xl hover:bg-slate-50"
                >
                  Toggle All
                </button>
                <button
                  onClick={exportRules}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-slate-200 rounded-2xl hover:bg-slate-50"
                >
                  <Download size={16} /> Export
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-white sticky top-0 z-10 border-b">
                  <tr>
                    <th className="text-left py-6 px-6 sm:px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Rule</th>
                    <th className="text-left py-6 px-6 sm:px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Category</th>
                    <th className="text-center py-6 px-6 sm:px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Value</th>
                    <th className="text-left py-6 px-6 sm:px-8 text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:table-cell">Scope</th>
                    <th className="text-center py-6 px-6 sm:px-8 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="w-20"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredRules.map(rule => (
                    <tr key={rule.id} className="hover:bg-slate-50 group">
                      <td className="px-6 sm:px-8 py-7">
                        <div className="font-semibold pr-4">{rule.title}</div>
                        <div className="text-xs text-slate-400 mt-1">Updated: {rule.lastModified}</div>
                      </td>
                      <td className="px-6 sm:px-8 py-7">
                        <span className="inline-block px-5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-2xl">
                          {rule.category}
                        </span>
                      </td>
                      <td className="px-6 sm:px-8 py-7 text-center font-mono font-bold text-blue-700">
                        {rule.value}
                      </td>
                      <td className="px-6 sm:px-8 py-7 text-sm text-slate-600 hidden sm:table-cell">{rule.scope}</td>
                      <td className="px-6 sm:px-8 py-7 text-center">
                        <button
                          onClick={() => toggleRule(rule.id)}
                          className={`relative h-7 w-14 rounded-full transition-all ${rule.status ? 'bg-green-500' : 'bg-slate-300'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 h-6 w-6 bg-white rounded-full shadow transition-all ${rule.status ? 'translate-x-7' : ''}`} />
                        </button>
                      </td>
                      <td className="px-6 sm:px-8 py-7 text-right">
                        <button
                          onClick={() => deleteRule(rule.id)}
                          className="p-3 opacity-0 group-hover:opacity-100 hover:text-red-600 transition-all"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Logs Tab */}
        {activeTab === 'logs' && (
          <div className="bg-white rounded-3xl border p-6 sm:p-10">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-4">
              <HistoryIcon size={28} className="text-blue-600" /> Audit Trail
            </h3>
            <div className="space-y-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-5 p-6 border-l-4 border-blue-500 bg-slate-50 rounded-2xl">
                  <div className="w-12 h-12 rounded-2xl bg-slate-200 flex items-center justify-center flex-shrink-0">
                    <Users size={24} className="text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className="font-semibold text-sm sm:text-base">Policy #{100 + i} modified by Super Admin</p>
                      <span className="text-xs text-slate-400 whitespace-nowrap ml-4">Just now</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-2">Rule status changed for all branches • Propagation successful</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add Rule Modal */}
      {showRuleModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg sm:max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
            <div className="p-6 sm:p-8 border-b flex justify-between items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black">Create New Policy</h2>
                <p className="text-sm text-slate-500 mt-1">This will be broadcast globally</p>
              </div>
              <button onClick={() => setShowRuleModal(false)} className="p-3 hover:bg-slate-100 rounded-2xl">
                <X size={28} />
              </button>
            </div>

            <form onSubmit={handleAddRule} className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">RULE TITLE</label>
                  <input name="title" required placeholder="e.g. Morning Assembly Grace Period" className="w-full px-6 py-4 rounded-2xl border focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">VALUE / THRESHOLD</label>
                  <input name="value" required placeholder="e.g. 15 minutes" className="w-full px-6 py-4 rounded-2xl border focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">CATEGORY</label>
                  <select name="category" className="w-full px-6 py-4 rounded-2xl border focus:border-blue-500 outline-none">
                    {['Timing', 'Threshold', 'Notification', 'Penalty', 'Compliance'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">SCOPE</label>
                  <select name="scope" className="w-full px-6 py-4 rounded-2xl border focus:border-blue-500 outline-none">
                    {['All Branches', 'Specific Grouping', 'HQ Only', 'Zonal Access'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowRuleModal(false)}
                  className="flex-1 py-5 bg-slate-100 hover:bg-slate-200 rounded-2xl font-bold text-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-[1.2] py-5 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-3"
                >
                  <Save size={20} /> Commit & Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default AttendanceGovernance;
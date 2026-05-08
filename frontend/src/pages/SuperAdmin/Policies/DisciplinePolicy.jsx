import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ShieldAlert, Plus, Search, Globe, AlertTriangle,
  FileText, CheckCircle, Clock, Trash2, Send, X, AlertCircle,
  MoreVertical, Check, ShieldCheck, BarChart3, Edit3,
  History as HistoryIcon, RefreshCcw, ChevronRight,
  LayoutDashboard, UserCheck, ShieldQuestion, Download, Filter
} from 'lucide-react';

const HQDisciplineGovernance = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date'); // date, name

  // Data with LocalStorage
  const [policies, setPolicies] = useState(() => {
    const saved = localStorage.getItem('hq_policies');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "General Discipline Policy v2.1", type: "Discipline", status: "Active", scope: "All Branches", date: "2026-01-15", description: "Standard behavioral expectations for all students." },
      { id: 2, name: "Attendance Threshold Rules", type: "Attendance", status: "Active", scope: "Branch 1, Branch 2", date: "2026-02-10", description: "Requirements for minimum 75% attendance." },
      { id: 3, name: "Fee Default Disciplinary Protocol", type: "Fee Rules", status: "Draft", scope: "All Branches", date: "2026-04-01", description: "Procedures regarding late fee submissions." }
    ];
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('hq_tickets');
    return saved ? JSON.parse(saved) : [
      { id: "TK-401", student: "Aarav Mehta", branch: "Branch 1", issue: "Severe Bullying", priority: "Critical", status: "Escalated to HQ", timestamp: "2 hours ago" },
      { id: "TK-405", student: "Ishani Rai", branch: "Branch 3", issue: "Repeated Exam Malpractice", priority: "High", status: "Under Review", timestamp: "5 hours ago" },
      { id: "TK-412", student: "Zayan Khan", branch: "Branch 2", issue: "Vandalism", priority: "High", status: "Escalated to HQ", timestamp: "1 day ago" }
    ];
  });

  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('hq_logs');
    return saved ? JSON.parse(saved) : [
      { id: 1, action: "New Policy Created: Anti-Bullying", user: "Admin_HQ", time: "Today at 2:30 PM", type: "create" },
      { id: 2, action: "Ticket TK-302 Resolved", user: "Gov_Auth", time: "Today at 1:15 PM", type: "resolve" },
      { id: 3, action: "Branch 3 Policy Updated", user: "System", time: "Yesterday", type: "update" }
    ];
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem('hq_policies', JSON.stringify(policies));
    localStorage.setItem('hq_tickets', JSON.stringify(tickets));
    localStorage.setItem('hq_logs', JSON.stringify(auditLogs));
  }, [policies, tickets, auditLogs]);

  const addNotification = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setNotifications(n => n.filter(item => item.id !== id)), 4000);
  }, []);

  const addLog = (action, type = 'update') => {
    const newLog = {
      id: Date.now(),
      action,
      user: "HQ_Admin",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleSavePolicy = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const policyData = {
      name: formData.get('name'),
      type: formData.get('type'),
      scope: formData.get('scope'),
      description: formData.get('description') || "No description provided.",
      status: formData.get('status') || 'Active',
      date: new Date().toISOString().split('T')[0]
    };

    if (editingPolicy) {
      setPolicies(prev => prev.map(p =>
        p.id === editingPolicy.id ? { ...p, ...policyData } : p
      ));
      addNotification("Policy updated and synchronized across branches!");
      addLog(`Updated Policy: ${policyData.name}`, 'update');
    } else {
      const newPolicy = { id: Date.now(), ...policyData };
      setPolicies(prev => [newPolicy, ...prev]);
      addNotification("New Global Policy successfully broadcasted!");
      addLog(`Created Policy: ${policyData.name}`, 'create');
    }

    setShowPolicyModal(false);
    setEditingPolicy(null);
  };

  const resolveTicket = (id) => {
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
      setTickets(prev => prev.filter(t => t.id !== id));
      addNotification(`Ticket ${id} resolved with HQ Final Authority.`, 'success');
      addLog(`Resolved Ticket ${id} - ${ticket.student}`, 'resolve');
    }
  };

  const deletePolicy = (id) => {
    const policy = policies.find(p => p.id === id);
    if (policy) {
      setPolicies(prev => prev.filter(p => p.id !== id));
      addNotification(`Policy "${policy.name}" deleted from global registry.`, "error");
      addLog(`Deleted Policy: ${policy.name}`, 'delete');
    }
  };

  const exportPolicies = () => {
    const dataStr = JSON.stringify(policies, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `hq_policies_${new Date().toISOString().slice(0, 10)}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    addNotification("Policies exported successfully!");
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      addNotification("All branch databases synchronized.");
    }, 1200);
  };

  // Filtered & Sorted Policies
  const filteredPolicies = useMemo(() => {
    let result = policies.filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesType = typeFilter === 'All' || p.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });

    // Sorting
    if (sortBy === 'date') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [policies, searchTerm, statusFilter, typeFilter, sortBy]);

  const filteredTickets = tickets.filter(t =>
    t.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.issue.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stat Card Component
  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-5">
      <div className={`p-4 rounded-2xl ${color}`}>
        <Icon size={26} />
      </div>
      <div>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-black text-slate-900 mt-1">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen  font-sans text-slate-900 pb-20">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 w-full max-w-xs pr-4">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`flex items-start gap-3 px-5 py-4 rounded-2xl shadow-xl border border-white/30 text-sm font-medium animate-in slide-in-from-right ${n.type === 'success' ? 'bg-emerald-700 text-white' : 'bg-red-600 text-white'}`}
          >
            {n.type === 'success' ? <CheckCircle size={20} className="mt-0.5 flex-shrink-0" /> : <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />}
            <span>{n.msg}</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200  shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg">
              <ShieldCheck className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tighter">GOVERNANCE <span className="text-blue-600">HQ</span></h1>
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                GLOBAL AUTHORITY ONLINE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className={`p-3 rounded-2xl hover:bg-slate-100 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <RefreshCcw size={22} />
            </button>
            <button
              onClick={() => { setEditingPolicy(null); setShowPolicyModal(true); }}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              <Plus size={20} /> NEW POLICY
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          <StatCard title="Active Policies" value={policies.filter(p => p.status === 'Active').length} icon={FileText} color="bg-blue-100 text-blue-600" />
          <StatCard title="Open Escalations" value={tickets.length} icon={AlertTriangle} color="bg-orange-100 text-orange-600" />
          <StatCard title="Compliance Rate" value="98.4%" icon={UserCheck} color="bg-emerald-100 text-emerald-600" />
        </div>

        {/* Tab Navigation - Desktop + Mobile Bottom Bar */}
        <div className="mb-8">
          <nav className="hidden sm:flex gap-8 border-b border-slate-200 pb-px">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'policies', label: 'Policies', icon: Globe },
              { id: 'escalations', label: 'Escalations', icon: AlertTriangle },
              { id: 'analytics', label: 'Audit Logs', icon: HistoryIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 px-2 text-sm font-bold transition-all relative ${activeTab === tab.id
                  ? 'text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-blue-600'
                  : 'text-slate-500 hover:text-slate-700'
                  }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Mobile Bottom Navigation */}
          <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50">
            <div className="flex justify-around py-2">
              {[
                { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
                { id: 'policies', label: 'Policies', icon: Globe },
                { id: 'escalations', label: 'Cases', icon: AlertTriangle },
                { id: 'analytics', label: 'Logs', icon: HistoryIcon },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-1 px-4 text-xs font-medium ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-500'}`}
                >
                  <tab.icon size={20} />
                  <span className="mt-0.5">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        {(activeTab === 'policies' || activeTab === 'escalations') && (
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {activeTab === 'policies' && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Discipline">Discipline</option>
                  <option value="Attendance">Attendance</option>
                  <option value="Fee Rules">Fee Rules</option>
                </select>

                <button
                  onClick={exportPolicies}
                  className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-sm font-medium"
                >
                  <Download size={18} /> Export
                </button>
              </>
            )}
          </div>
        )}

        {/* Tab Contents */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Priority Escalations */}
            <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-xl">Priority Escalations</h3>
                <button onClick={() => setActiveTab('escalations')} className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline">
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="space-y-4">
                {tickets.slice(0, 3).map(ticket => (
                  <div key={ticket.id} className="flex gap-4 p-4 bg-slate-50 rounded-2xl">
                    <div className="w-2 bg-red-500 rounded-full flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-xs text-slate-500">{ticket.id} • {ticket.branch}</div>
                      <div className="font-bold text-lg text-slate-900">{ticket.student}</div>
                      <div className="text-sm text-slate-600 mt-0.5 line-clamp-1">{ticket.issue}</div>
                    </div>
                    <div className={`text-xs font-bold px-3 py-1 self-start rounded-xl ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                      {ticket.priority}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Governance Score */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-black mb-1">Governance Score</h3>
                <p className="text-slate-400 text-sm mb-8">Across 12 Regional Branches</p>

                <div className="flex items-baseline gap-2 mb-10">
                  <span className="text-7xl font-black">94</span>
                  <span className="text-3xl text-blue-400 font-bold">/100</span>
                </div>

                <button className="w-full py-4 bg-white/10 hover:bg-white/15 border border-white/20 rounded-2xl font-bold text-sm tracking-widest transition-all">
                  DOWNLOAD ANNUAL REPORT
                </button>
              </div>
              <BarChart3 size={200} className="absolute -bottom-16 -right-12 text-white/5" />
            </div>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === 'policies' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolicies.length > 0 ? (
              filteredPolicies.map(policy => (
                <div key={policy.id} className="bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-xl transition-all group">
                  <div className="flex justify-between">
                    <div className={`p-3 rounded-2xl ${policy.status === 'Draft' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                      <FileText size={26} />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => { setEditingPolicy(policy); setShowPolicyModal(true); }} className="p-2 hover:bg-blue-50 rounded-xl text-slate-400 hover:text-blue-600">
                        <Edit3 size={18} />
                      </button>
                      <button onClick={() => deletePolicy(policy.id)} className="p-2 hover:bg-red-50 rounded-xl text-slate-400 hover:text-red-600">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-bold text-xl mt-6 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{policy.name}</h3>
                  <p className="text-slate-600 text-sm line-clamp-3 mb-6">{policy.description}</p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-600 rounded-full">{policy.type}</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${policy.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {policy.status}
                    </span>
                  </div>

                  <div className="mt-6 pt-6 border-t text-xs text-slate-500 flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <Globe size={15} /> {policy.scope}
                    </div>
                    <div>{policy.date}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-slate-400">
                No policies match your filters.
              </div>
            )}
          </div>
        )}

        {/* Escalations Tab */}
        {activeTab === 'escalations' && (
          <div className="space-y-6">
            {filteredTickets.length > 0 ? filteredTickets.map(ticket => (
              <div key={ticket.id} className="bg-white border border-slate-100 rounded-3xl p-7 hover:shadow transition-all">
                <div className="flex gap-6">
                  <div className={`w-16 h-16 flex-shrink-0 rounded-2xl flex items-center justify-center ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                    <ShieldAlert size={36} />
                  </div>

                  <div className="flex-1">
                    <div className="flex gap-3 text-xs mb-3">
                      <span className="bg-blue-50 text-blue-700 font-bold px-4 py-1 rounded-xl">{ticket.id}</span>
                      <span className="bg-slate-100 px-4 py-1 rounded-xl font-medium">{ticket.branch}</span>
                    </div>

                    <h4 className="text-2xl font-bold tracking-tight">{ticket.student}</h4>
                    <p className="mt-2 text-slate-600 italic">"{ticket.issue}"</p>
                    <p className="text-xs text-slate-500 mt-4">{ticket.timestamp}</p>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button className="flex-1 py-4 border border-slate-300 rounded-2xl font-medium text-slate-600 hover:bg-slate-50 transition-all">
                    More Details
                  </button>
                  <button
                    onClick={() => resolveTicket(ticket.id)}
                    className="flex-1 py-4 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={20} /> RESOLVE CASE
                  </button>
                </div>
              </div>
            )) : (
              <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
                <ShieldQuestion size={64} className="mx-auto text-slate-300 mb-4" />
                <p className="text-xl font-medium text-slate-400">No escalations found</p>
              </div>
            )}
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-8 flex justify-between items-center">
              <div>
                <h3 className="font-black text-2xl">Audit Trail</h3>
                <p className="text-slate-400 text-sm mt-1">Real-time system activity</p>
              </div>
              <button
                onClick={() => { setAuditLogs([]); addNotification("Audit logs cleared.", "error"); }}
                className="text-red-400 hover:text-red-300 text-sm font-medium"
              >
                Clear All
              </button>
            </div>

            <div className="divide-y">
              {auditLogs.length > 0 ? auditLogs.map(log => (
                <div key={log.id} className="p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-slate-50 transition-all">
                  <div className={`p-3 rounded-2xl flex-shrink-0 ${log.type === 'create' ? 'bg-green-100 text-green-600' : log.type === 'delete' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                    <Clock size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{log.action}</p>
                    <p className="text-xs text-slate-500">By {log.user}</p>
                  </div>
                  <span className="text-xs bg-white px-4 py-2 rounded-full border text-slate-500 self-start sm:self-center">{log.time}</span>
                </div>
              )) : (
                <div className="p-12 text-center text-slate-400">No logs recorded yet.</div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Policy Modal */}
      {showPolicyModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl max-h-[92vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-white sticky top-0 z-10">
              <div>
                <h2 className="text-2xl font-black tracking-tight">
                  {editingPolicy ? "Edit Policy" : "Create New Global Policy"}
                </h2>
                <p className="text-xs text-slate-500 mt-1 font-medium">Broadcast across all branches</p>
              </div>
              <button onClick={() => { setShowPolicyModal(false); setEditingPolicy(null); }} className="p-3 hover:bg-slate-100 rounded-2xl transition-colors">
                <X size={26} />
              </button>
            </div>

            <form onSubmit={handleSavePolicy} className="p-6 space-y-6 overflow-y-auto flex-1">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-2">POLICY TITLE</label>
                <input
                  name="name"
                  defaultValue={editingPolicy?.name}
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none font-medium"
                  placeholder="Policy title"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-2">DESCRIPTION</label>
                <textarea
                  name="description"
                  defaultValue={editingPolicy?.description}
                  rows={4}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none resize-y"
                  placeholder="Describe the policy in detail..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">CATEGORY</label>
                  <select name="type" defaultValue={editingPolicy?.type || "Discipline"} className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-blue-500 outline-none">
                    <option>Discipline</option>
                    <option>Attendance</option>
                    <option>Examination</option>
                    <option>Fee Rules</option>
                    <option>Examination</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-2">SCOPE</label>
                  <select name="scope" defaultValue={editingPolicy?.scope || "All Branches"} className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-blue-500 outline-none">
                    <option>All Branches</option>
                    <option>Urban Branches</option>
                    <option>Rural Branches</option>
                    <option>Tier-1 Only</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-5 rounded-2xl font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-300"
              >
                {editingPolicy ? <RefreshCcw size={20} /> : <Send size={20} />}
                {editingPolicy ? "UPDATE & SYNC" : "BROADCAST POLICY"}
              </button>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .animate-in { animation: slideIn 0.4s ease-out forwards; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HQDisciplineGovernance;
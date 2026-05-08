import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar, Megaphone, Plus, Filter, Globe,
  LayoutGrid, List, MoreVertical, Trash2, Send, X, Edit3, Search, ChevronRight,
  ShieldAlert, Users, CheckCircle, AlertCircle, Clock, MapPin,
  ArrowUpRight, Download, BarChart3, Bell, Settings, Layers,
  Target, Zap, RefreshCw, Bookmark, Share2
} from 'lucide-react';

/**
 * GLOBAL EVENT MANAGEMENT SYSTEM - HQ COMMAND CENTER
 * Features:
 * - Full CRUD with persistency simulation
 * - Responsive Grid/List View Switching
 * - Advanced Search and Category Filtering
 * - Multi-Role Broadcast System
 * - Performance Metrics Visualization
 */

const GlobalEventManagement = () => {
  // --- 1. STATE MANAGEMENT ---

  // View & UI States
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [showModal, setShowModal] = useState(false);
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Form & Action States
  const [editingId, setEditingId] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Broadcast Form State
  const [broadcastForm, setBroadcastForm] = useState({
    message: '',
    priority: 'Normal',
    targetRoles: ['Principals']
  });

  // Data State - Initial Seed Data
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Global Academic Olympiad",
      scope: "All Branches",
      date: "2026-05-15",
      status: "Scheduled",
      category: "Academic",
      description: "Annual competition across all campus locations. Primary focus on STEM subjects.",
      participants: 4500,
      priority: "High"
    },
    {
      id: 2,
      title: "Inter-School Sports Meet",
      scope: "Branch 1, Branch 3",
      date: "2026-06-10",
      status: "Draft",
      category: "Sports",
      description: "Regional athletic championship featuring track and field events.",
      participants: 1200,
      priority: "Normal"
    },
    {
      id: 3,
      title: "Annual Science Exhibition",
      scope: "All Branches",
      date: "2026-04-20",
      status: "Ongoing",
      category: "Academic",
      description: "Showcasing student innovation projects and research posters.",
      participants: 2800,
      priority: "Urgent"
    },
    {
      id: 4,
      title: "HQ Leadership Summit",
      scope: "Tier 1 Schools",
      date: "2026-08-05",
      status: "Scheduled",
      category: "Administrative",
      description: "Strategic planning session for all branch principals and regional directors.",
      participants: 150,
      priority: "High"
    }
  ]);

  // CRUD Form State
  const [formData, setFormData] = useState({
    title: '',
    scope: 'All Branches',
    date: '',
    category: 'Academic',
    description: '',
    priority: 'Normal'
  });

  // --- 2. WORKABLE FUNCTIONS (CRUD & LOGIC) ---

  // Filter and Search Logic
  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [events, searchQuery, selectedCategory]);

  // Statistics Calculation
  const stats = useMemo(() => ({
    total: events.length,
    active: events.filter(e => e.status !== 'Draft').length,
    ongoing: events.filter(e => e.status === 'Ongoing').length,
    upcoming: events.filter(e => new Date(e.date) > new Date()).length
  }), [events]);

  // Handle Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate Network Latency
    await new Promise(r => setTimeout(r, 800));

    if (editingId) {
      setEvents(prev => prev.map(ev =>
        ev.id === editingId ? { ...formData, id: editingId, status: ev.status } : ev
      ));
    } else {
      const newEvent = {
        ...formData,
        id: Date.now(),
        status: 'Scheduled',
        participants: 0
      };
      setEvents(prev => [newEvent, ...prev]);
    }

    setIsLoading(false);
    closeModal();
  };

  // Broadcast Dispatcher
  const deployBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastForm.message) return;

    setIsSending(true);
    // Simulate Global Syncing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSending(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      setIsBroadcastOpen(false);
      setBroadcastForm({ message: '', priority: 'Normal', targetRoles: ['Principals'] });
    }, 2500);
  };

  const deleteEvent = (id) => {
    if (window.confirm("Confirm: Are you sure you want to remove this global event? This cannot be undone.")) {
      setEvents(events.filter(ev => ev.id !== id));
    }
  };

  const openEditModal = (event) => {
    setEditingId(event.id);
    setFormData({
      title: event.title,
      scope: event.scope,
      date: event.date,
      category: event.category,
      description: event.description,
      priority: event.priority || 'Normal'
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({ title: '', scope: 'All Branches', date: '', category: 'Academic', description: '', priority: 'Normal' });
  };

  const handleToggleRole = (role) => {
    setBroadcastForm(prev => ({
      ...prev,
      targetRoles: prev.targetRoles.includes(role)
        ? prev.targetRoles.filter(r => r !== role)
        : [...prev.targetRoles, role]
    }));
  };

  // --- 3. UI COMPONENTS ---

  const CategoryBadge = ({ category }) => {
    const styles = {
      Academic: "bg-blue-50 text-blue-600 border-blue-100",
      Sports: "bg-orange-50 text-orange-600 border-orange-100",
      Administrative: "bg-purple-50 text-purple-600 border-purple-100",
      Default: "bg-slate-50 text-slate-600 border-slate-100"
    };
    const style = styles[category] || styles.Default;
    return (
      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${style} uppercase tracking-wider`}>
        {category}
      </span>
    );
  };

  return (
    <div className="min-h-screen  text-slate-900 font-sans selection:bg-indigo-100">
      <main className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 max-w-7xl mx-auto">
        {/* --- HEADER & DASHBOARD ANALYTICS --- */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs mb-3 tracking-widest uppercase">
                <Globe size={14} className="animate-pulse" />
                <span>Strategic Command Center</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                Global Event <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 font-outline-2">Pipeline</span>
              </h1>
              <p className="mt-4 text-slate-500 font-medium max-w-2xl leading-relaxed">
                Management of multi-branch logistics, academic calendars, and organizational synchronization for the 2026 academic year.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => setIsBroadcastOpen(true)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-slate-100 text-slate-700 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
              >
                <Megaphone size={18} /> Global Sync
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
              >
                <Plus size={18} /> New Event
              </button>
            </div>
          </div>
          {/* QUICK STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: 'Total Events', val: stats.total, icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Active Tasks', val: stats.active, icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Live Now', val: stats.ongoing, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
              { label: 'Scheduled', val: stats.upcoming, icon: Calendar, color: 'text-indigo-600', bg: 'bg-indigo-50' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon size={20} />
                </div>
                <div className="text-2xl font-black text-slate-800 tracking-tighter">{stat.val}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        {/* --- CONTROLS & FILTERING --- */}
        <div className="sticky top-0 z-30 flex flex-col md:flex-row items-center gap-4 mb-8  backdrop-blur-md py-4">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search event title, scope, or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 border-2 border-transparent rounded-[1.5rem] shadow-sm focus:border-indigo-600 outline-none transition-all font-bold placeholder:text-slate-300"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex flex-wrap bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
              {['All', 'Academic', 'Sports', 'Administrative'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="h-10 w-[1px] bg-slate-200 hidden sm:block"></div>
            <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>
        {/* --- DYNAMIC CONTENT AREA --- */}
        {filteredEvents.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredEvents.map(event => (
                <article key={event.id} className="group bg-white rounded-[2.5rem] p-8 border-2 border-transparent hover:border-indigo-100 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all relative overflow-hidden flex flex-col h-full animate-in fade-in zoom-in duration-300">
                  <div className="flex justify-between items-start mb-8">
                    <CategoryBadge category={event.category} />
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEditModal(event)} className="p-2.5 bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"><Edit3 size={16} /></button>
                      <button onClick={() => deleteEvent(event.id)} className="p-2.5 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-all"><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">{event.title}</h3>
                  <p className="text-slate-500 text-sm mb-8 line-clamp-3 font-medium leading-relaxed">{event.description}</p>
                  <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-8 border-t border-slate-50 pt-6">
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                          <Calendar size={12} /> Target Date
                        </div>
                        <div className="text-xs font-black text-slate-700">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                          <Target size={12} /> Branch Scope
                        </div>
                        <div className="text-xs font-black text-indigo-600">{event.scope}</div>
                      </div>
                    </div>

                    <button className="w-full py-4 rounded-2xl bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                      Analytics Dashboard <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Status Indicator Bar */}
                  <div className={`absolute top-0 left-0 w-full h-1.5 ${event.status === 'Ongoing' ? 'bg-emerald-400' : event.status === 'Scheduled' ? 'bg-indigo-400' : 'bg-slate-200'}`}></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map(event => (
                <div key={event.id} className="group bg-white p-6 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between border-2 border-transparent hover:border-indigo-100 shadow-sm transition-all gap-6">
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex bg-indigo-50 p-4 rounded-2xl text-indigo-600 group-hover:scale-110 transition-transform">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
                        <CategoryBadge category={event.category} />
                      </div>
                      <div className="flex flex-wrap gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-1"><MapPin size={12} /> {event.scope}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {event.date}</span>
                        <span className="flex items-center gap-1 text-emerald-500"><Users size={12} /> {event.participants || 0} Capacity</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end md:self-center">
                    <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase ${event.status === 'Scheduled' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                      {event.status}
                    </div>
                    <button onClick={() => openEditModal(event)} className="p-3 bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"><Edit3 size={18} /></button>
                    <button onClick={() => deleteEvent(event.id)} className="p-3 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="bg-white rounded-[3rem] p-20 flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200">
            <div className="bg-slate-50 p-6 rounded-full text-slate-300 mb-6">
              <Search size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-800">No matching records found</h3>
            <p className="text-slate-400 font-medium mt-2 max-w-sm">Try adjusting your filters or search keywords to find the global event you are looking for.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-8 text-indigo-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all"
            >
              Clear all filters <RefreshCw size={14} />
            </button>
          </div>
        )}
        {/* --- GLOBAL BROADCAST CTA SECTION --- */}
        <section className="mt-20">
          <div className="bg-slate-900 rounded-[3.5rem] p-10 lg:p-20 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-indigo-500/30">
                  <ShieldAlert size={14} /> Global Alert Node
                </div>
                <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-[1.1]">Coordinate All Branches <br /><span className="text-indigo-400">In Real-Time.</span></h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-lg mb-10">
                  Instantly synchronize academic policies, urgent schedule changes, or holiday notifications across the entire organizational network.
                </p>
                <div className="flex flex-wrap gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400">
                      <Zap size={24} />
                    </div>
                    <div>
                      <div className="text-xl font-black italic">0.8s</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Latency</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <div className="text-xl font-black italic">100%</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Delivery Rate</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2.5rem] p-8 lg:p-12 relative">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-600 rounded-full blur-[50px] opacity-50 animate-pulse"></div>
                <h4 className="text-xl font-black mb-6 flex items-center gap-3">
                  <ArrowUpRight className="text-indigo-400" /> Dispatch System
                </h4>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                      <span>Network Reach</span>
                      <span className="text-indigo-400">High</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[94%] rounded-full"></div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsBroadcastOpen(true)}
                    className="w-full bg-white text-slate-900 py-5 rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl shadow-white/5 flex items-center justify-center gap-3"
                  >
                    Open Dispatch Console <Send size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-600/10 to-transparent"></div>
          </div>
        </section>
      </main>

      {/* --- MODAL: CREATE/EDIT EVENT --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg sm:max-w-xl md:max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">            <div className="px-10 py-8 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center shrink-0">
            <div>
              <h2 className="text-2xl font-black text-slate-800">{editingId ? 'Modify Record' : 'Initial Entry'}</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Global Logistics Layer</p>
            </div>
            <button onClick={closeModal} className="p-3 hover:bg-white rounded-full text-slate-400 hover:text-slate-900 shadow-sm transition-all"><X size={24} /></button>
          </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 md:p-10 overflow-y-auto space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Event Identification</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 focus:bg-white outline-none transition-all font-bold text-slate-700"
                    placeholder="e.g. 2026 Innovation Summit"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Global Scope</label>
                  <select
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 outline-none font-bold text-sm text-slate-700"
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  >
                    <option>All Branches</option>
                    <option>Tier 1 Schools</option>
                    <option>Regional: North</option>
                    <option>Regional: South</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Execution Date</label>
                  <input
                    required
                    type="date"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 outline-none font-bold text-sm text-slate-700"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Category</label>
                  <select
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 outline-none font-bold text-sm text-slate-700"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option>Academic</option>
                    <option>Sports</option>
                    <option>Administrative</option>
                    <option>Holiday</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Priority Status</label>
                  <select
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 outline-none font-bold text-sm text-slate-700"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 ml-1 tracking-widest">Strategic Description</label>
                  <textarea
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-indigo-600 outline-none font-bold text-sm text-slate-700 min-h-[120px] resize-none"
                    placeholder="Provide details on scope, objective, and requirements..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-4 shrink-0">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-5 rounded-3xl bg-slate-100 text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  disabled={isLoading}
                  type="submit"
                  className={`flex-[2] py-5 rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 ${isLoading ? 'bg-indigo-400 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'}`}
                >
                  {isLoading ? 'Syncing...' : (editingId ? 'Apply Global Changes' : 'Deploy Strategic Record')}
                  {!isLoading && <Send size={16} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: GLOBAL BROADCAST --- */}
      {isBroadcastOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-2xl">
          <div className="bg-white w-full max-w-lg sm:max-w-xl md:max-w-2xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-500">
            <div className="px-12 py-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-indigo-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-indigo-200">
                  <Megaphone size={28} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-800 tracking-tight">Global Dispatch</h2>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Multi-Branch Sync Center</p>
                </div>
              </div>
              <button onClick={() => setIsBroadcastOpen(false)} className="p-4 hover:bg-white rounded-full text-slate-400 hover:text-slate-900 transition-all shadow-sm"><X size={24} /></button>
            </div>

            <form onSubmit={deployBroadcast} className="p-6 sm:p-8 md:p-12 space-y-10">
              {isSuccess ? (
                <div className="py-16 flex flex-col items-center justify-center text-center animate-in slide-in-from-bottom-10 duration-700">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-emerald-50">
                    <CheckCircle size={56} className="animate-bounce" />
                  </div>
                  <h3 className="text-4xl font-black text-slate-800 tracking-tight">System Synchronized!</h3>
                  <p className="text-slate-500 font-medium mt-4 text-lg">Broadcast successfully deployed to all active network nodes.</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 ml-2 tracking-widest flex items-center gap-2">
                      <AlertCircle size={14} className="text-indigo-500" /> Broadcast Message Body
                    </label>
                    <textarea
                      required
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-[2rem] px-8 py-6 focus:border-indigo-600 focus:bg-white outline-none transition-all font-bold text-slate-700 min-h-[160px] resize-none text-lg"
                      placeholder="Enter urgent updates or policy notices to be distributed globally..."
                      value={broadcastForm.message}
                      onChange={(e) => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 ml-2 tracking-widest">Priority Logic</label>
                      <div className="flex bg-slate-100 p-2 rounded-2xl">
                        {['Normal', 'Urgent'].map(p => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setBroadcastForm({ ...broadcastForm, priority: p })}
                            className={`flex-1 py-4 rounded-xl text-xs font-black transition-all ${broadcastForm.priority === p ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-500'}`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 ml-2 tracking-widest">Node Targetting</label>
                      <div className="flex items-center gap-3 py-4 px-6 bg-indigo-50 text-indigo-700 rounded-2xl font-black text-xs uppercase tracking-widest border border-indigo-100">
                        <Globe size={16} /> All Branch Terminals
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 ml-2 tracking-widest flex items-center gap-2">
                      <Users size={14} /> Recipient Permission Groups
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {['Branch Admins', 'Principals', 'Teachers', 'Finance HQ'].map(role => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleToggleRole(role)}
                          className={`px-6 py-4 rounded-2xl text-xs font-black transition-all border-2 ${broadcastForm.targetRoles.includes(role)
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 scale-105'
                            : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    disabled={isSending || !broadcastForm.message}
                    type="submit"
                    className={`w-full py-7 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-4 ${isSending || !broadcastForm.message ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'}`}
                  >
                    {isSending ? (
                      <>
                        <RefreshCw size={20} className="animate-spin" /> Distributing Across Network...
                      </>
                    ) : (
                      <>
                        Deploy Global Broadcast <Send size={20} />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalEventManagement;
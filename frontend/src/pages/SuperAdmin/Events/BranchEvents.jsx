import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar, Megaphone, Plus, MapPin, Globe,
  LayoutGrid, List, Trash2, Send, X, Edit3, Search, ChevronRight,
  BellRing, Users, CheckCircle, Lock, Info, Filter,
  AlertCircle, CalendarDays, ArrowRight, Share2, MoreVertical
} from 'lucide-react';

/**
 * --- ENHANCED BRANCH EVENT MANAGEMENT ---
 * Logic: HQ events are read-only, Local events are CRUD-enabled.
 * Design: High-fidelity, ultra-responsive, accessible.
 */

const BranchEventManagement = () => {
  // --- 1. STATE MANAGEMENT ---
  const [viewMode, setViewMode] = useState('grid');
  const [showEventModal, setShowEventModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Feedback System
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const [noticeForm, setNoticeForm] = useState({
    message: '',
    priority: 'Normal',
    targetRoles: ['Teachers']
  });

  const [events, setEvents] = useState([
    { id: 101, title: "HQ: Semester Finals", origin: "HQ", date: "2026-05-10", status: "Mandatory", category: "Academic", description: "Standardized final examinations across all campuses managed by Central HQ." },
    { id: 1, title: "Campus Sports Meet", origin: "Local", date: "2026-04-20", status: "Scheduled", category: "Sports", description: "Internal branch athletic competition, track and field events, and annual awards ceremony." },
    { id: 2, title: "Local Staff Meeting", origin: "Local", date: "2026-04-25", status: "Scheduled", category: "Meeting", description: "Monthly faculty coordination for North Campus. Agenda: Curriculum review and student welfare." },
    { id: 3, title: "Spring Art Festival", origin: "Local", date: "2026-05-02", status: "Scheduled", category: "Holiday", description: "Showcasing student talent in visual arts and performance." }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    category: 'Academic',
    description: ''
  });

  // --- 2. WORKABLE LOGIC ---

  // Auto-hide toast
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showFeedback = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleToggleRole = (role) => {
    setNoticeForm(prev => ({
      ...prev,
      targetRoles: prev.targetRoles.includes(role)
        ? prev.targetRoles.filter(r => r !== role)
        : [...prev.targetRoles, role]
    }));
  };

  const deployNotice = async (e) => {
    e.preventDefault();
    if (!noticeForm.message.trim()) return;

    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsSending(false);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      setIsNoticeModalOpen(false);
      setNoticeForm({ message: '', priority: 'Normal', targetRoles: ['Teachers'] });
      showFeedback("Campus notice broadcasted successfully!");
    }, 1800);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (editingId) {
      setEvents(events.map(ev =>
        ev.id === editingId ? { ...formData, id: editingId, origin: 'Local', status: 'Scheduled' } : ev
      ));
      showFeedback("Event updated successfully");
    } else {
      setEvents([{ ...formData, id: Date.now(), origin: 'Local', status: 'Scheduled' }, ...events]);
      showFeedback("New campus event created");
    }
    closeEventModal();
  };

  const openEdit = (event) => {
    if (event.origin === 'HQ') return;
    setEditingId(event.id);
    setFormData({
      title: event.title,
      date: event.date,
      category: event.category,
      description: event.description
    });
    setShowEventModal(true);
  };

  const closeEventModal = () => {
    setShowEventModal(false);
    setEditingId(null);
    setFormData({ title: '', date: '', category: 'Academic', description: '' });
  };

  const deleteEvent = (id) => {
    const ev = events.find(e => e.id === id);
    if (ev?.origin === 'HQ') return;

    if (window.confirm("Confirm deletion of this campus event? This action cannot be undone.")) {
      setEvents(events.filter(ev => ev.id !== id));
      showFeedback("Event removed", "error");
    }
  };

  // --- 3. FILTERING ENGINE ---
  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || e.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [events, searchQuery, categoryFilter]);

  // --- 4. REUSABLE UI COMPONENTS ---

  const Toast = () => (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl transition-all duration-500 ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'} ${toast.type === 'success' ? 'bg-slate-900 text-white' : 'bg-red-600 text-white'}`}>
      {toast.type === 'success' ? <CheckCircle size={20} className="text-emerald-400" /> : <AlertCircle size={20} />}
      <span className="font-bold text-sm tracking-wide">{toast.message}</span>
    </div>
  );

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8 lg:p-12 font-sans text-slate-900 selection:bg-emerald-100">
      <Toast />

      {/* --- HEADER SECTION --- */}
      <header className="max-w-7xl mx-auto mb-10 md:mb-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 lg:gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 font-black text-xs tracking-[0.2em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <MapPin size={14} strokeWidth={3} />
              <span>Branch Hub • North Campus Admin</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 italic uppercase">
              Campus <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Calendar</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <div className="relative w-full max-w-md sm:w-72 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search events..."
                className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowEventModal(true)}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl shadow-emerald-200 transition-all active:scale-95 group"
            >
              <Plus size={22} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
              <span className="uppercase tracking-wider text-sm">Add Event</span>
            </button>
          </div>
        </div>
      </header>

      {/* --- DASHBOARD CONTROLS --- */}
      <main className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
            <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0">
              {['All', 'Academic', 'Sports', 'Meeting', 'Holiday'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${categoryFilter === cat ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="hidden sm:block h-8 w-[1px] bg-slate-200" />
            <div className="flex gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Sync</span>
                <span className="text-sm font-bold text-amber-600">{events.filter(e => e.origin === 'HQ').length} Mandatory</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 self-end md:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-300 hover:text-slate-500'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-300 hover:text-slate-500'}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        {/* --- CONTENT AREA --- */}
        {filteredEvents.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-300">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase italic">No matching events</h3>
            <p className="text-slate-400 font-medium mt-2">Try adjusting your filters or search terms.</p>
          </div>
        ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredEvents.map(event => (
              <div
                key={event.id}
                className={`group bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-8 border-2 transition-all relative flex flex-col ${event.origin === 'HQ'
                  ? 'border-amber-200 bg-gradient-to-b from-amber-50/50 to-white'
                  : 'border-transparent hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-100/40'
                  }`}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] shadow-sm ${event.origin === 'HQ' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                    {event.category}
                  </div>

                  <div className="flex gap-1">
                    {event.origin === 'HQ' ? (
                      <div className="p-2 bg-amber-50 rounded-full text-amber-500" title="Locked by HQ">
                        <Lock size={16} strokeWidth={3} />
                      </div>
                    ) : (
                      <>
                        <button onClick={() => openEdit(event)} className="p-2.5 hover:bg-emerald-50 rounded-full text-slate-400 hover:text-emerald-600 transition-all group/btn">
                          <Edit3 size={18} />
                        </button>
                        <button onClick={() => deleteEvent(event.id)} className="p-2.5 hover:bg-red-50 rounded-full text-slate-400 hover:text-red-500 transition-all">
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-black text-slate-800 mb-3 leading-tight uppercase italic group-hover:text-emerald-700 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-8 line-clamp-3 font-medium leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs font-black text-slate-700 bg-slate-100/50 px-4 py-2.5 rounded-xl">
                    <Calendar size={16} className={event.origin === 'HQ' ? 'text-amber-500' : 'text-emerald-500'} />
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  {event.origin === 'HQ' && (
                    <span className="text-[9px] font-black text-amber-600/60 uppercase tracking-widest flex items-center gap-1">
                      <Globe size={10} /> HQ SYNCED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEvents.map(event => (
              <div key={event.id} className="group bg-white p-5 md:p-6 rounded-3xl md:rounded-[2rem] flex flex-col sm:flex-row items-start sm:items-center justify-between border border-slate-100 hover:border-emerald-200 transition-all shadow-sm gap-4">
                                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className={`hidden md:flex p-5 rounded-2xl shrink-0 ${event.origin === 'HQ' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {event.origin === 'HQ' ? <Lock size={24} /> : <CalendarDays size={24} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-lg text-slate-800 uppercase italic leading-none">{event.title}</h3>
                      <span className={`text-[8px] px-2 py-0.5 rounded-md font-bold uppercase tracking-widest ${event.origin === 'HQ' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                        {event.origin}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-3">
                      <span className={event.origin === 'HQ' ? 'text-amber-600' : 'text-emerald-600'}>{event.category}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span>{event.date}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-4 sm:pt-0">
                  {event.origin === 'Local' ? (
                    <>
                      <button onClick={() => openEdit(event)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-slate-50 hover:bg-emerald-50 rounded-xl text-slate-600 hover:text-emerald-600 font-black text-xs uppercase transition-all">
                        <Edit3 size={16} /> Edit
                      </button>
                      <button onClick={() => deleteEvent(event.id)} className="p-3 hover:bg-red-50 rounded-xl text-slate-300 hover:text-red-500 transition-all">
                        <Trash2 size={18} />
                      </button>
                    </>
                  ) : (
                    <div className="px-5 py-3 bg-amber-50 text-amber-700 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <Lock size={14} /> HQ Protected
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- BROADCAST FOOTER --- */}
        <footer className="mt-20 group">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl shadow-emerald-900/20 group-hover:scale-[1.01] transition-transform duration-500">
            <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
              <div className="max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-emerald-500/30">
                  <BellRing size={16} className="animate-bounce" /> Smart Dispatch System
                </div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 italic leading-[1.1]">
                  Broadcast to <br className="hidden md:block" />
                  <span className="text-emerald-400">Your Entire Campus</span>
                </h2>
                <p className="text-slate-400 font-medium text-lg leading-relaxed mb-8">
                  Instant push notifications for Parents, Faculty, and Students.
                  High-priority alerts bypass standard filters to ensure safety and compliance.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  {['Parents', 'Teachers', 'Students'].map(tag => (
                    <div key={tag} className="flex items-center gap-2 text-slate-500 text-xs font-bold bg-white/5 px-4 py-2 rounded-lg">
                      <Users size={12} /> {tag}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setIsNoticeModalOpen(true)}
                className="w-full lg:w-auto whitespace-nowrap bg-emerald-500 text-white px-8 md:px-12 py-5 md:py-6 rounded-3xl md:rounded-[2rem] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-4 group text-sm md:text-base"
              >
                Launch Dispatch <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/10 blur-[120px] -rotate-12 translate-x-1/4" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
          </div>
        </footer>
      </main>

      {/* --- MODAL: ADD/EDIT EVENT --- */}
      {showEventModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={closeEventModal} />
          <div className="bg-white w-full max-w-2xl rounded-3xl md:rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="px-8 md:px-12 py-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-2xl font-black text-slate-800 italic uppercase leading-none mb-1">
                  {editingId ? 'Update Event' : 'New Local Event'}
                </h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Campus Operations Manager</p>
              </div>
              <button onClick={closeEventModal} className="p-3 hover:bg-white rounded-full text-slate-300 hover:text-slate-900 transition-all shadow-sm">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="p-8 md:p-12 space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-[0.2em]">Full Event Title</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:bg-white outline-none font-bold transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Annual Science Symposium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-[0.2em]">Scheduled Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        required
                        type="date"
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-6 py-4 focus:border-emerald-500 focus:bg-white outline-none font-bold transition-all"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-[0.2em]">Event Category</label>
                    <select
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:bg-white outline-none font-bold appearance-none transition-all cursor-pointer"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option>Academic</option>
                      <option>Sports</option>
                      <option>Meeting</option>
                      <option>Holiday</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-[0.2em]">Event Description</label>
                  <textarea
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:border-emerald-500 focus:bg-white outline-none font-bold min-h-[140px] transition-all"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Provide context for branch staff and students..."
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={closeEventModal}
                  className="flex-1 px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
                >
                  {editingId ? 'Apply Changes' : 'Deploy Event'}
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: CAMPUS NOTICE --- */}
      {isNoticeModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-in fade-in" onClick={() => setIsNoticeModalOpen(false)} />
          <div className="bg-white w-full max-w-2xl rounded-3xl md:rounded-[3rem] shadow-2xl relative z-10 overflow-hidden">
            <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-emerald-600 text-white">
              <div>
                <h2 className="text-2xl font-black italic uppercase leading-none mb-1">Campus Dispatch</h2>
                <p className="text-[10px] font-bold text-emerald-200 uppercase tracking-widest">Multi-Channel Broadcast</p>
              </div>
              <button onClick={() => setIsNoticeModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-all">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={deployNotice} className="p-10 space-y-10">
              {isSuccess ? (
                <div className="py-20 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-inner shadow-emerald-200/50">
                    <CheckCircle size={56} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 uppercase italic mb-2">Notice Published</h3>
                  <p className="text-slate-400 font-bold uppercase tracking-tighter">Synced with student and parent portals</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Announcement Content</label>
                    <textarea
                      required
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-[2rem] px-8 py-6 focus:border-emerald-500 focus:bg-white outline-none font-bold text-slate-700 min-h-[160px] text-lg resize-none transition-all shadow-inner"
                      placeholder="Type your campus update here..."
                      value={noticeForm.message}
                      onChange={(e) => setNoticeForm({ ...noticeForm, message: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Alert Priority</label>
                      <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
                        {['Normal', 'Urgent'].map(p => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setNoticeForm({ ...noticeForm, priority: p })}
                            className={`flex-1 py-3.5 rounded-xl text-xs font-black transition-all ${noticeForm.priority === p
                                ? (p === 'Urgent' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'bg-white text-emerald-600 shadow-md')
                                : 'text-slate-400 hover:text-slate-600'
                              }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-slate-400 mb-4 tracking-widest">Target Groups</label>
                      <div className="flex flex-wrap gap-2">
                        {['Teachers', 'Parents', 'Students'].map(role => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => handleToggleRole(role)}
                            className={`px-5 py-3 rounded-xl text-[10px] font-black transition-all border-2 ${noticeForm.targetRoles.includes(role)
                                ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200'
                                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'
                              }`}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={isSending}
                    type="submit"
                    className={`w-full py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-4 ${isSending ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95'
                      }`}
                  >
                    {isSending ? (
                      <>Processing <div className="w-5 h-5 border-4 border-slate-300 border-t-slate-500 rounded-full animate-spin" /></>
                    ) : (
                      <>Broadcast Now <Send size={20} /></>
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

export default BranchEventManagement;
import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus, Save, Trash2, Layers, Globe, Building2,
  CheckCircle2, X, Search, Edit3, Power, Info,
  ChevronRight, Calendar, Filter, ArrowUpDown,
  Download, MoreHorizontal, AlertCircle, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * FEE RULE ENGINE - PRODUCTION GRADE
 * Focus: Extreme Responsiveness & Workable Functions
 */

const FeeRulePage = () => {
  // --- CORE DATA STATE ---
  const [rules, setRules] = useState([
    { id: 1, name: 'Standard Late Fee', type: 'Penalty', value: 50, calcType: 'Fixed', scope: 'Global', status: 'Active', gracePeriod: '5' },
    { id: 2, name: 'Academic Excellence', type: 'Waiver', value: 15, calcType: 'Percentage', scope: 'Selected', status: 'Active', gracePeriod: '0' },
    { id: 3, name: 'Early Bird Discount', type: 'Discount', value: 10, calcType: 'Percentage', scope: 'Global', status: 'Active', gracePeriod: '30' }
  ]);

  // --- UI CONTROL STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // --- FORM STATE ---
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Penalty',
    calcType: 'Fixed',
    value: '',
    gracePeriod: '5',
    scope: 'Global'
  });

  // --- LOGIC: WORKABLE FUNCTIONS ---

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = (rule = null) => {
    if (rule) {
      setFormData({ ...rule });
      setEditingId(rule.id);
    } else {
      setFormData({ name: '', type: 'Penalty', calcType: 'Fixed', value: '', gracePeriod: '5', scope: 'Global' });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleDeploy = () => {
    if (!formData.name || !formData.value) return;

    if (editingId) {
      setRules(rules.map(r => r.id === editingId ? { ...formData, id: editingId } : r));
    } else {
      const newRule = { ...formData, id: Date.now(), status: 'Active' };
      setRules([newRule, ...rules]);
    }

    setIsModalOpen(false);
  };

  const deleteRule = (id) => {
    if (window.confirm("Are you sure you want to delete this policy?")) {
      setRules(rules.filter(r => r.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setRules(rules.map(r =>
      r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r
    ));
  };

  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  // --- FILTERING LOGIC ---
  const filteredRules = useMemo(() => {
    return rules.filter(rule => {
      const matchesSearch = rule.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'All' || rule.type === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [rules, searchTerm, activeTab]);

  return (
    <div className="min-h-screen  font-sans text-slate-900 selection:bg-indigo-100">

      {/* 1. TOP NAVIGATION / HEADER */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-4 md:h-24 gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-200 hidden sm:block">
                <Layers className="text-white" size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-indigo-600 font-black tracking-widest text-[10px] uppercase">Financial Intelligence Unit</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Global Fee Controls</h1>
              </div>
            </div>

            <div className="flex w-full md:w-auto items-center gap-2 sm:gap-3">
              <button
                onClick={refreshData}
                className="p-3.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all"
              >
                <RefreshCw size={20} className={isRefreshing ? "animate-spin" : ""} />
              </button>
              <button
                onClick={() => openModal()}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white px-6 py-3.5 rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all active:scale-95 group"
              >
                <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                <span>New Strategy</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

        {/* 2. RESPONSIVE ANALYTICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {[
            { label: 'Active Policies', val: rules.length, icon: <Layers />, color: 'blue', desc: 'Running in production' },
            { label: 'Network Scope', val: 'Global', icon: <Globe />, color: 'indigo', desc: 'Syncing 12 branches' },
            { label: 'System Integrity', val: '98.2%', icon: <CheckCircle2 />, color: 'emerald', desc: 'Calculations verified' },
            { label: 'Pending Updates', val: '0', icon: <AlertCircle />, color: 'amber', desc: 'All nodes synchronized' }
          ].map((stat, i) => (
            <motion.div
              whileHover={{ y: -5 }}
              key={i}
              className="bg-white p-6 rounded-[2rem] border border-slate-200/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors bg-${stat.color}-50 text-${stat.color}-600 group-hover:bg-${stat.color}-600 group-hover:text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-black text-slate-900 mb-1">{stat.val}</h3>
                <p className="text-xs text-slate-400 font-medium">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. CONTROL BAR: SEARCH & FILTERS */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Filter policies by name or type..."
              className="w-full bg-white border border-slate-200 rounded-2xl pl-14 pr-6 py-4 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar lg:pb-0">
            {['All', 'Penalty', 'Waiver', 'Discount'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3.5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap border ${activeTab === tab
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-200 hover:text-indigo-600'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 4. MULTI-LAYOUT CONTENT AREA */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {filteredRules.length > 0 ? (
              <>
                {/* --- MOBILE CARD VIEW (Display: Block on mobile, Hidden on desktop) --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
                  {filteredRules.map((rule) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={rule.id}
                      className="bg-white p-6 rounded-[2.5rem] border border-slate-200/60 shadow-sm flex flex-col"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-2xl ${rule.type === 'Penalty' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {rule.type === 'Penalty' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                          </div>
                          <div>
                            <h4 className="font-black text-slate-800 leading-tight">{rule.name}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{rule.type}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleStatus(rule.id)}
                          className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${rule.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}
                        >
                          {rule.status}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Impact Value</p>
                          <p className="text-lg font-black text-slate-900">
                            {rule.calcType === 'Fixed' ? `$${rule.value}` : `${rule.value}%`}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Scope</p>
                          <p className="text-sm font-bold text-indigo-600 flex items-center gap-1">
                            <Globe size={12} /> {rule.scope}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center gap-2 text-slate-400 font-bold text-xs">
                          <Calendar size={14} /> {rule.gracePeriod} Day Grace
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={() => openModal(rule)} className="p-2.5 text-slate-400 hover:text-indigo-600 transition-colors">
                            <Edit3 size={18} />
                          </button>
                          <button onClick={() => deleteRule(rule.id)} className="p-2.5 text-slate-400 hover:text-red-500 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* --- DESKTOP TABLE VIEW (Hidden on mobile, Visible on desktop) --- */}
                <div className="hidden lg:block bg-white rounded-[3rem] border border-slate-200/60 shadow-xl overflow-hidden shadow-slate-200/40">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Strategy Descriptor</th>
                        <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Scope</th>
                        <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Impact Metric</th>
                        <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                        <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {filteredRules.map((rule) => (
                        <motion.tr
                          layout
                          key={rule.id}
                          className="hover:bg-indigo-50/20 transition-all group"
                        >
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-2xl ${rule.type === 'Penalty' ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-500'}`}>
                                {rule.type === 'Penalty' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                              </div>
                              <div>
                                <p className="font-black text-slate-900 text-lg leading-none mb-1 group-hover:text-indigo-600 transition-colors">{rule.name}</p>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{rule.type}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-10 py-6">
                            <span className="flex items-center gap-2 text-indigo-600 bg-indigo-50/60 px-3.5 py-1.5 rounded-xl font-bold text-xs w-fit">
                              <Building2 size={14} /> {rule.scope}
                            </span>
                          </td>
                          <td className="px-10 py-6">
                            <p className="text-xl font-black text-slate-900">
                              {rule.calcType === 'Fixed' ? `$${rule.value}` : `${rule.value}%`}
                            </p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{rule.calcType} Calculation</p>
                          </td>
                          <td className="px-10 py-6">
                            <button
                              onClick={() => toggleStatus(rule.id)}
                              className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em] transition-all ${rule.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100'
                                  : 'bg-slate-100 text-slate-400'
                                }`}
                            >
                              {rule.status}
                            </button>
                          </td>
                          <td className="px-10 py-6">
                            <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openModal(rule)} className="p-3 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all">
                                <Edit3 size={18} />
                              </button>
                              <button onClick={() => deleteRule(rule.id)} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[3rem] p-20 flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200"
              >
                <div className="bg-slate-50 p-6 rounded-full mb-6">
                  <Search size={48} className="text-slate-300" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">No Match Found</h3>
                <p className="text-slate-500 max-w-sm font-medium">Your search query did not yield any results in the global finance registry.</p>
                <button onClick={() => setSearchTerm('')} className="mt-6 text-indigo-600 font-bold hover:underline">Clear all filters</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* 5. DYNAMIC MODAL ENGINE (Full Screen Mobile / Dialog Desktop) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ y: "100%", opacity: 1 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 1 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative bg-white w-full max-w-2xl sm:rounded-[3rem] rounded-t-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 sm:p-12 overflow-y-auto">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                      {editingId ? 'Modify Strategy' : 'Deploy Rule'}
                    </h2>
                    <p className="text-slate-400 mt-2 font-medium">Configuration will propagate to all nodes across the institutional fabric.</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400"><X /></button>
                </div>

                <div className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="col-span-full">
                      <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block tracking-widest px-1">Rule Designation</label>
                      <input
                        type="text" name="name" value={formData.name} onChange={handleInputChange}
                        placeholder="e.g., Q2 Scholarship Program"
                        className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4.5 focus:border-indigo-500 focus:bg-white transition-all font-bold text-lg outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block tracking-widest px-1">Rule Category</label>
                      <select
                        name="type" value={formData.type} onChange={handleInputChange}
                        className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4.5 font-bold text-slate-700 outline-none focus:border-indigo-500 appearance-none"
                      >
                        <option>Penalty</option>
                        <option>Waiver</option>
                        <option>Discount</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block tracking-widest px-1">Impact Scope</label>
                      <select
                        name="scope" value={formData.scope} onChange={handleInputChange}
                        className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4.5 font-bold text-slate-700 outline-none focus:border-indigo-500 appearance-none"
                      >
                        <option>Global</option>
                        <option>Regional</option>
                        <option>Selected Branches</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Financial Metric</label>
                          <select
                            name="calcType" value={formData.calcType} onChange={handleInputChange}
                            className="bg-white/10 text-white text-[10px] px-2 py-1 rounded-md border-none outline-none font-bold"
                          >
                            <option className="text-slate-900" value="Fixed">USD ($)</option>
                            <option className="text-slate-900" value="Percentage">Ratio (%)</option>
                          </select>
                        </div>
                        <input
                          type="number" name="value" value={formData.value} onChange={handleInputChange}
                          placeholder="0.00"
                          className="w-full bg-white/5 border border-white/10 rounded-[1.2rem] px-6 py-4 text-white font-black text-2xl outline-none focus:border-indigo-400 transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-black text-slate-400 uppercase mb-3 block tracking-widest">Grace Window (Days)</label>
                        <input
                          type="number" name="gracePeriod" value={formData.gracePeriod} onChange={handleInputChange}
                          className="w-full bg-white/5 border border-white/10 rounded-[1.2rem] px-6 py-4 text-white font-black text-2xl outline-none focus:border-indigo-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-8 py-5 rounded-2xl font-black text-slate-400 hover:bg-slate-50 transition-all uppercase tracking-widest text-xs"
                  >
                    Cancel Action
                  </button>
                  <button
                    onClick={handleDeploy}
                    className="flex-1 flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-5 rounded-[1.5rem] font-black shadow-2xl shadow-indigo-200 transition-all active:scale-95 uppercase tracking-widest text-xs"
                  >
                    <Save size={18} strokeWidth={3} />
                    {editingId ? 'Confirm Updates' : 'Authorize Deployment'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. GLOBAL CSS OVERRIDES */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        /* Responsive adjustments for very small screens */
        @media (max-width: 380px) {
          h1 { font-size: 1.5rem !important; }
          .p-6 { padding: 1.25rem !important; }
        }
      `}</style>
    </div>
  );
};

export default FeeRulePage;
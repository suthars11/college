import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRightLeft, History, Search, CheckCircle2, 
  Clock, Eye, X, Calendar, FileText, User 
} from 'lucide-react';

const StaffTransfer = () => {
  const [transfers] = useState([
    { id: 1, staffName: "Amit Kumar", fromSchool: "Bright Future Academy", toSchool: "Little Learners School", date: "05 Apr 2026", status: "Completed", reason: "Promotion", designation: "Senior Teacher" },
    { id: 2, staffName: "Priya Verma", fromSchool: "Sunshine Kindergarten", toSchool: "Smart Kids Academy", date: "10 Apr 2026", status: "Pending", reason: "Location Change", designation: "Accountant" },
    { id: 3, staffName: "Rahul Sharma", fromSchool: "Green Valley High", toSchool: "Blue Bell Public", date: "12 Apr 2026", status: "Completed", reason: "Mutual Transfer", designation: "Librarian" },
    { id: 4, staffName: "Anjali Singh", fromSchool: "Modern School", toSchool: "St. Xavier's", date: "15 Apr 2026", status: "Pending", reason: "Management Request", designation: "Principal" },
  ]);

  const [selectedStaff, setSelectedStaff] = useState(null); // Details dikhane ke liye state

  const stats = [
    { title: "Total Transfers", value: "24", icon: <ArrowRightLeft />, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Completed", value: "18", icon: <CheckCircle2 />, color: "text-green-600", bg: "bg-green-50" },
    { title: "Pending Approval", value: "06", icon: <Clock />, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants}
      className="min-h-screen"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Staff Transfer Management</h1>
          <p className="text-slate-500 font-medium">Relocate staff members between registered schools</p>
        </motion.div>
      </div>

      {/* 1. Transfer Stats */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((item, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5"
          >
            <div className={`p-4 rounded-2xl ${item.bg} ${item.color}`}>
              {React.cloneElement(item.icon, { size: 28 })}
            </div>
            <div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{item.title}</p>
              <h2 className="text-3xl font-black text-slate-800">{item.value}</h2>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 2. Transfer History Table */}
      <motion.div variants={itemVariants} className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <History size={20} /> Recent Transfer Logs
          </h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search logs..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none shadow-sm focus:ring-2 focus:ring-indigo-100 transition-all" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Staff Member</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Route</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Reason</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transfers.map((t) => (
                <tr key={t.id} className="group hover:bg-slate-50/80 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shadow-sm">
                        {t.staffName[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-700 leading-none">{t.staffName}</p>
                        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">{t.designation}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-center gap-4">
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-800 leading-tight truncate w-24">{t.fromSchool}</p>
                            <span className="text-[9px] text-slate-400 uppercase font-bold">Source</span>
                        </div>
                        <ArrowRightLeft size={14} className="text-indigo-400 shrink-0" />
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-800 leading-tight truncate w-24">{t.toSchool}</p>
                            <span className="text-[9px] text-slate-400 uppercase font-bold">Destination</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-semibold text-slate-600 flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" /> {t.date}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
                      {t.reason}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                      t.status === 'Completed' ? 'bg-green-100 text-green-700 shadow-sm shadow-green-50' : 'bg-orange-100 text-orange-700 shadow-sm shadow-orange-50'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => setSelectedStaff(t)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 border border-slate-200 rounded-xl text-xs font-bold hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                    >
                      <Eye size={14} /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* --- DETAILS MODAL --- */}
      <AnimatePresence>
        {selectedStaff && (
          <div className="fixed inset-0 flex items-center justify-center z-[110] p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl relative"
            >
              {/* Modal Header */}
              <div className="bg-indigo-600 p-8 text-white relative">
                <button 
                  onClick={() => setSelectedStaff(null)}
                  className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-black">
                    {selectedStaff.staffName[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black">{selectedStaff.staffName}</h2>
                    <p className="text-indigo-100 font-medium">{selectedStaff.designation}</p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transfer Date</p>
                    <div className="flex items-center gap-2 text-slate-700 font-bold">
                      <Calendar size={16} className="text-indigo-500" /> {selectedStaff.date}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</p>
                    <div className={`text-xs font-black uppercase ${selectedStaff.status === 'Completed' ? 'text-green-600' : 'text-orange-600'}`}>
                      {selectedStaff.status}
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase">From School</p>
                      <p className="text-sm font-bold text-slate-800">{selectedStaff.fromSchool}</p>
                    </div>
                    <ArrowRightLeft size={16} className="text-indigo-400" />
                    <div className="text-right">
                      <p className="text-[9px] font-black text-slate-400 uppercase">To School</p>
                      <p className="text-sm font-bold text-slate-800">{selectedStaff.toSchool}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <FileText size={12} /> Transfer Reason
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50">
                    {selectedStaff.reason} - This transfer was initiated based on the official guidelines for {selectedStaff.reason.toLowerCase()} and has been processed through the management portal.
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedStaff(null)}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StaffTransfer;
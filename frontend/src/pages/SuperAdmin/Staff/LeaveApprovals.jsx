import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, XCircle, Clock, FileText, 
  Eye, Check, X, Search, Filter, Mail, Briefcase 
} from 'lucide-react';

const LeaveApprovalPage = () => {
  const [leaves, setLeaves] = useState([
    { id: 1, name: "Arjun Singh", email: "arjun@school.com", position: "Senior Teacher", duration: "3 Days (10-12 Apr)", reason: "Family Function", status: "Pending" },
    { id: 2, name: "Sneha Rao", email: "sneha@school.com", position: "Accountant", duration: "1 Day (05 Apr)", reason: "Medical Checkup", status: "Approved" },
    { id: 3, name: "Vikram Datta", email: "vikram@school.com", position: "Librarian", duration: "5 Days (15-20 Apr)", reason: "Personal Work", status: "Rejected" },
    { id: 4, name: "Megha Pathak", email: "megha@school.com", position: "Music Teacher", duration: "2 Days (08-09 Apr)", reason: "Sick Leave", status: "Pending" },
  ]);

  const [selectedLeave, setSelectedLeave] = useState(null);

  const stats = [
    { title: "Total Leaves", value: "42", icon: <FileText />, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Approved", value: "28", icon: <CheckCircle />, color: "text-green-600", bg: "bg-green-50" },
    { title: "Rejected", value: "05", icon: <XCircle />, color: "text-red-600", bg: "bg-red-50" },
    { title: "Pending", value: "09", icon: <Clock />, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const handleStatusUpdate = (id, newStatus) => {
    setLeaves(leaves.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen font-sans"
    >
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Leave Approvals</h1>
        <p className="text-slate-500 font-medium">Review and manage staff leave requests</p>
      </div>

      {/* 1. Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5"
          >
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
              {React.cloneElement(stat.icon, { size: 24 })}
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
              <h2 className="text-2xl font-black text-slate-800">{stat.value}</h2>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. Leave Table Section */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden"
      >
        {/* Table Toolbar */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="relative w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition">
            <Filter size={18} /> Filter
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80">
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Employee</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Duration & Reason</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-100">
                        {leave.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{leave.name}</p>
                        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-bold mt-1">
                          <span className="flex items-center gap-1"><Mail size={10}/> {leave.email}</span>
                          <span className="flex items-center gap-1"><Briefcase size={10}/> {leave.position}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-bold text-slate-700">{leave.duration}</p>
                    <p className="text-xs text-slate-400 mt-1 italic">"{leave.reason}"</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      leave.status === 'Approved' ? 'bg-green-100 text-green-600' : 
                      leave.status === 'Rejected' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => setSelectedLeave(leave)}
                        className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                        title="View Details"
                      >
                        <Eye size={18} />
                      </button>
                      
                      {leave.status === 'Pending' && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(leave.id, 'Approved')}
                            className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm"
                            title="Approve"
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(leave.id, 'Rejected')}
                            className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* --- View Details Modal --- */}
      <AnimatePresence>
        {selectedLeave && (
          <div className="fixed inset-0 flex items-center justify-center z-[110] p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
                <h2 className="text-xl font-black">Leave Application</h2>
                <button onClick={() => setSelectedLeave(null)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 text-indigo-600 flex items-center justify-center text-2xl font-black">
                    {selectedLeave.name[0]}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{selectedLeave.name}</h3>
                    <p className="text-slate-400 font-bold text-xs uppercase">{selectedLeave.position}</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm font-medium">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Duration:</span>
                    <span className="text-slate-800 font-bold">{selectedLeave.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email Address:</span>
                    <span className="text-slate-800 font-bold">{selectedLeave.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Current Status:</span>
                    <span className={`font-black uppercase text-[10px] ${
                      selectedLeave.status === 'Approved' ? 'text-green-600' : 
                      selectedLeave.status === 'Rejected' ? 'text-red-600' : 'text-orange-600'
                    }`}>{selectedLeave.status}</span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Reason for Leave</p>
                    <p className="text-slate-700 leading-relaxed font-semibold italic">
                      "{selectedLeave.reason}"
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                   <button 
                    onClick={() => setSelectedLeave(null)}
                    className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LeaveApprovalPage;
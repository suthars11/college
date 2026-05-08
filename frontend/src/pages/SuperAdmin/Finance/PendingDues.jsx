import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Filter, MessageSquare, Download, 
  Calendar, MoreVertical, BellRing, Clock, 
  TrendingUp, TrendingDown, DollarSign, Wallet, 
  Clock3, BarChart3
} from 'lucide-react';

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const PendingDues = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const pendingData = [
    { id: "STU001", name: "Rahul Gupta", class: "10-A", totalDue: "₹15,000", dueDate: "25 March, 2026", status: "High" },
    { id: "STU042", name: "Ananya Singh", class: "12-B", totalDue: "₹8,400", dueDate: "30 March, 2026", status: "Medium" },
    { id: "STU108", name: "Ishaan Verma", class: "09-C", totalDue: "₹22,000", dueDate: "15 March, 2026", status: "High" },
    { id: "STU095", name: "Sneha Kapoor", class: "10-A", totalDue: "₹4,500", dueDate: "05 April, 2026", status: "Low" },
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className=" min-h-screen font-sans"
    >
      
      {/* --- HEADER --- */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Financial Overview</h3>
          <p className="text-slate-500 text-sm mt-1">Manage your school's revenue and pending collections.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm text-sm">
            <Download size={16} /> Export List
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-700 shadow-md transition-all text-sm">
            <BellRing size={16} /> Remind All
          </button>
        </div>
      </motion.div>

      {/* --- REVENUE CARDS (MATCHING UPLOADED IMAGE) --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <DueStatCard 
          title="Total Dues" 
          value="₹45,20,500" 
          percent="+12.5%" 
          trend="up" 
          icon={<DollarSign size={20} />} 
          color="indigo" 
        />
        <DueStatCard 
          title="Pending Dues" 
          value="₹38,10,000" 
          percent="+8.2%" 
          trend="up" 
          icon={<Wallet size={20} />} 
          color="emerald" 
        />
        <DueStatCard 
          title="Pending Dues Collection" 
          value="₹7,10,500" 
          percent="-2.4%" 
          trend="down" 
          icon={<Clock3 size={20} />} 
          color="orange" 
        />
        <DueStatCard 
          title="Other Income" 
          value="₹1,45,000" 
          percent="+5.0%" 
          trend="up" 
          icon={<BarChart3 size={20} />} 
          color="blue" 
        />
      </div>

      {/* --- TABLE AREA --- */}
      <motion.div variants={itemVariants} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 text-sm font-bold hover:bg-slate-100 transition-all">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {pendingData.map((student, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs uppercase">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-700 text-sm">{student.name}</p>
                        <p className="text-[10px] text-slate-400 font-medium tracking-tight">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-600">{student.class}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{student.totalDue}</td>
                  <td className="px-6 py-4 text-xs text-slate-500 font-medium">{student.dueDate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight ${
                      student.status === 'High' ? 'bg-rose-50 text-rose-600' : 
                      student.status === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- REDESIGNED STAT CARD (EXACT IMAGE STYLE) ---
const DueStatCard = ({ title, value, percent, trend, icon, color }) => {
  const colorMap = {
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', trend: 'text-emerald-500' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', trend: 'text-emerald-500' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', trend: 'text-rose-500' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', trend: 'text-emerald-500' },
  };

  const theme = colorMap[color];

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-[1.8rem] border border-transparent hover:border-slate-200 shadow-sm flex flex-col gap-4 transition-all"
    >
      <div className="flex justify-between items-start">
        <div className={`w-12 h-12 rounded-2xl ${theme.bg} ${theme.text} flex items-center justify-center shadow-sm`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-[11px] font-bold ${theme.trend}`}>
          {percent} {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <h2 className="text-2xl font-extrabold text-slate-800">{value}</h2>
      </div>
    </motion.div>
  );
};

export default PendingDues;
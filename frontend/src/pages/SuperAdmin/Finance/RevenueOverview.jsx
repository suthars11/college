import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, TrendingDown, DollarSign, 
  Users, CreditCard, ArrowUpRight, 
  Filter, Download, Calendar, Wallet, ChevronDown
} from 'lucide-react';
// Import Recharts components
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

// Mock Data for Multi-line graph
const graphData = [
  { name: 'Jan', tuition: 4000, dues: 2400, bus: 1200, mess: 1500, exam: 800 },
  { name: 'Feb', tuition: 3000, dues: 1398, bus: 1100, mess: 1400, exam: 900 },
  { name: 'Mar', tuition: 2000, dues: 9800, bus: 1300, mess: 1600, exam: 2500 },
  { name: 'Apr', tuition: 2780, dues: 3908, bus: 1200, mess: 1500, exam: 1000 },
  { name: 'May', tuition: 1890, dues: 4800, bus: 1400, mess: 1700, exam: 1200 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const RevenueOverview = () => {
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const classes = ["All Classes", "Class 10-A", "Class 10-B", "Class 11-A", "Class 12-C"];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen font-sans text-slate-800"
    >
      {/* --- HEADER --- */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Financial Overview</h3>
          <p className="text-slate-500 text-sm mt-1">Real-time revenue tracking and fee collection analytics.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          {/* CLASS FILTER DROPDOWN */}
          <div className="relative flex-1 md:flex-none">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full flex items-center justify-between gap-3 bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-bold text-slate-700 hover:border-indigo-400 transition-all shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-indigo-500" />
                <span className="text-sm">{selectedClass}</span>
              </div>
              <ChevronDown size={16} />
            </button>
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute z-50 top-full mt-2 w-full bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden"
                >
                  {classes.map((cls) => (
                    <button 
                      key={cls}
                      onClick={() => { setSelectedClass(cls); setIsFilterOpen(false); }}
                      className="w-full text-left px-4 py-3 text-sm font-semibold hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                    >
                      {cls}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">
            <Download size={18} /> Export Report
          </button>
        </div>
      </motion.div>

      {/* --- KPI STATS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="₹45,20,500" change="+12.5%" icon={<DollarSign />} color="indigo" />
        <StatCard title="Total Collected" value="₹38,10,000" change="+8.2%" icon={<Wallet />} color="green" />
        <StatCard title="Pending Dues" value="₹7,10,500" change="-2.4%" icon={<ClockIcon />} color="orange" />
        <StatCard title="Other Income" value="₹1,45,000" change="+5.0%" icon={<TrendingUp />} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- REVENUE GRAPH (Multi-Line Area Chart) --- */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-2">
            <div>
              <h4 className="font-bold text-slate-700">Unified Revenue Collection Trend</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Fees • Dues • Bus • Mess • Exam</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LegendItem color="#6366f1" label="Tuition" />
              <LegendItem color="#f43f5e" label="Dues" />
              <LegendItem color="#0ea5e9" label="Bus" />
            </div>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={graphData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTuition" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorDues" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/><stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip content={<CustomTooltip />} />
                
                {/* Multi-Lines */}
                <Area type="monotone" dataKey="tuition" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTuition)" />
                <Area type="monotone" dataKey="dues" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorDues)" />
                <Area type="monotone" dataKey="bus" stroke="#0ea5e9" strokeWidth={2} fill="none" />
                <Area type="monotone" dataKey="mess" stroke="#f59e0b" strokeWidth={2} fill="none" />
                <Area type="monotone" dataKey="exam" stroke="#10b981" strokeWidth={2} fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* --- REVENUE BY SOURCE --- */}
        <motion.div 
          variants={itemVariants}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h4 className="font-bold text-slate-700 mb-6">Revenue Sources</h4>
          <div className="space-y-6">
            <SourceProgress label="Tuition Fees" amount="₹28,00,000" percent={65} color="bg-indigo-500" />
            <SourceProgress label="Hostel Fees" amount="₹12,00,000" percent={20} color="bg-orange-500" />
            <SourceProgress label="Transport Fees" amount="₹4,00,000" percent={10} color="bg-blue-500" />
            <SourceProgress label="Examination" amount="₹1,20,500" percent={5} color="bg-emerald-500" />
          </div>
          
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Top Performer</p>
            <div className="flex justify-between items-center">
                <span className="font-bold text-slate-700">Class 10 - Section A</span>
                <span className="text-green-600 font-bold text-sm">98% Paid</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* --- RECENT TRANSACTIONS TABLE --- */}
      <motion.div 
        variants={itemVariants}
        className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h4 className="font-bold text-slate-700">Recent Transactions</h4>
          <button className="text-indigo-600 text-xs font-bold hover:underline">View All History</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Fee Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <TransactionRow id="#TXN-9021" name="Aditya Singh" category="Tuition Fee" date="02 April, 2026" amount="₹15,000" status="Success" />
              <TransactionRow id="#TXN-9022" name="Priya Verma" category="Hostel Fee" date="02 April, 2026" amount="₹8,500" status="Pending" />
              <TransactionRow id="#TXN-9023" name="Rahul Kumar" category="Transport Fee" date="01 April, 2026" amount="₹2,500" status="Success" />
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- HELPER COMPONENTS ---

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-1.5">
    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
    <span className="text-[10px] font-bold text-slate-500 uppercase">{label}</span>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white p-3 rounded-xl shadow-2xl border border-slate-800">
        <p className="text-[10px] font-bold text-slate-400 mb-2">{label} Breakdown</p>
        <div className="space-y-1">
          {payload.map((entry, index) => (
            <div key={index} className="flex justify-between gap-4 items-center">
              <span className="text-[10px] font-bold" style={{ color: entry.color }}>{entry.name}:</span>
              <span className="text-xs font-black">₹{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const StatCard = ({ title, value, change, icon, color }) => {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600"
  };
  
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colors[color]}`}>
          {React.cloneElement(icon, { size: 24 })}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${change.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
          {change} {change.startsWith('+') ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}
        </div>
      </div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{title}</p>
      <h2 className="text-2xl font-black text-slate-800 mt-1">{value}</h2>
    </motion.div>
  );
};

const SourceProgress = ({ label, amount, percent, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
      <div>
        <p className="text-xs font-bold text-slate-700">{label}</p>
        <p className="text-[10px] text-slate-400 font-medium">{amount}</p>
      </div>
      <span className="text-xs font-black text-slate-600">{percent}%</span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full ${color}`} 
      />
    </div>
  </div>
);

const TransactionRow = ({ id, name, category, date, amount, status }) => (
  <tr className="hover:bg-slate-50/50 transition-colors group">
    <td className="px-6 py-4 font-medium text-slate-400 text-xs group-hover:text-indigo-600 transition-colors">{id}</td>
    <td className="px-6 py-4 font-bold text-slate-700 text-sm">{name}</td>
    <td className="px-6 py-4 text-xs font-bold text-slate-500">{category}</td>
    <td className="px-6 py-4 text-xs text-slate-400">{date}</td>
    <td className="px-6 py-4 font-black text-slate-800 text-sm">{amount}</td>
    <td className="px-6 py-4">
      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
        status === 'Success' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
      }`}>
        {status}
      </span>
    </td>
  </tr>
);

const ClockIcon = ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);

export default RevenueOverview;
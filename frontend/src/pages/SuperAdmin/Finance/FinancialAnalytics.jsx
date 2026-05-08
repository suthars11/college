import React from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Wallet, 
  Users, Calendar, ArrowUpRight, ArrowDownRight,
  School, Bus, Utensils, PencilRuler, PartyPopper,Clock
} from 'lucide-react';

// --- MOCK DATA ---
const monthlyData = [
  { name: 'Jan', income: 450000, expense: 320000 },
  { name: 'Feb', income: 520000, expense: 380000 },
  { name: 'Mar', income: 610000, expense: 410000 },
  { name: 'Apr', income: 580000, expense: 450000 },
  { name: 'May', income: 720000, expense: 490000 },
  { name: 'Jun', income: 850000, expense: 520000 },
];

const feeBreakdown = [
  { name: 'Academic Fee', value: 400000, color: '#4F46E5' },
  { name: 'Bus Fee', value: 120000, color: '#F59E0B' },
  { name: 'Mess Fee', value: 180000, color: '#10B981' },
  { name: 'Exam Fee', value: 90000, color: '#6366F1' },
];

const FinancialAnalytics = () => {
  return (
    <div className="min-h-screen font-sans">
      
      {/* --- HEADER --- */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Finance Dashboard</h1>
        <p className="text-slate-500 text-sm font-medium">Real-time school revenue & operational expenditure analysis.</p>
      </div>

      {/* --- TOP REVENUE CARDS (Image Style) --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="₹24,50,000" percent="+14.2%" trend="up" icon={<DollarSign size={20}/>} color="indigo" />
        <StatCard title="Total Expenses" value="₹12,20,000" percent="+5.1%" trend="down" icon={<Wallet size={20}/>} color="rose" />
        <StatCard title="Outstanding Dues" value="₹4,10,500" percent="-2.4%" trend="down" icon={<Clock3 size={20}/>} color="orange" />
        <StatCard title="Net Profit" value="₹8,19,500" percent="+10.5%" trend="up" icon={<TrendingUp size={20}/>} color="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* --- MULTI-LINE CHART (Income vs Expense Trend) --- */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Income vs Expense Trend</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold outline-none">
              <option>Last 6 Months</option>
              <option>Yearly</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Area type="monotone" dataKey="income" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#F43F5E" strokeWidth={3} fillOpacity={0} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- PIE CHART (Fees Breakdown) --- */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Revenue Sources</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={feeBreakdown} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value">
                  {feeBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {feeBreakdown.map((item) => (
              <div key={item.name} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-slate-500 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-800">₹{(item.value/1000).toFixed(1)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- EXPENSE BREAKDOWN & RECENT ACTIVITY --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Expense Categories */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Operational Expenses</h3>
          <div className="grid grid-cols-2 gap-4">
            <ExpenseItem icon={<PencilRuler size={18}/>} title="Classroom Facilities" amount="₹45,000" color="blue" />
            <ExpenseItem icon={<PartyPopper size={18}/>} title="Annual Events" amount="₹1,20,000" color="purple" />
            <ExpenseItem icon={<School size={18}/>} title="Staff Salaries" amount="₹8,50,000" color="emerald" />
            <ExpenseItem icon={<Bus size={18}/>} title="Bus Maintenance" amount="₹35,000" color="orange" />
          </div>
        </div>

        {/* Quick Actions / Dues Alerts */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Critical Pending Dues</h3>
          <div className="space-y-4">
            {[
              { name: "Rahul Verma", type: "Mess Fee", due: "₹12,400", status: "Critical" },
              { name: "Sanya Malik", type: "Bus Fee", due: "₹4,500", status: "Pending" }
            ].map((due, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-indigo-600 shadow-sm">
                    {due.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{due.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{due.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-rose-600">{due.due}</p>
                  <span className="text-[9px] font-black uppercase text-rose-400">Remind Now</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const StatCard = ({ title, value, percent, trend, icon, color }) => {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600',
    rose: 'bg-rose-50 text-rose-600',
    orange: 'bg-orange-50 text-orange-600',
    emerald: 'bg-emerald-50 text-emerald-600',
  };
  return (
    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-[1.8rem] border border-slate-100 shadow-sm">
      <div className="flex justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorMap[color]}`}>{icon}</div>
        <div className={`flex items-center gap-1 text-[11px] font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
          {percent} {trend === 'up' ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
        </div>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <h2 className="text-2xl font-black text-slate-800">{value}</h2>
    </motion.div>
  );
};

const ExpenseItem = ({ icon, title, amount, color }) => (
  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-white shadow-sm text-slate-600 group-hover:text-indigo-600 transition-colors`}>{icon}</div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-1">{title}</p>
    <p className="text-base font-black text-slate-800">{amount}</p>
  </div>
);

const Clock3 = (props) => <Clock {...props} />; // Placeholder fix

export default FinancialAnalytics;
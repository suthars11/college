import React from 'react';
import { motion } from 'framer-motion'; // Import Framer Motion
import { 
  Calendar, Clock, Truck, Home, 
  FileText, Plus, Trash2, Save, AlertTriangle, 
  Percent, Edit3
} from 'lucide-react';

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const SuperAdminFeeStructure = () => {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen font-sans text-slate-800"
    >
      
      {/* --- HEADER --- */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Master Fee Structure</h3>
          <p className="text-slate-500 text-sm mt-1">Configure installments, penalties, and service charges.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all w-full md:w-auto justify-center"
        >
          <Plus size={18} /> Add New Fee Structure
        </motion.button>
      </motion.div>

      <div className="flex flex-col gap-8">
        
        {/* --- 1. MAIN INSTALLMENT PLANNER --- */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                <Calendar size={20} />
              </div>
              <h4 className="font-bold text-slate-700 uppercase text-xs tracking-widest">Tuition Fee Installments</h4>
            </div>
            <motion.button 
              whileHover={{ x: 5 }}
              className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-indigo-100 transition-all"
            >
              <Plus size={14}/> ADD NEW INSTALLMENT
            </motion.button>
          </div>
          
          <div className="p-2 overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Installment Name</th>
                  <th className="px-6 py-4">Percentage (%)</th>
                  <th className="px-6 py-4">Target Due Date</th>
                  <th className="px-6 py-4">Advance Discount</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <InstallmentRow name="Quarter 1 (Admission)" percent="40" date="2026-04-10" discount="5%" />
                <InstallmentRow name="Quarter 2" percent="20" date="2026-07-15" discount="2%" />
                <InstallmentRow name="Quarter 3" percent="20" date="2026-10-15" discount="2%" />
                <InstallmentRow name="Quarter 4" percent="20" date="2027-01-15" discount="0%" />
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* --- 2. SERVICE CHARGES --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeeCard icon={<Truck size={20}/>} title="Transport (Bus)" color="blue" delay={0.2}>
            <div className="space-y-4 mt-2">
              <ChargeInput label="Monthly Fee" value="2,500" />
              <ChargeInput label="Yearly One-time" value="28,000" />
            </div>
          </FeeCard>

          <FeeCard icon={<Home size={20}/>} title="Hostel & Mess" color="orange" delay={0.3}>
            <div className="space-y-4 mt-2">
              <ChargeInput label="Standard Room" value="60,000" />
              <ChargeInput label="Security Deposit" value="5,000" />
            </div>
          </FeeCard>

          <motion.div 
            variants={itemVariants}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-600"><FileText size={20}/></div>
                <h4 className="font-bold text-slate-700">Exam Charges</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Per Exam</p>
                  <p className="text-sm font-black mt-1">₹1,200</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Fine/Paper</p>
                  <p className="text-sm font-black mt-1">₹300</p>
                </div>
              </div>
            </div>
            <label className="mt-4 flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded accent-indigo-600 cursor-pointer" />
              <span className="text-xs font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">Apply Auto-Billing</span>
            </label>
          </motion.div>
        </div>

        {/* --- 3. BOTTOM SECTION: RULES & PERKS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
          
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          >
            <motion.div 
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-6 -right-6 opacity-10"
            >
              <AlertTriangle size={120} />
            </motion.div>
            <div className="relative z-10">
              <h4 className="text-amber-400 font-bold flex items-center gap-2 text-sm uppercase tracking-widest mb-6">
                <Clock size={18} /> Fine Calculation Engine
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Grace Days</label>
                  <input type="text" defaultValue="5" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Penalty / Day (₹)</label>
                  <input type="text" defaultValue="50" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-dashed border-slate-700">
                  <p className="text-[11px] text-slate-400 leading-tight italic">
                    Example: Fine starts after 5 grace days.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="bg-indigo-600 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20"><Percent size={100} /></div>
            <div>
              <h4 className="font-bold text-white text-sm uppercase tracking-widest mb-2">Early-Bird Advantage</h4>
              <p className="text-indigo-100 text-xs mb-6 max-w-sm">Discount for full annual advance payment.</p>
            </div>
            <div className="flex items-center gap-4">
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-2xl"
              >
                <input type="text" defaultValue="10" className="bg-transparent w-12 text-center text-2xl font-black outline-none" />
                <span className="text-xl font-bold mr-2">%</span>
              </motion.div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">Off On Full Payment</span>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

// --- HELPER COMPONENTS WITH ANIMATION ---

const InstallmentRow = ({ name, percent, date, discount }) => (
  <motion.tr 
    variants={itemVariants}
    className="group hover:bg-slate-50 transition-all cursor-default"
  >
    <td className="px-6 py-5 font-bold text-slate-700">{name}</td>
    <td className="px-6 py-5">
      <div className="bg-slate-100 w-fit px-3 py-1.5 rounded-lg text-sm font-bold text-slate-600">
        {percent}%
      </div>
    </td>
    <td className="px-6 py-5 font-medium text-slate-500">{date}</td>
    <td className="px-6 py-5">
      <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-md border border-green-100">
        {discount}
      </span>
    </td>
    <td className="px-6 py-5 text-right">
      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <motion.button whileHover={{ scale: 1.1 }} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit3 size={18} /></motion.button>
        <motion.button whileHover={{ scale: 1.1 }} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></motion.button>
      </div>
    </td>
  </motion.tr>
);

const FeeCard = ({ icon, title, children, color, delay }) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600"
  };
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${colorMap[color]}`}>{icon}</div>
        <h4 className="font-bold text-slate-700">{title}</h4>
      </div>
      {children}
    </motion.div>
  );
};

const ChargeInput = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{label}</p>
    <div className="flex items-center border-b border-slate-100 pb-2 hover:border-indigo-300 transition-colors">
      <span className="text-slate-400 text-xs mr-1">₹</span>
      <input type="text" defaultValue={value} className="w-full bg-transparent font-black text-slate-700 outline-none" />
    </div>
  </div>
);

export default SuperAdminFeeStructure;
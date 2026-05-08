import React, { useState } from 'react';
import { 
  Percent, Users, UserPlus, Trash2, 
  Edit3, Search, Filter, Plus, Save, 
  CheckCircle, AlertTriangle, FileText
} from 'lucide-react';

const FeeWaiverManager = () => {
  // Mock Data aligned with school structure
  const [waivers, setWaivers] = useState([
    { id: 1, name: 'Merit Scholarship', type: 'Percentage', value: '50%', category: 'Academic', students: 12 },
    { id: 2, name: 'Sibling Discount', type: 'Fixed Amount', value: '₹5,000', category: 'General', students: 25 },
    { id: 3, name: 'Staff Ward Perk', type: 'Percentage', value: '100%', category: 'Staff', students: 8 },
    { id: 4, name: 'Student Discount', type: 'Percentage', value: '100%', category: 'General', students: 7 },
    { id: 5, name: 'Sibling Discount', type: 'Fixed Amount', value: '₹5,000', category: 'General', students: 25 },
    { id: 6, name: 'Staff Ward Perk', type: 'Percentage', value: '100%', category: 'Staff', students: 8 },

  ]);

  return (
    <div className="min-h-screen font-sans text-slate-800">
      
      {/* --- HEADER & BREADCRUMB (ERP Style) --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-3xl md:text-3xl font-bold text-slate-800">Fee Waiver & Scholarship</h3>
          <p className="text-slate-500 text-sm mt-1">Manage fee waivers, scholarships, and discounts for students.</p>
        </div>
        {/* Main Action Button */}
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all w-full md:w-auto justify-center">
          <UserPlus size={18} /> Assign Waiver to Student
        </button>
      </div>

      {/* --- QUICK STATS CARDS --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard label="Total Waiver Types" value="06" icon={<Percent size={20}/>} color="indigo" />
        <StatCard label="Students Benefitting" value="45" icon={<Users size={20}/>} color="green" />
        <StatCard label="Total Waived Amount" value="₹1.2M" icon={<FileText size={20}/>} color="orange" />
        <StatCard label="Pending Approvals" value="03" icon={<AlertTriangle size={20}/>} color="red" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* --- LEFT COLUMN: CREATE/EDIT WAIVER FORM --- */}
        <div className="xl:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-6">
            <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
              <Plus size={20} className="text-indigo-600" /> Create New Waiver Type
            </h4>
            
            <div className="space-y-5">
              <InputGroup label="Waiver Name" placeholder="e.g. Sports Scholarship" />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Waiver Type</label>
                  <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20">
                    <option>Percentage (%)</option>
                    <option>Fixed Amount (₹)</option>
                  </select>
                </div>
                <InputGroup label="Value" placeholder="50 or 5000" type="number" />
              </div>

              <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fee Categories Applicable</label>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {['Tuition', 'Hostel', 'Transport', 'Exam'].map(fee => (
                        <label key={fee} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 rounded accent-indigo-600" />
                            <span className="group-hover:text-indigo-600">{fee} Fee</span>
                        </label>
                    ))}
                  </div>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100">
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black shadow-lg shadow-slate-200 transition-all text-sm uppercase tracking-widest">
                  <Save size={18} /> Save Waiver Type
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: EXISTING WAIVERS LIST --- */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            
            {/* Table Toolbar */}
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
              <h4 className="font-bold text-slate-700 text-sm uppercase tracking-tight">Defined Waiver Types</h4>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Search waivers..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-100"><Filter size={18}/></button>
              </div>
            </div>

            {/* ERP Style Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead className="bg-[#F8FAFC] text-slate-600 text-[11px] font-black uppercase tracking-widest border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">Waiver Name</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Value</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4 text-center">Students</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {waivers.map((w) => (
                    <tr key={w.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 font-semibold text-slate-800">{w.name}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">{w.type}</td>
                      <td className="px-6 py-4 font-black text-indigo-600">{w.value}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-slate-100 rounded text-xs font-medium text-slate-600">{w.category}</span>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-500">{w.students}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all"><Edit3 size={16}/></button>
                          <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"><Trash2 size={16}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- HELPER COMPONENTS (Reusable across ERP) ---

const StatCard = ({ label, value, icon, color }) => {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    green: "bg-green-50 text-green-700 border-green-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    red: "bg-red-50 text-red-700 border-red-100"
  };
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
        <h3 className="text-2xl font-extrabold text-slate-800">{value}</h3>
      </div>
      <div className={`p-3.5 rounded-xl border-2 ${colors[color]}`}>
        {icon}
      </div>
    </div>
  );
};

const InputGroup = ({ label, placeholder, type = "text" }) => (
  <div className="space-y-1.5">
    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder} 
      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all" 
    />
  </div>
);

export default FeeWaiverManager;
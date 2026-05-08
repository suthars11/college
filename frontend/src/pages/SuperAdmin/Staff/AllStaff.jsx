import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserCheck, UserX, Briefcase, 
  UserRound, Eye, Trash2, Search, Plus, X 
} from 'lucide-react';

const AllStaff = () => {
  const [staffList, setStaffList] = useState([
    { id: 1, name: "Arjun Singh", position: "Senior Teacher", status: "Active", joiningDate: "12 Jan 2024", type: "Teacher", email: "arjun@school.com" },
    { id: 2, name: "Sneha Rao", position: "Accountant", status: "Active", joiningDate: "05 Feb 2024", type: "Non-Teacher", email: "sneha@school.com" },
    { id: 3, name: "Rohan Mehra", position: "Junior Teacher", status: "Inactive", joiningDate: "20 Mar 2023", type: "Teacher", email: "rohan@school.com" },
    { id: 4, name: "Priya Verma", position: "Librarian", status: "Active", joiningDate: "15 May 2024", type: "Non-Teacher", email: "priya@school.com" },
    { id: 5, name: "Amit Kumar", position: "HOD Maths", status: "Active", joiningDate: "10 Jan 2023", type: "Teacher", email: "amit@school.com" },
  ]);

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // --- NEW STATES FOR ADD STAFF ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "", position: "", type: "Teacher", email: "", status: "Active"
  });

  // Updated Stats to be dynamic based on staffList
  const stats = [
    { title: "Total Staff", value: staffList.length.toString(), icon: <Users />, color: "text-blue-600", bg: "bg-blue-50", trend: "+5%" },
    { title: "Active", value: staffList.filter(s => s.status === 'Active').length.toString(), icon: <UserCheck />, color: "text-green-600", bg: "bg-green-50", trend: "+2%" },
    { title: "Inactive", value: staffList.filter(s => s.status === 'Inactive').length.toString(), icon: <UserX />, color: "text-red-600", bg: "bg-red-50", trend: "-1%" },
    { title: "Teachers", value: staffList.filter(s => s.type === 'Teacher').length.toString(), icon: <Briefcase />, color: "text-purple-600", bg: "bg-purple-50", trend: "+4%" },
    { title: "Non-Teacher", value: staffList.filter(s => s.type === 'Non-Teacher').length.toString(), icon: <UserRound />, color: "text-orange-600", bg: "bg-orange-50", trend: "+1%" },
  ];

  const handleDelete = (id) => {
    setStaffList(staffList.filter(staff => staff.id !== id));
  };

  // --- HANDLER TO SAVE NEW STAFF ---
  const handleAddStaff = (e) => {
    e.preventDefault();
    const newEntry = {
      ...formData,
      id: Date.now(),
      joiningDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    setStaffList([newEntry, ...staffList]);
    setIsAddModalOpen(false);
    setFormData({ name: "", position: "", type: "Teacher", email: "", status: "Active" });
  };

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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center  mb-8">
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Staff Directory</h1>
          <p className="text-slate-500 font-medium">Overview and management of school personnel</p>
        </motion.div>
        
        {/* Updated Button to open modal */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 font-semibold"
        >
          <Plus size={20} /> Add New Staff
        </motion.button>
      </div>

      {/* 1. Stats Cards Section */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10"
      >
        {stats.map((item, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between items-center mb-6">
              <div className={`p-4 rounded-2xl ${item.bg} ${item.color}`}>
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                  {item.trend}
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{item.title}</p>
              <h2 className="text-3xl font-black text-slate-800 mt-1">{item.value}</h2>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 2. Search & Table Container */}
      <motion.div 
        variants={itemVariants}
        className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden"
      >
        {/* Search Bar */}
        <div className="p-6 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center bg-slate-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search staff members..."
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <select className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer">
              <option>All Departments</option>
              <option>Academic</option>
              <option>Administration</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Name & Details</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Position</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {staffList.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map((staff) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    key={staff.id} 
                    className="group hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <motion.div 
                          whileHover={{ rotate: 10 }}
                          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-black shadow-lg shadow-blue-100"
                        >
                          {staff.name[0]}
                        </motion.div>
                        <div>
                          <p className="text-base font-bold text-slate-800">{staff.name}</p>
                          <p className="text-xs text-slate-500 font-medium">{staff.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700">{staff.position}</span>
                        <span className="text-[10px] text-blue-500 font-black uppercase tracking-tighter">{staff.type}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex justify-center">
                        <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider ${
                          staff.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {staff.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedStaff(staff)}
                          className="p-3 bg-white text-blue-600 shadow-sm border border-slate-100 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
                        >
                          <Eye size={18} />
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(staff.id)}
                          className="p-3 bg-white text-red-600 shadow-sm border border-slate-100 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* --- ADD NEW STAFF MODAL --- */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-[110] p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsAddModalOpen(false)} 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl relative z-10 p-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-slate-800">Add New Staff</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><X size={20}/></button>
              </div>
              <form onSubmit={handleAddStaff} className="space-y-4">
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Position</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. Senior Teacher"
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Joining Date</label>
                  <input 
                    required 
                    type="date" 
                    value={formData.joiningDate}
                    onChange={(e) => setFormData({...formData, joiningDate: e.target.value})}
                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="email@school.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none cursor-pointer"
                    >
                      <option value="Teacher">Teacher</option>
                      <option value="Non-Teacher">Non-Teacher</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none cursor-pointer"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-xl shadow-blue-100 mt-4"
                >
                  Save Staff Member
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Details Modal */}
      <AnimatePresence>
        {selectedStaff && (
          <div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStaff(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl relative z-10"
            >
              <button 
                onClick={() => setSelectedStaff(null)}
                className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-white flex flex-col items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
                <motion.div 
                  initial={{ rotate: -15, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  className="w-32 h-32 rounded-[2.5rem] bg-white p-1 shadow-2xl mb-4"
                >
                  <div className="w-full h-full rounded-[2.2rem] bg-blue-50 flex items-center justify-center text-4xl font-black text-blue-600">
                    {selectedStaff.name[0]}
                  </div>
                </motion.div>
                <h2 className="text-2xl font-black">{selectedStaff.name}</h2>
                <p className="text-blue-100 font-medium uppercase tracking-widest text-xs mt-1">{selectedStaff.position}</p>
              </div>

              <div className="p-10 space-y-8 bg-white">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { label: "Department", value: selectedStaff.type },
                    { label: "Current Status", value: selectedStaff.status },
                    { label: "Onboarded On", value: selectedStaff.joiningDate },
                    { label: "Contact Email", value: selectedStaff.email }
                  ].map((info, i) => (
                    <div key={i}>
                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">{info.label}</p>
                      <p className="text-slate-800 font-bold">{info.value}</p>
                    </div>
                  ))}
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedStaff(null)}
                  className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition shadow-xl shadow-slate-200"
                >
                  Return to List
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AllStaff;
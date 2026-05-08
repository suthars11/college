import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, MapPin, Plus, Trash2, 
  FileText, Search, Filter, Printer, ChevronLeft, 
  ChevronRight, LayoutGrid, List, Edit, Eye, X 
} from 'lucide-react';

const SuperAdminExamSchedule = () => {
  const [activeTab, setActiveTab] = useState('table');
  const [currentDate, setCurrentDate] = useState(new Date());

  // --- NEW STATES FOR MODALS ---
  const [isModalOpen, setIsModalOpen] = useState(false); // For Add Form
  const [viewingSchedule, setViewingSchedule] = useState(null); // For View Details

  const [schedules, setSchedules] = useState([
    { id: 1, name: "Sessional-1", class: "7-C", startDate: "2026-04-10", status: "Published", room: "R-101", time: "09:00 AM", supervisor: "Dr. Sharma", totalStudents: 45 },
    { id: 2, name: "Semester Final", class: "12-A", startDate: "2026-05-15", status: "Draft", room: "Main Hall", time: "02:00 PM", supervisor: "Prof. Verma", totalStudents: 120 },
    { id: 3, name: "Practical Viva", class: "12-B", startDate: "2026-04-20", status: "Published", room: "Lab-2", time: "10:00 AM", supervisor: "Mr. Gupta", totalStudents: 30 },
    { id: 4, name: "Sessional-1", class: "7-C", startDate: "2026-04-10", status: "Published", room: "R-101", time: "09:00 AM", supervisor: "Dr. Sharma", totalStudents: 45 },
    { id: 5, name: "Practical Viva", class: "12-B", startDate: "2026-04-20", status: "Published", room: "Lab-2", time: "10:00 AM", supervisor: "Mr. Gupta", totalStudents: 30 },
    { id: 6, name: "Semester Final", class: "12-A", startDate: "2026-05-15", status: "Draft", room: "Main Hall", time: "02:00 PM", supervisor: "Prof. Verma", totalStudents: 120 },
    { id: 7, name: "Practical Viva", class: "12-B", startDate: "2026-04-20", status: "Published", room: "Lab-2", time: "10:00 AM", supervisor: "Mr. Gupta", totalStudents: 30 }
  ]);

  // --- CALENDAR LOGIC ---
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const totalDays = daysInMonth(year, month);
  const startGap = firstDayOfMonth(year, month);

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  return (
    <div className="min-h-screen font-sans">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Exam Schedule</h3>
          <p className="text-sm text-slate-500 mt-1">Manage and organize your exam schedules efficiently</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all"
          >
            <Plus size={18} /> Add New Schedule
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard label="Total Exams" value="24" icon={<CalendarIcon size={20}/>} color="blue" />
        <StatCard label="Published" value="18" icon={<FileText size={20}/>} color="green" />
        <StatCard label="Upcoming" value="06" icon={<Clock size={20}/>} color="orange" />
        <StatCard label="Drafts" value="02" icon={<Edit size={20}/>} color="red" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
            <button onClick={() => setActiveTab('table')} className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'table' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
              <List size={14}/> LIST
            </button>
            <button onClick={() => setActiveTab('calendar')} className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'calendar' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
              <LayoutGrid size={14}/> CALENDAR
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Search exams..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none" />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50"><Filter size={18}/></button>
          </div>
        </div>

        {activeTab === 'table' ? (
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse text-sm">
               <thead className="bg-[#F8FAFC] text-slate-600 font-semibold border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-4">Exam Name</th>
                   <th className="px-6 py-4">Class & Sem</th>
                   <th className="px-6 py-4">Date & Time</th>
                   <th className="px-6 py-4">Venue</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 text-slate-700">
                 {schedules.map((s) => (
                   <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                     <td className="px-6 py-4 font-semibold">{s.name}</td>
                     <td className="px-6 py-4">{s.class}</td>
                     <td className="px-6 py-4">
                       <div className="font-medium">{s.startDate}</div>
                       <div className="text-xs text-indigo-500 font-bold">{s.time}</div>
                     </td>
                     <td className="px-6 py-4"><span className="bg-slate-100 px-2 py-1 rounded text-xs">{s.room}</span></td>
                     <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${s.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {s.status}
                        </span>
                     </td>
                     <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => setViewingSchedule(s)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-all">
                            <Eye size={16}/>
                          </button>
                          <button className="p-1.5 text-slate-400 hover:text-slate-600"><Edit size={16}/></button>
                        </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        ) : (
          <div className="p-6">
             <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-slate-700 text-lg uppercase tracking-tight">
                  {monthName} <span className="text-indigo-600">{year}</span>
                </h4>
                <div className="flex gap-2">
                  <button onClick={handlePrevMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all"><ChevronLeft size={18}/></button>
                  <button onClick={() => setCurrentDate(new Date())} className="px-4 py-1 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-50 uppercase">Today</button>
                  <button onClick={handleNextMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all"><ChevronRight size={18}/></button>
                </div>
             </div>

             <div className="grid grid-cols-7 gap-1">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-center py-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">{d}</div>
                ))}
                
                {Array.from({ length: startGap }).map((_, i) => (
                  <div key={`gap-${i}`} className="min-h-[100px] bg-slate-50/50 rounded-lg border border-slate-50"></div>
                ))}

                {Array.from({ length: totalDays }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const hasExam = schedules.filter(s => s.startDate === dateStr);

                  return (
                    <div key={dayNum} className={`min-h-[100px] border border-slate-100 rounded-lg p-2 transition-all hover:border-indigo-200 hover:shadow-sm ${hasExam.length > 0 ? 'bg-indigo-50/30' : 'bg-white'}`}>
                      <span className={`text-xs font-bold ${hasExam.length > 0 ? 'text-indigo-600' : 'text-slate-400'}`}>{dayNum}</span>
                      {hasExam.map(exam => (
                        <div key={exam.id} onClick={() => setViewingSchedule(exam)} className="mt-1 p-1 bg-white border border-indigo-100 rounded shadow-[0_1px_2px_rgba(0,0,0,0.05)] cursor-pointer">
                           <p className="text-[9px] font-bold text-indigo-700 truncate leading-tight">{exam.name}</p>
                           <p className="text-[8px] text-slate-400 font-medium">{exam.class}</p>
                        </div>
                      ))}
                    </div>
                  );
                })}
             </div>
          </div>
        )}
      </div>

      {/* --- ADD NEW SCHEDULE MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800">Add New Exam Schedule</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-full"><X size={20}/></button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Exam Title</label>
                  <input type="text" placeholder="e.g. Sessional-2" className="border rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Class</label>
                  <input type="text" placeholder="e.g. 10-B" className="border rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Venue/Room</label>
                  <input type="text" placeholder="e.g. Hall-A" className="border rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Exam Date</label>
                  <input type="date" className="border rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-600">Start Time</label>
                  <input type="time" className="border rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-800">Cancel</button>
                <button type="button" className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700">Save Schedule</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- VIEW DETAILS MODAL --- */}
      {viewingSchedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 bg-indigo-600 text-white flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Exam Details</p>
                <h3 className="text-lg font-bold">{viewingSchedule.name}</h3>
              </div>
              <button onClick={() => setViewingSchedule(null)} className="p-2 hover:bg-indigo-500 rounded-full transition-all"><X size={20}/></button>
            </div>
            <div className="p-6 space-y-6">
               <div className="grid grid-cols-2 gap-4">
                  <DetailItem label="Class" value={viewingSchedule.class} />
                  <DetailItem label="Venue" value={viewingSchedule.room} />
                  <DetailItem label="Date" value={viewingSchedule.startDate} />
                  <DetailItem label="Time" value={viewingSchedule.time} />
               </div>
               <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-500">Supervisor:</span>
                    <span className="text-xs font-bold text-slate-800">{viewingSchedule.supervisor || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-500">Total Students:</span>
                    <span className="text-xs font-bold text-slate-800">{viewingSchedule.totalStudents || '0'} Students</span>
                  </div>
               </div>
               <div className="flex gap-2">
                  <button className="flex-1 py-2.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-all">Edit Info</button>
                  <button className="flex-1 py-2.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-all">Download Hall Ticket</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</span>
    <span className="text-sm font-bold text-slate-700">{value}</span>
  </div>
);

const StatCard = ({ label, value, icon, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    red: 'bg-red-50 text-red-600 border-red-100',
  };
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-all">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
        <h2 className="text-2xl font-bold text-slate-800">{value}</h2>
      </div>
      <div className={`p-3 rounded-lg border ${colors[color]} group-hover:scale-110 transition-transform`}>{icon}</div>
    </div>
  );
};

export default SuperAdminExamSchedule;
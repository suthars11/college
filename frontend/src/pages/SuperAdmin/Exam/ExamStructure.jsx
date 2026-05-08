import React, { useState } from 'react';
import { 
  Plus, Calendar, BookOpen, CheckCircle2, 
  Settings2, ChevronRight, LayoutGrid, 
  Trash2, Edit3, Save, AlertCircle, Clock,
  View, X // Added X for closing the view
} from 'lucide-react';

const ExamStructurePage = () => {
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'create'
  const [step, setStep] = useState(1);

  // --- NEW STATE FOR VIEW ---
  const [viewingExam, setViewingExam] = useState(null);

  // Mock Data for Existing Exams
  const existingExams = [
    { id: 1, name: "Sessional Test 1", session: "2025-26", class: "10-A", subjects: 6, status: "Published", date: "Oct 12, 2025" },
    { id: 2, name: "Mid-Term Examination", session: "2025-26", class: "9-C", subjects: 5, status: "Draft", date: "Dec 05, 2025" },
    { id: 3, name: "Final Semester Exam", session: "2024-25", class: "8-B", subjects: 8, status: "Completed", date: "June 20, 2025" },
    { id: 4, name: "Unit Test", session: "2025-26", class: "10-A", subjects: 6, status: "Published", date: "Oct 12, 2025" },
    { id: 5, name: "Sessional Test 2", session: "2025-26", class: "9-C", subjects: 5, status: "Draft", date: "Dec 05, 2025" },
    { id: 6, name: "Final Semester Exam", session: "2024-25", class: "8-B", subjects: 8, status: "Completed", date: "June 20, 2025" }
  ];

  return (
    <div className="min-h-screen font-sans">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Exam Structure Manager</h1>
          <p className="text-slate-500 text-sm font-medium">Define, schedule, and manage academic assessments</p>
        </div>
        <button 
          onClick={() => setActiveTab(activeTab === 'list' ? 'create' : 'list')}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          {activeTab === 'list' ? <><Plus size={20} /> Create New Exam</> : <><LayoutGrid size={20} /> View All Exams</>}
        </button>
      </div>

      {activeTab === 'list' ? (
        <div className="space-y-6">
          {/* Quick Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard label="Active Exams" value="12" icon={<Clock className="text-orange-500" />} color="bg-orange-50" />
            <SummaryCard label="Results Declared" value="45" icon={<CheckCircle2 className="text-green-500" />} color="bg-green-50" />
            <SummaryCard label="Total Templates" value="08" icon={<BookOpen className="text-blue-500" />} color="bg-blue-50" />
          </div>

          {/* Table Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-700">Recent Exam Structures</h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Search exams..." className="text-sm border rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-bold">Exam Name & Session</th>
                  <th className="p-4 font-bold">Target Class</th>
                  <th className="p-4 font-bold">Subjects</th>
                  <th className="p-4 font-bold">Status</th>
                  <th className="p-4 font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {existingExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{exam.name}</p>
                      <p className="text-xs text-slate-400 font-medium">{exam.session}</p>
                    </td>
                    <td className="p-4 text-sm font-semibold text-slate-600">{exam.class}</td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-xs font-bold">{exam.subjects} Subjects</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                        exam.status === 'Published' ? 'bg-green-100 text-green-700' : 
                        exam.status === 'Draft' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {exam.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {/* --- VIEW BUTTON WORKING NOW --- */}
                        <button 
                          onClick={() => setViewingExam(exam)}
                          className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                          <View size={16} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit3 size={16} /></button>
                        <button className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Wizard Form for Creating Exam (SAB KUCH WAISA HI HAI) */
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Stepper Header */}
          <div className="flex bg-slate-50 p-6 border-b border-slate-100">
            <StepIndicator stepNumber={1} active={step >= 1} label="General Info" />
            <div className="flex-1 flex items-center justify-center"><ChevronRight className="text-slate-300" /></div>
            <StepIndicator stepNumber={2} active={step >= 2} label="Subject Mapping" />
            <div className="flex-1 flex items-center justify-center"><ChevronRight className="text-slate-300" /></div>
            <StepIndicator stepNumber={3} active={step >= 3} label="Marking & Finalize" />
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="grid grid-cols-2 gap-6">
                  <InputGroup label="Exam Title" placeholder="e.g. Sessional Test 1" />
                  <InputGroup label="Academic Session" placeholder="2025-26" />
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-slate-700">Target Class</label>
                    <select className="border rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                      <option>Select Class</option>
                      <option>9-A</option>
                      <option>10-A</option>
                    </select>
                  </div>
                  <InputGroup label="Result Declaration Date" type="date" />
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 items-start">
                  <AlertCircle className="text-blue-600 mt-0.5" size={20} />
                  <p className="text-sm text-blue-700 leading-relaxed">
                    Setting the <b>Target Class</b> will automatically fetch all registered subjects for mapping in the next step.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                <h4 className="font-bold text-slate-800 mb-2">Map Marks & Dates for Subjects</h4>
                {["Data Structures", "Operating Systems", "Discrete Mathematics"].map((sub, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 border rounded-2xl hover:border-indigo-200 transition-all bg-slate-50/30">
                    <div className="w-1/3 font-bold text-slate-700">{sub}</div>
                    <input type="number" placeholder="Max Marks" className="w-24 border rounded-lg p-2 text-sm" />
                    <input type="number" placeholder="Pass Marks" className="w-24 border rounded-lg p-2 text-sm" />
                    <input type="date" className="border rounded-lg p-2 text-sm flex-1" />
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-4 py-10 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-2xl font-black text-slate-800">Ready to Publish?</h2>
                <p className="text-slate-500 max-w-sm mx-auto">Review all the exam timings and subject mapping. Once published, students and teachers will see this in their portals.</p>
                <div className="pt-6 flex justify-center gap-4">
                  <button className="bg-slate-100 text-slate-700 px-8 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all">Save as Draft</button>
                  <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">Publish Exam Structure</button>
                </div>
              </div>
            )}

            {/* Footer Navigation */}
            {step < 3 && (
              <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between">
                <button 
                  disabled={step === 1}
                  onClick={() => setStep(step - 1)}
                  className={`px-6 py-2.5 rounded-xl font-bold transition-all ${step === 1 ? 'text-slate-300' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  Previous Step
                </button>
                <button 
                  onClick={() => setStep(step + 1)}
                  className="flex items-center gap-2 bg-slate-800 text-white px-8 py-2.5 rounded-xl font-bold hover:bg-slate-900 transition-all"
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- POPUP MODAL FOR VIEWING DETAILS --- */}
      {viewingExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Exam Details View</h3>
              <button onClick={() => setViewingExam(null)} className="p-2 hover:bg-slate-200 rounded-full transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Exam Name</p>
                  <p className="font-bold text-slate-800">{viewingExam.name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Session</p>
                  <p className="font-bold text-slate-800">{viewingExam.session}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Class</p>
                  <p className="font-bold text-slate-800">{viewingExam.class}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                  <p className="font-bold text-indigo-600">{viewingExam.status}</p>
                </div>
              </div>
              <div className="pt-4 border-t">
                <p className="text-sm text-slate-500">This structure contains <b>{viewingExam.subjects} subjects</b> scheduled for <b>{viewingExam.date}</b>.</p>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t text-right">
              <button onClick={() => setViewingExam(null)} className="bg-slate-800 text-white px-6 py-2 rounded-xl font-bold text-sm">Close Window</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-components (KEEPING AS IS)
const SummaryCard = ({ label, value, icon, color }) => (
  <div className={`p-5 rounded-2xl border border-slate-200 flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-shadow`}>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <h3 className="text-2xl font-black text-slate-800 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
  </div>
);

const StepIndicator = ({ stepNumber, active, label }) => (
  <div className={`flex items-center gap-3 ${active ? 'opacity-100' : 'opacity-40'}`}>
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-200 text-slate-500'}`}>
      {stepNumber}
    </div>
    <span className="font-bold text-slate-700 text-sm">{label}</span>
  </div>
);

const InputGroup = ({ label, type = "text", placeholder }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-bold text-slate-700">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder} 
      className="border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
    />
  </div>
);

export default ExamStructurePage;
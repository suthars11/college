import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, BookOpen, GraduationCap, 
  FileText, Plus, Trash2, Save, 
  ChevronRight, LayoutGrid, CheckCircle2, AlertCircle, X 
} from 'lucide-react';

const ExamConfigProfessional = () => {
  const [activeTab, setActiveTab] = useState('basic');

  // --- 1. STATE MANAGEMENT ---
  const [basicDetails, setBasicDetails] = useState({
    title: '',
    cycle: 'Quarterly (Unit Test)',
    year: '',
    classes: '',
    branches: ''
  });

  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', theory: 80, practical: 20 },
    { id: 2, name: 'Physics', theory: 70, practical: 30 }
  ]);

  const [grading, setGrading] = useState({
    minPass: 33,
    method: 'Absolute Grading',
    matrix: [
      { id: 1, label: 'A+', min: 91, max: 100, color: 'text-green-600' },
      { id: 2, label: 'A', min: 81, max: 90, color: 'text-blue-600' }
    ]
  });

  // --- 2. HANDLER FUNCTIONS ---

  // Subject Handlers
  const addSubject = () => {
    const newSub = { id: Date.now(), name: 'New Subject', theory: 0, practical: 0 };
    setSubjects([...subjects, newSub]);
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: parseInt(value) || 0 } : s));
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  // Grading Handlers
  const addGradeRow = () => {
    const newGrade = { id: Date.now(), label: 'New', min: 0, max: 0, color: 'text-slate-600' };
    setGrading({ ...grading, matrix: [...grading.matrix, newGrade] });
  };

  const updateGrade = (id, field, value) => {
    const updatedMatrix = grading.matrix.map(g => 
      g.id === id ? { ...g, [field]: field === 'label' ? value : parseInt(value) || 0 } : g
    );
    setGrading({ ...grading, matrix: updatedMatrix });
  };

  const deleteGrade = (id) => {
    setGrading({ ...grading, matrix: grading.matrix.filter(g => g.id !== id) });
  };

  // Final Deploy Logic
  const handleDeploy = () => {
    const finalConfig = { basicDetails, subjects, grading };
    console.log("Deploying Configuration Data:", finalConfig);
    alert("Configuration Deployed Successfully! Check Console.");
  };

  const tabs = [
    { id: 'basic', label: 'General Info', icon: <Settings size={18} /> },
    { id: 'subjects', label: 'Subject Mapping', icon: <BookOpen size={18} /> },
    { id: 'grading', label: 'Grading Logic', icon: <GraduationCap size={18} /> },
    { id: 'rules', label: 'Result Rules', icon: <FileText size={18} /> },
  ];

  return (
    <div className="min-h-screen">
      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Exam Setup</h1>
          <p className="text-slate-500 font-medium mt-1">Define examination parameters and evaluation criteria.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all">Discard</button>
          <button 
            onClick={handleDeploy}
            className="flex-1 md:flex-none px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Save size={18} /> Deploy Config
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Navigation */}
        <aside className="lg:col-span-3 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                activeTab === tab.id 
                ? 'bg-white shadow-md border-l-4 border-blue-600 text-blue-600 translate-x-2' 
                : 'text-slate-400 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3 font-bold">
                {tab.icon}
                <span>{tab.label}</span>
              </div>
              <ChevronRight size={16} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
            </button>
          ))}
        </aside>

        {/* Right Content */}
        <main className="lg:col-span-9">
          <AnimatePresence mode="wait">
            {/* Section 1: Basic Details */}
            {activeTab === 'basic' && (
              <motion.div key="basic" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Settings /></div>
                   <div><h3 className="text-xl font-black text-slate-800">Basic Exam Details</h3></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Examination Title</label>
                    <input 
                      type="text" 
                      value={basicDetails.title}
                      onChange={(e) => setBasicDetails({...basicDetails, title: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700" 
                      placeholder="e.g. Annual Assessment 2026" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Evaluation Cycle</label>
                    <select 
                      value={basicDetails.cycle}
                      onChange={(e) => setBasicDetails({...basicDetails, cycle: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700"
                    >
                      <option>Quarterly (Unit Test)</option>
                      <option>Mid-Year (Half Yearly)</option>
                      <option>Terminal (Annual)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Examination Year</label>
                    <input 
                      type="text" 
                      value={basicDetails.year}
                      onChange={(e) => setBasicDetails({...basicDetails, year: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700" 
                      placeholder="2026-2027" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Aplicable Classes</label>
                    <input 
                      type="text" 
                      value={basicDetails.classes}
                      onChange={(e) => setBasicDetails({...basicDetails, classes: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700" 
                      placeholder="9-A and 10-A" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Aplicable Branches</label>
                    <input 
                      type="text" 
                      value={basicDetails.branches}
                      onChange={(e) => setBasicDetails({...basicDetails, branches: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700" 
                      placeholder="Mathematics, Science & Commerce" 
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Section 2: Subject Mapping */}
            {activeTab === 'subjects' && (
              <motion.div key="subjects" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                   <h3 className="text-xl font-black text-slate-800">Subject Configuration</h3>
                   <button onClick={addSubject} className="flex items-center gap-2 bg-blue-50 text-blue-600 font-black text-xs uppercase px-4 py-2 rounded-xl">
                     <Plus size={16} /> Add Subject
                   </button>
                </div>
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Subject Name</th>
                        <th className="px-8 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Theory</th>
                        <th className="px-8 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Practical</th>
                        <th className="px-8 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {subjects.map((sub) => (
                        <tr key={sub.id} className="hover:bg-slate-50/30">
                          <td className="px-8 py-5">
                            <input 
                              type="text" 
                              value={sub.name}
                              onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                              className="bg-transparent font-bold text-slate-700 outline-none border-b border-transparent focus:border-blue-300"
                            />
                          </td>
                          <td className="px-8 py-5">
                            <input 
                              type="number" 
                              value={sub.theory}
                              onChange={(e) => updateSubject(sub.id, 'theory', e.target.value)}
                              className="w-16 mx-auto block p-2 bg-slate-50 rounded-xl text-center font-bold" 
                            />
                          </td>
                          <td className="px-8 py-5">
                            <input 
                              type="number" 
                              value={sub.practical}
                              onChange={(e) => updateSubject(sub.id, 'practical', e.target.value)}
                              className="w-16 mx-auto block p-2 bg-slate-50 rounded-xl text-center font-bold" 
                            />
                          </td>
                          <td className="px-8 py-5 text-center font-black text-blue-600">{sub.theory + sub.practical}</td>
                          <td className="px-8 py-5 text-right">
                            <button onClick={() => deleteSubject(sub.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18}/></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Section 3: Grading Logic */}
            {activeTab === 'grading' && (
              <motion.div key="grading" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-black text-slate-800">Grading Matrix</h3>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-slate-400">Min Pass %</span>
                    <input 
                      type="number" 
                      value={grading.minPass} 
                      onChange={(e) => setGrading({...grading, minPass: e.target.value})}
                      className="w-16 p-2 bg-slate-50 rounded-xl text-center font-black text-blue-600"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {grading.matrix.map((g) => (
                    <div key={g.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group">
                      <input 
                        type="text" 
                        value={g.label} 
                        onChange={(e) => updateGrade(g.id, 'label', e.target.value)}
                        className="w-14 h-12 rounded-xl bg-white text-center font-black text-blue-600 shadow-sm outline-none"
                      />
                      <div className="flex-1 grid grid-cols-2 gap-4">
                        <input type="number" value={g.min} onChange={(e) => updateGrade(g.id, 'min', e.target.value)} className="p-2 rounded-xl bg-white text-sm font-bold text-center" placeholder="Min" />
                        <input type="number" value={g.max} onChange={(e) => updateGrade(g.id, 'max', e.target.value)} className="p-2 rounded-xl bg-white text-sm font-bold text-center" placeholder="Max" />
                      </div>
                      <button onClick={() => deleteGrade(g.id)} className="p-2 text-red-300 hover:text-red-500"><Trash2 size={18}/></button>
                    </div>
                  ))}
                  <button onClick={addGradeRow} className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-bold hover:border-blue-200 transition-all">
                    + Add New Grade Level
                  </button>
                </div>
              </motion.div>
            )}

            {/* Section 4: Result Rules */}
            {activeTab === 'rules' && (
              <motion.div key="rules" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <h3 className="text-xl font-black text-slate-800 mb-6">Governance Rules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Automated Grace Marks", "Attendance Mandatory", 
                    "Digital Signature", "Parent Portal Sync"
                  ].map((rule, i) => (
                    <div key={i} className="p-5 bg-slate-50 rounded-[2rem] flex items-center justify-between">
                      <span className="text-sm font-black text-slate-700">{rule}</span>
                      <input type="checkbox" className="w-10 h-5 accent-blue-600 cursor-pointer" defaultChecked />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default ExamConfigProfessional;







// import React, { useState } from 'react';
// import { 
//   Settings, Layers, BarChart3, BookOpen, CreditCard, 
//   Save, ChevronRight, ChevronLeft, Plus, Trash2, 
//   CheckCircle2, Info, Edit3
// } from 'lucide-react';

// const ExamConfigPage = () => {
//   const [activeStep, setActiveStep] = useState(1);

//   const steps = [
//     { id: 1, title: 'General Info', icon: <Settings size={18} /> },
//     { id: 2, title: 'Marks & Rules', icon: <BarChart3 size={18} /> },
//     { id: 3, title: 'Grades', icon: <Layers size={18} /> },
//     { id: 4, title: 'Subjects', icon: <BookOpen size={18} /> },
//     { id: 5, title: 'Admit Card', icon: <CreditCard size={18} /> },
//   ];

//   return (
//     <div className="min-h-screen font-sans text-slate-800">
      
//       {/* --- HEADER --- */}
//       <div className="mb-6">
//         <h3 className="text-3xl md:text-2xl font-bold text-slate-800">School Exam Configuration</h3>
//         <p className="text-slate-500 text-xs md:text-sm mt-1">Set up rules for Class 1 to 12 examinations.</p>
//       </div>

//       {/* --- RESPONSIVE STEPPER --- */}
//       <div className="flex items-center justify-between mb-6 bg-white p-3 rounded-xl border border-slate-200 shadow-sm overflow-x-hidden">
//         {steps.map((step, index) => (
//           <React.Fragment key={step.id}>
//             <div 
//               className={`flex items-center gap-2 md:gap-3 cursor-pointer transition-all ${activeStep === step.id ? 'text-indigo-600' : 'text-slate-400'}`}
//               onClick={() => setActiveStep(step.id)}
//             >
//               <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center border-2 transition-all ${activeStep === step.id ? 'bg-indigo-50 border-indigo-600' : 'bg-slate-50 border-transparent'}`}>
//                 {step.icon}
//               </div>
//               {/* Desktop par text dikhega, mobile par hidden */}
//               <div className="hidden lg:block">
//                 <p className="text-[9px] font-bold uppercase tracking-wider leading-none mb-1">Step 0{step.id}</p>
//                 <p className="text-xs font-bold leading-none">{step.title}</p>
//               </div>
//             </div>
//             {index < steps.length - 1 && <div className="h-[2px] flex-1 max-w-[40px] bg-slate-100 mx-2" />}
//           </React.Fragment>
//         ))}
//       </div>

//       {/* --- MAIN CONTENT AREA --- */}
//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[450px] flex flex-col overflow-hidden">
        
//         <div className="p-4 md:p-8 flex-1">
//           {activeStep === 1 && <GeneralSettings />}
//           {activeStep === 2 && <MarksWeightage />}
//           {activeStep === 3 && <GradingSystem />}
//           {activeStep === 4 && <SubjectMapping />}
//           {activeStep === 5 && <AdmitCardConfig />}
//         </div>

//         {/* --- FOOTER ACTIONS --- */}
//         <div className="p-4 md:p-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between bg-slate-50/50 gap-4">
//           <button 
//             disabled={activeStep === 1}
//             onClick={() => setActiveStep(prev => prev - 1)}
//             className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition-all text-sm"
//           >
//             <ChevronLeft size={18} /> Previous
//           </button>
          
//           <div className="flex flex-col sm:flex-row gap-3">
//             <button className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold text-indigo-600 border border-indigo-100 hover:bg-indigo-50 transition-all text-sm">
//               <Save size={18} /> Save Draft
//             </button>
//             <button 
//               onClick={() => activeStep < 5 ? setActiveStep(prev => prev + 1) : null}
//               className="flex items-center justify-center gap-2 px-8 py-2.5 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all text-sm"
//             >
//               {activeStep === 5 ? 'Publish Exam' : 'Next Step'} <ChevronRight size={18} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const GeneralSettings = () => (
//   <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-2">
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
//       <div className="space-y-2">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Exam Name</label>
//         <input type="text" placeholder="Half Yearly / Final Exam" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
//       </div>
//       <div className="space-y-2">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Academic Session</label>
//         <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
//           <option>2025-26</option>
//           <option>2026-27</option>
//         </select>
//       </div>
//       <div className="space-y-2">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Class Range</label>
//         <div className="grid grid-cols-4 gap-2">
//           {['1-5', '6-8', '9-10', '11-12'].map(range => (
//             <button key={range} className="py-2 rounded-lg border border-slate-200 font-bold text-[10px] hover:border-indigo-600 transition-all">{range}</button>
//           ))}
//         </div>
//       </div>
//       <div className="space-y-2">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Exam Mode</label>
//         <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
//           <option>Offline (Pen & Paper)</option>
//           <option>Online (MCQ)</option>
//         </select>
//       </div>
//     </div>
//   </div>
// );

// const MarksWeightage = () => (
//   <div className="space-y-6 animate-in fade-in">
//     <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl flex gap-3 items-start">
//       <Info className="text-amber-600 shrink-0" size={18} />
//       <p className="text-[11px] text-amber-800 leading-relaxed font-medium">Standard school rule: Final exams usually carry 70% weightage while internal assessments carry 30%.</p>
//     </div>
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//       <MarkInputCard label="Max Marks per Subject" value="100" />
//       <MarkInputCard label="Passing Percentage" value="33" />
//       <MarkInputCard label="Final Result Weight (%)" value="100" />
//     </div>
//   </div>
// );

// const GradingSystem = () => (
//   <div className="animate-in fade-in overflow-x-auto">
//     <table className="w-full text-left border-collapse min-w-[500px]">
//       <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400">
//         <tr>
//           <th className="p-3 border-b">Marks %</th>
//           <th className="p-3 border-b">Grade</th>
//           <th className="p-3 border-b text-center">Remark</th>
//           <th className="p-3 border-b"></th>
//         </tr>
//       </thead>
//       <tbody className="text-sm">
//         {[
//           { range: "91-100", grade: "A1", remark: "Outstanding" },
//           { range: "81-90", grade: "A2", remark: "Excellent" },
//           { range: "71-80", grade: "B1", remark: "Very Good" },
//         ].map((row, i) => (
//           <tr key={i} className="border-b border-slate-50">
//             <td className="p-3 font-bold">{row.range}</td>
//             <td className="p-3"><span className="px-2 py-1 bg-green-50 text-green-700 rounded font-bold">{row.grade}</span></td>
//             <td className="p-3 text-slate-500 text-center">{row.remark}</td>
//             <td className="p-3 text-right"><Trash2 size={14} className="text-slate-300 hover:text-red-500 cursor-pointer inline" /></td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//     <button className="mt-4 text-[10px] font-bold text-indigo-600 uppercase tracking-widest">+ Add New Range</button>
//   </div>
// );

// const SubjectMapping = () => (
//   <div className="space-y-4 animate-in fade-in">
//     <div className="bg-slate-50 p-3 rounded-xl flex justify-between items-center">
//       <span className="text-xs font-bold">Subjects for Class 10th</span>
//       <span className="text-[10px] bg-white px-2 py-1 rounded border border-slate-200 font-bold text-slate-400">6 Subjects Selected</span>
//     </div>
//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//       {['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit'].map(sub => (
//         <div key={sub} className="p-3 border border-slate-100 rounded-xl flex items-center justify-between hover:bg-slate-50 transition-all">
//           <div className="flex items-center gap-2">
//             <CheckCircle2 size={16} className="text-indigo-600" />
//             <span className="text-sm font-medium">{sub}</span>
//           </div>
//           <span className="text-[9px] font-bold text-slate-400 uppercase">Compulsory</span>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const AdmitCardConfig = () => (
//   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
//     <div className="space-y-4">
//       <div className="space-y-1">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Roll No. Format</label>
//         <input type="text" placeholder="SCH/2026/001" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
//       </div>
//       <div className="space-y-1">
//         <label className="text-[11px] font-bold text-slate-500 uppercase">Exam Instructions</label>
//         <textarea rows="3" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" placeholder="No mobile phones allowed..."></textarea>
//       </div>
//     </div>
//     <div className="hidden lg:flex border-2 border-dashed border-slate-200 rounded-2xl flex-col items-center justify-center p-6 bg-slate-50/50">
//       <CreditCard size={40} className="text-slate-300 mb-2" />
//       <p className="text-xs font-bold text-slate-500">Live Preview</p>
//       <p className="text-[10px] text-slate-400">Admit Card Template A</p>
//     </div>
//   </div>
// );

// const MarkInputCard = ({ label, value }) => (
//   <div className="p-4 border border-slate-200 rounded-xl bg-white">
//     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</p>
//     <div className="flex items-end justify-between">
//       <input type="number" defaultValue={value} className="w-20 text-xl font-bold text-slate-800 outline-none border-b border-transparent focus:border-indigo-600 bg-transparent" />
//       <Edit3 size={14} className="text-slate-300" />
//     </div>
//   </div>
// );

// export default ExamConfigPage;
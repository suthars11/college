import React, { useState } from 'react';
import { 
  BookOpen, Download, Calendar, FileText, Search, Eye, GraduationCap, X
} from 'lucide-react';
import { MdPending } from 'react-icons/md';
import Card from '../../components/Parent/Card';
import { jsPDF } from "jspdf";

const HomeworkSyllabus = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedHw, setSelectedHw] = useState(null); // Modal state

  const cards = [
    { title: "total Homework", value: 20, color: "from-blue-600 to-blue-500", icon: <GraduationCap className="w-12 h-12 opacity-20" /> },
    { title: "Completed Homework", value: 10, color: "from-blue-600 to-sky-500", icon: <BookOpen className="w-12 h-12 opacity-20" /> },
    { title: "Pending Homework", value: 8, color: "from-blue-500 to-cyan-500", icon: <MdPending className="w-12 h-12 opacity-20" /> },
    { title: "Not Submited Homework", value: 2, color: "from-blue-600 to-indigo-500", icon: <Calendar className="w-12 h-12 opacity-20" /> }
  ];

  const homeworks = [
    { id: 1, subject: 'Mathematics', title: 'Algebra Equations', dueDate: '2024-03-28', status: 'pending', marks: 'N/A', improvement: 'Start with basic variables.', result: 'Awaiting Submission' },
    { id: 2, subject: 'Science', title: 'Human Anatomy Diagram', dueDate: '2024-03-25', status: 'completed', marks: '18/20', improvement: 'Labeling could be clearer.', result: 'Excellent' },
    { id: 3, subject: 'English', title: 'Poetry Analysis', dueDate: '2024-03-30', status: 'pending', marks: 'N/A', improvement: 'Focus on metaphors.', result: 'In Progress' },
  ];

  const syllabus = [
    { id: 1, subject: 'Mathematics', term: 'Term 2', lastUpdated: '2024-02-10', pdfUrl: '/path-to-math-pdf.pdf' },
    { id: 2, subject: 'Science', term: 'Term 2', lastUpdated: '2024-02-15', pdfUrl: '/path-to-science-pdf.pdf' },
  ];

  // --- Functions ---
  
  const handleDownloadSyllabus = (item) => {
    // Agar server pe file hai to directly window.open use karein
    alert(`Downloading ${item.subject} Syllabus...`);
    // window.open(item.pdfUrl, "_blank"); 
  };

  const generateHwPDF = (hw) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Homework Report", 20, 20);
    doc.setFontSize(12);
    doc.text(`Subject: ${hw.subject}`, 20, 40);
    doc.text(`Assignment: ${hw.title}`, 20, 50);
    doc.text(`Status: ${hw.status}`, 20, 60);
    doc.text(`Result: ${hw.result}`, 20, 70);
    doc.text(`Marks: ${hw.marks}`, 20, 80);
    doc.text(`Teacher's Note: ${hw.improvement}`, 20, 90);
    doc.save(`${hw.subject}_Report.pdf`);
  };

  const filteredHw = homeworks.filter(hw => 
    hw.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
    hw.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Academic Tracking</h1>
          <p className="text-gray-500">Track homework and performance</p>
        </div>
        <div className="bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100 text-blue-600 font-bold text-sm">Session 2024-25</div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div key={card.title} className={`relative overflow-hidden bg-gradient-to-br ${card.color} p-4 rounded-[1rem] shadow-xl text-white group cursor-pointer`}>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform">{card.icon}</div>
            <div className="relative z-10">
              <p className="text-sm font-bold opacity-80 uppercase tracking-wider">{card.title}</p>
              <h2 className="text-2xl font-black mt-2">{card.value}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Homework Table */}
      <Card>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Recent Homework</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-black text-gray-400 uppercase border-b border-gray-50">
                  <th className="pb-4 px-2">Subject</th>
                  <th className="pb-4 px-2">Assignment</th>
                  <th className="pb-4 px-2">Status</th>
                  <th className="pb-4 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredHw.map((hw) => (
                  <tr key={hw.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-2 font-bold text-blue-600">{hw.subject}</td>
                    <td className="py-4 px-2 text-gray-800">{hw.title}</td>
                    <td className="py-4 px-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        hw.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>{hw.status}</span>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setSelectedHw(hw)} className="p-2 hover:bg-blue-600 hover:text-white rounded-lg text-gray-400 transition-all shadow-sm border border-gray-50"><Eye size={16}/></button>
                        <button onClick={() => generateHwPDF(hw)} className="p-2 hover:bg-blue-600 hover:text-white rounded-lg text-gray-400 transition-all shadow-sm border border-gray-50"><Download size={16}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Syllabus Section */}
      <Card>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2"><FileText className="text-blue-600" /> Updated Syllabus</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {syllabus.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white p-3 rounded-xl"><BookOpen size={20} /></div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.subject} Syllabus</h4>
                    <p className="text-xs text-gray-500 uppercase font-black">{item.term} • {item.lastUpdated}</p>
                  </div>
                </div>
                <button onClick={() => handleDownloadSyllabus(item)} className="bg-white p-2 rounded-xl text-blue-600 shadow-sm border border-gray-100 hover:bg-blue-600 hover:text-white transition-all">
                  <Download size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* --- Performance Modal --- */}
      {selectedHw && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold">Homework Details</h3>
              <button onClick={() => setSelectedHw(null)}><X size={24}/></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500 font-medium">Status</span>
                <span className={`font-bold uppercase ${selectedHw.status === 'completed' ? 'text-green-600' : 'text-orange-600'}`}>{selectedHw.status}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500 font-medium">Marks Obtained</span>
                <span className="font-bold text-gray-800">{selectedHw.marks}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500 font-medium">Result</span>
                <span className="font-bold text-blue-600">{selectedHw.result}</span>
              </div>
              <div>
                <span className="text-gray-500 font-medium block mb-1">Improvement Tips</span>
                <p className="text-sm bg-blue-50 p-3 rounded-xl text-blue-800 italic">"{selectedHw.improvement}"</p>
              </div>
            
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeworkSyllabus;
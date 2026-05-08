import React, { useState } from 'react';
import {
  GraduationCap, Plus, Search, Filter, Edit, Trash2,
  Eye, Download, TrendingUp, Award, Users, Calendar,
  TrendingDown, FileCheck, CheckCircle2, X // Added X import
} from 'lucide-react';
import Card from '../../components/Parent/Card';
import { BarChartComponent, LineChartComponent } from '../../components/Parent/Charts';
import { jsPDF } from "jspdf";
import "jspdf-autotable";

const Exams = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  // FIXED: State reference was inconsistent (SelectedExamDetails vs selectedExamDetails)
  const [selectedExamDetails, setSelectedExamDetails] = useState(null);

  const generateReportCard = (exam) => {
    const doc = new jsPDF();
    
    // Header - College Style
    doc.setFillColor(30, 64, 175); 
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("BUDDHA INSTITUTE OF TECHNOLOGY", 105, 20, { align: "center" });
    doc.setFontSize(12);
    doc.text("Academic Session 2024-25 | Official Progress Report", 105, 30, { align: "center" });

    // Student Info Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text("STUDENT PERFORMANCE REPORT", 20, 55);
    doc.setLineWidth(0.5);
    doc.line(20, 57, 100, 57);

    doc.setFontSize(10);
    doc.text(`Examination: ${exam.name}`, 20, 65);
    doc.text(`Subject: ${exam.subject}`, 20, 72);
    doc.text(`Class: ${exam.class}`, 140, 65);
    doc.text(`Date: ${exam.date}`, 140, 72);

    // Performance Table
    doc.autoTable({
      startY: 85,
      head: [['Assessment Parameter', 'Details', 'Score / Status']],
      body: [
        ['Theory Marks', `${exam.score || 'N/A'}`, `${exam.grade || 'N/A'}`],
        ['Total Marks Cap', `${exam.total || '100'}`, '-'],
        ['Attendance Percentage', `${exam.attendance || '90%'}`, 'Satisfactory'],
        ['Class Rank (Estimate)', '5th', 'Top 10%'],
        ['Overall Remarks', 'Excellent performance with consistent effort.', 'PASS'],
      ],
      headStyles: { fillColor: [30, 64, 175] },
      theme: 'grid'
    });

    // Footer / Signatures
    const finalY = doc.lastAutoTable.finalY + 30;
    doc.text("__________________________", 30, finalY);
    doc.text("Class Teacher Signature", 32, finalY + 7);
    
    doc.text("__________________________", 130, finalY);
    doc.text("Principal/Controller of Exam", 132, finalY + 7);

    doc.save(`${exam.subject}_Report_Card.pdf`);
  };

  const exams = [
    {
      id: 1,
      name: 'Mid Examination',
      subject: 'Mathematics',
      class: 'Grade 10-A',
      date: '2024-02-15',
      venue: 'TF-01',
      status: 'ongoing',
      duration: '3 Hours', // Added to avoid undefined in modal
      totalMarks: '100'
    },
    {
      id: 2,
      name: 'Final Examination',
      subject: 'Physics',
      class: 'Grade 11-B',
      date: '2024-03-10',
      venue: 'FF-01',
      status: 'upcoming',
      duration: '3 Hours',
      totalMarks: '100'
    },
    {
      id: 5,
      name: 'First Quarterly Exam',
      subject: 'Science',
      class: 'Grade 10-A',
      date: '2023-12-05',
      venue: 'Hall-A',
      status: 'completed',
      score: '92/100',
      grade: 'A+'
    },
    {
      id: 6,
      name: 'Unit Test 1',
      subject: 'English',
      class: 'Grade 10-A',
      date: '2023-11-20',
      venue: 'Room-12',
      status: 'completed',
      score: '45/50',
      grade: 'A'
    }
  ];

  const performanceData = [
    { subject: 'Mathematics', You: 78, Other: 98 },
    { subject: 'Physics', You: 82, Other: 96 },
    { subject: 'Chemistry', You: 75, Other: 94 },
    { subject: 'Biology', You: 80, Other: 95 },
    { subject: 'English', You: 85, Other: 99 }
  ];

  const trendData = [
    { month: 'Jan', score: 75 },
    { month: 'Feb', score: 78 },
    { month: 'Mar', score: 82 },
    { month: 'Apr', score: 80 },
    { month: 'May', score: 85 },
    { month: 'Jun', score: 83 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exams & Result</h1>
          <p className="mt-1 text-gray-500">Manage examinations and student grades</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white">Total Exams</p>
                <p className="text-2xl font-bold text-white">24</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4 bg-gradient-to-br from-blue-600 to-sky-500 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white">Completed</p>
                <p className="text-2xl font-bold text-white">16</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white">Appear</p>
                <p className="text-2xl font-bold text-white">14</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <TrendingDown className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4 bg-gradient-to-br from-blue-600 to-indigo-500 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white">Upcoming</p>
                <p className="text-2xl font-bold text-white">9</p>
              </div>
              <div className="rounded-lg bg-orange-100 p-3">
                <GraduationCap className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Subject Performance</h3>
            <BarChartComponent 
              data={performanceData}
              xKey="subject"
              bars={[
                { dataKey: 'You', color: '#3B82F6', name: 'You' },
                { dataKey: 'Other', color: '#10B981', name: 'Other' }
              ]}
              height={300}
            />
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Performance Trend</h3>
            <LineChartComponent 
              data={trendData}
              xKey="month"
              lines={[
                { dataKey: 'score', color: '#8B5CF6', name: 'Average Score' }
              ]}
              height={300}
            />
          </div>
        </Card>
      </div>

      {/* Section 1: Completed Exams */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6 border-b pb-4">
            <FileCheck className="text-blue-600 w-6 h-6" />
            <h3 className="text-lg font-bold text-gray-900">Completed Exams & Results</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exams.filter(e => e.status === 'completed').map((exam) => (
              <div key={exam.id} className="border border-green-100 bg-green-50/30 rounded-2xl p-5 flex flex-col justify-between hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{exam.name}</h4>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{exam.subject} • {exam.date}</p>
                  </div>
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-black">
                    {exam.grade}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Score Obtained</p>
                    <p className="text-2xl font-black text-gray-900">{exam.score}</p>
                  </div>
                  <button onClick={() => generateReportCard(exam)} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                    <Download size={16} /> Report Card
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Section 2: Scheduled Exams */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Scheduled Exams</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search exams..."
                className="rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {exams.filter(e => e.status !== 'completed').map((exam) => (
              <div key={exam.id} className="flex flex-col items-start justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-semibold text-gray-900">{exam.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${exam.status === 'ongoing' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>
                      {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-sm text-gray-600">
                    <div><span className="text-gray-400">Subject:</span> <span className="font-medium">{exam.subject}</span></div>
                    <div><span className="text-gray-400">Class:</span> <span className="font-medium">{exam.class}</span></div>
                    <div><span className="text-gray-400">Date:</span> <span className="font-medium">{exam.date}</span></div>
                    <div><span className="text-gray-400">Venue:</span> <span className="font-medium">{exam.venue}</span></div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedExamDetails(exam)}
                  className="mt-4 md:mt-0 p-2 bg-white rounded-xl shadow-sm border border-gray-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                >
                  <Eye size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Modal for Details */}
      {selectedExamDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-white relative">
              <button onClick={() => setSelectedExamDetails(null)} className="absolute right-6 top-6 hover:rotate-90 transition-transform">
                <X size={24}/>
              </button>
              <div className="flex items-center gap-4 mb-2">
                <Calendar className="w-10 h-10 opacity-50" />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Exam Details</h3>
              </div>
              <p className="opacity-80 font-medium">{selectedExamDetails.name}</p>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Subject</p><p className="font-bold text-gray-800 text-lg">{selectedExamDetails.subject}</p></div>
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Class</p><p className="font-bold text-gray-800 text-lg">{selectedExamDetails.class}</p></div>
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</p><p className="font-bold text-gray-800 text-lg">{selectedExamDetails.date}</p></div>
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Venue</p><p className="font-bold text-gray-800 text-lg">{selectedExamDetails.venue}</p></div>
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Duration</p><p className="font-bold text-blue-600 text-lg">{selectedExamDetails.duration || '3 Hours'}</p></div>
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Marks</p><p className="font-bold text-gray-800 text-lg">{selectedExamDetails.totalMarks || '100'}</p></div>
              </div>

              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-xs text-blue-700 font-bold">
                ⚠️ Instructions: Please reach the venue 15 minutes before the start time with your ID card.
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exams;

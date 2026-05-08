import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Download, Printer, Share2, Eye, ChevronDown, ChevronUp,
  Award, Trophy, Star, TrendingUp, TrendingDown, Calendar,
  User, BookOpen, FileText, PieChart, BarChart, Loader2,
  CheckCircle, AlertCircle, GraduationCap, Medal, Target
} from 'lucide-react';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { fetchStudentMarksheet } from '../../features/student/studentSlice';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const StudentMarksheet = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { marksheet, loading } = useSelector((state) => state.student);
  const [selectedTerm, setSelectedTerm] = useState('annual'); // mid, final, annual
  const [selectedYear, setSelectedYear] = useState('2024');
  const [showDetailedView, setShowDetailedView] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const marksheetRef = useRef(null);

  // Mock Data (used when backend not ready)
  const mockMarksheet = {
    student: {
      name: 'Alex Johnson',
      rollNo: '2024001',
      class: 'Class 10 - Section A',
      admissionNo: '2024-001',
      fatherName: 'Michael Johnson',
      motherName: 'Sarah Johnson',
      dateOfBirth: '2010-05-15',
      schoolName: 'EduFlow International School',
      academicYear: '2024-25'
    },
    terms: {
      mid: {
        name: 'Mid-Term Examination',
        month: 'September',
        year: '2024',
        overallPercentage: 82.5,
        cgpa: 8.2,
        rank: 12,
        totalStudents: 120,
        grade: 'A-',
        remarks: 'Good performance. Need to improve in Science.',
        subjects: [
          { name: 'Mathematics', marks: 85, maxMarks: 100, percentage: 85, grade: 'A', teacherRemarks: 'Excellent in algebra', rank: 8 },
          { name: 'Science', marks: 78, maxMarks: 100, percentage: 78, grade: 'B+', teacherRemarks: 'Physics needs improvement', rank: 15 },
          { name: 'English', marks: 88, maxMarks: 100, percentage: 88, grade: 'A', teacherRemarks: 'Good vocabulary', rank: 6 },
          { name: 'Social Studies', marks: 75, maxMarks: 100, percentage: 75, grade: 'B', teacherRemarks: 'History marks low', rank: 20 },
          { name: 'Computer Science', marks: 92, maxMarks: 100, percentage: 92, grade: 'A+', teacherRemarks: 'Outstanding coding skills', rank: 3 }
        ]
      },
      final: {
        name: 'Final Examination',
        month: 'March',
        year: '2024',
        overallPercentage: 88.5,
        cgpa: 8.8,
        rank: 8,
        totalStudents: 120,
        grade: 'A',
        remarks: 'Excellent improvement! Keep it up.',
        subjects: [
          { name: 'Mathematics', marks: 90, maxMarks: 100, percentage: 90, grade: 'A', teacherRemarks: 'Excellent work', rank: 6 },
          { name: 'Science', marks: 85, maxMarks: 100, percentage: 85, grade: 'A-', teacherRemarks: 'Great improvement', rank: 10 },
          { name: 'English', marks: 92, maxMarks: 100, percentage: 92, grade: 'A+', teacherRemarks: 'Outstanding', rank: 4 },
          { name: 'Social Studies', marks: 82, maxMarks: 100, percentage: 82, grade: 'A-', teacherRemarks: 'Much improved', rank: 12 },
          { name: 'Computer Science', marks: 96, maxMarks: 100, percentage: 96, grade: 'A+', teacherRemarks: 'Excellent project', rank: 2 }
        ]
      },
      annual: {
        name: 'Annual Summary',
        overallPercentage: 85.5,
        cgpa: 8.6,
        rank: 10,
        totalStudents: 120,
        grade: 'A',
        remarks: 'Consistent performer. Good academic year.',
        subjects: [
          { name: 'Mathematics', annualScore: 87.5, grade: 'A', trend: '+5%' },
          { name: 'Science', annualScore: 81.5, grade: 'A-', trend: '+3%' },
          { name: 'English', annualScore: 90, grade: 'A+', trend: '+2%' },
          { name: 'Social Studies', annualScore: 78.5, grade: 'B+', trend: '+3.5%' },
          { name: 'Computer Science', annualScore: 94, grade: 'A+', trend: '+2%' }
        ],
        monthlyPerformance: [78, 82, 85, 88, 86, 90, 89, 92, 94, 91, 88, 85]
      }
    },
    classAverage: 76,
    highestScore: 96,
    schoolTopper: 98.5
  };

  const data = marksheet || mockMarksheet;
  const currentTerm = data.terms?.[selectedTerm] || data.terms?.annual;

  useEffect(() => {
    dispatch(fetchStudentMarksheet());
  }, [dispatch]);

  // Chart Data
  const subjectBarData = {
    labels: currentTerm?.subjects?.map(s => s.name) || [],
    datasets: [
      {
        label: 'Marks (%)',
        data: currentTerm?.subjects?.map(s => s.percentage || s.annualScore) || [],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec489a'],
        borderRadius: 8,
      }
    ]
  };

  const performanceLineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Performance %',
        data: data.terms?.annual?.monthlyPerformance || [78, 82, 85, 88, 86, 90, 89, 92, 94, 91, 88, 85],
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { size: 11 } } },
      tooltip: { backgroundColor: 'white', titleColor: '#1f2937', bodyColor: '#4b5563', borderColor: '#e5e7eb', borderWidth: 1 }
    },
    scales: {
      y: { beginAtZero: true, max: 100, grid: { color: '#e5e7eb' }, title: { display: true, text: 'Percentage (%)' } }
    }
  };

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'text-green-600 bg-green-50',
      'A': 'text-blue-600 bg-blue-50',
      'A-': 'text-cyan-600 bg-cyan-50',
      'B+': 'text-yellow-600 bg-yellow-50',
      'B': 'text-orange-600 bg-orange-50',
      'C': 'text-red-600 bg-red-50'
    };
    return colors[grade] || 'text-gray-600 bg-gray-50';
  };

  const handleDownloadPDF = async () => {
    if (!marksheetRef.current) return;
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(marksheetRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`marksheet_${data.student?.rollNo}_${selectedTerm}.pdf`);
      toast.success('Marksheet downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download marksheet');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (loading.marksheet && !data) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading marksheet...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Student Marksheet</h1>
          <p className="text-sm text-gray-500 mt-1">Academic performance and grades</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedTerm('mid')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedTerm === 'mid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              Mid Term
            </button>
            <button
              onClick={() => setSelectedTerm('final')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedTerm === 'final' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              Final Term
            </button>
            <button
              onClick={() => setSelectedTerm('annual')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedTerm === 'annual' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
            >
              Annual
            </button>
          </div>
          <button
            onClick={() => setShowDetailedView(!showDetailedView)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" /> {isDownloading ? 'Preparing...' : 'Download PDF'}
          </button>
          <button
            onClick={handlePrint}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Marksheet Content - Printable Area */}
      <div ref={marksheetRef} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:border-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold">{data.student?.schoolName}</h2>
            <p className="text-indigo-200 mt-1">Academic Year: {data.student?.academicYear}</p>
          </div>
        </div>

        {/* Student Info */}
        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-500">Student Name</p>
              <p className="font-semibold text-gray-800">{data.student?.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Roll Number</p>
              <p className="font-semibold text-gray-800">{data.student?.rollNo}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Class & Section</p>
              <p className="font-semibold text-gray-800">{data.student?.class}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Admission No</p>
              <p className="font-semibold text-gray-800">{data.student?.admissionNo}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Father's Name</p>
              <p className="font-semibold text-gray-800">{data.student?.fatherName}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Mother's Name</p>
              <p className="font-semibold text-gray-800">{data.student?.motherName}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Date of Birth</p>
              <p className="font-semibold text-gray-800">{data.student?.dateOfBirth}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Examination</p>
              <p className="font-semibold text-gray-800">{currentTerm?.name}</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-gray-100">
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500">Overall Percentage</p>
            <p className="text-2xl font-bold text-green-600">{currentTerm?.overallPercentage}%</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500">CGPA</p>
            <p className="text-2xl font-bold text-blue-600">{currentTerm?.cgpa}/10</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500">Class Rank</p>
            <p className="text-2xl font-bold text-purple-600">{currentTerm?.rank}/{currentTerm?.totalStudents}</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500">Overall Grade</p>
            <p className="text-2xl font-bold text-amber-600">{currentTerm?.grade}</p>
          </div>
        </div>

        {/* Subject-wise Marks Table */}
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Subject-wise Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Subject</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Marks Obtained</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Max Marks</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Percentage</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Grade</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Teacher's Remarks</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentTerm?.subjects?.map((subject, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{subject.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{subject.marks || subject.annualScore}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{subject.maxMarks || 100}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">{subject.percentage || subject.annualScore}%</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500 max-w-xs">{subject.teacherRemarks || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{subject.rank || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts - Only in Detailed View */}
        {showDetailedView && (
          <>
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Performance Chart</h3>
              <div className="h-80">
                <Bar data={subjectBarData} options={chartOptions} />
              </div>
            </div>

            {selectedTerm === 'annual' && (
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Monthly Performance Trend</h3>
                <div className="h-72">
                  <Line data={performanceLineData} options={chartOptions} />
                </div>
              </div>
            )}
          </>
        )}

        {/* Remarks */}
        <div className="p-6 bg-gray-50">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-700">Teacher's Remarks</p>
              <p className="text-sm text-gray-600 mt-1">{currentTerm?.remarks}</p>
              <div className="flex gap-4 mt-3 text-xs text-gray-500">
                <span>Class Average: {data.classAverage}%</span>
                <span>Highest Score: {data.highestScore}%</span>
                <span>School Topper: {data.schoolTopper}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center text-xs text-gray-400 border-t border-gray-100">
          <p>This is a computer-generated marksheet. Valid without signature.</p>
          <p>Generated on: {format(new Date(), 'dd MMM yyyy, hh:mm a')}</p>
        </div>
      </div>

      {/* Comparison Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold text-gray-800">Improvement</h3>
          </div>
          <p className="text-2xl font-bold text-green-600">+6%</p>
          <p className="text-sm text-gray-500">from Mid to Final Term</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <Target className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold text-gray-800">Goal Achievement</h3>
          </div>
          <p className="text-2xl font-bold text-blue-600">92%</p>
          <p className="text-sm text-gray-500">of target reached</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <Medal className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold text-gray-800">Class Percentile</h3>
          </div>
          <p className="text-2xl font-bold text-purple-600">Top 8%</p>
          <p className="text-sm text-gray-500">among {currentTerm?.totalStudents} students</p>
        </div>
      </div>
    </div>
  );
};

export default StudentMarksheet;
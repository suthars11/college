import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import { Bar, Line, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { 
  Award, TrendingUp, TrendingDown, Star, Trophy, 
  Download, ChevronRight, Loader2, Eye, Calendar,
  BookOpen, BarChart, LineChart, PieChart, X,
  Info, Medal, Target, Zap, Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchStudentResults } from '../../features/student/studentSlice';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const StudentResults = () => {
//   const navigate = useNavigate();
  const dispatch = useDispatch();
  const { results, loading } = useSelector((state) => state.student);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    dispatch(fetchStudentResults());
  }, [dispatch]);

  // Handle download report
  const handleDownloadReport = () => {
    if (!results) {
      toast.error('No data to download');
      return;
    }
    setIsDownloading(true);
    // Simulate generating report (could be PDF or JSON)
    setTimeout(() => {
      const reportData = {
        student: results.student || { name: 'Student', class: 'Class' },
        overall: results.overall,
        subjects: results.subjects,
        monthlyPerformance: results.monthlyPerformance,
        termPerformance: results.termPerformance,
        downloadDate: new Date().toISOString()
      };
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const link = document.createElement('a');
      link.href = dataUri;
      link.download = `academic_report_${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      toast.success('Report downloaded successfully');
      setIsDownloading(false);
    }, 500);
  };

  // Handle view details for a subject
  const handleViewDetails = (subject) => {
    setSelectedSubject(subject);
    setShowModal(true);
  };

  if (loading.results && !results) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading results...</span>
      </div>
    );
  }

  // Mock data (fallback if backend not ready)
  const mockResults = {
    student: {
      name: 'Alex Johnson',
      class: 'Class 10 - Section A',
      rollNo: '2024001'
    },
    overall: {
      cgpa: 8.6,
      percentage: 85.5,
      rank: 15,
      totalStudents: 120,
      improvement: '+5.2%',
      grade: 'A',
      remarks: 'Good performance! Keep it up.'
    },
    subjects: [
      { name: 'Mathematics', score: 88, maxScore: 100, percentage: 88, grade: 'A', rank: 8, classAverage: 76, highest: 98 },
      { name: 'Science', score: 82, maxScore: 100, percentage: 82, grade: 'A-', rank: 12, classAverage: 78, highest: 96 },
      { name: 'English', score: 91, maxScore: 100, percentage: 91, grade: 'A+', rank: 5, classAverage: 79, highest: 94 },
      { name: 'Social Studies', score: 78, maxScore: 100, percentage: 78, grade: 'B+', rank: 18, classAverage: 74, highest: 92 },
      { name: 'Computer Science', score: 95, maxScore: 100, percentage: 95, grade: 'A+', rank: 3, classAverage: 81, highest: 98 }
    ],
    monthlyPerformance: [78, 82, 85, 88, 86, 90, 89, 92, 94, 91, 88, 85],
    termPerformance: {
      midTerm: 82,
      finalTerm: 88
    },
    classAverage: 76,
    highestScore: 98,
    subjectWiseComparison: [
      { subject: 'Mathematics', yourScore: 88, classAvg: 76 },
      { subject: 'Science', yourScore: 82, classAvg: 78 },
      { subject: 'English', yourScore: 91, classAvg: 79 },
      { subject: 'Social Studies', yourScore: 78, classAvg: 74 },
      { subject: 'Computer Science', yourScore: 95, classAvg: 81 }
    ]
  };

  const data = results || mockResults;

  // Bar chart for subject-wise scores
  const barChartData = {
    labels: data.subjects.map(s => s.name),
    datasets: [
      {
        label: 'Your Score (%)',
        data: data.subjects.map(s => s.percentage),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderRadius: 8,
      },
      {
        label: 'Class Average (%)',
        data: data.subjects.map(s => s.classAverage),
        backgroundColor: 'rgba(156, 163, 175, 0.5)',
        borderRadius: 8,
      }
    ]
  };

  // Line chart for monthly performance
  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Performance %',
        data: data.monthlyPerformance,
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      }
    ]
  };

  // Radar chart for subject comparison with class average
  const radarData = {
    labels: data.subjects.map(s => s.name),
    datasets: [
      {
        label: 'Your Score',
        data: data.subjects.map(s => s.percentage),
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: '#6366f1',
        borderWidth: 2,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#fff',
      },
      {
        label: 'Class Average',
        data: data.subjects.map(s => s.classAverage),
        backgroundColor: 'rgba(156, 163, 175, 0.2)',
        borderColor: '#9ca3af',
        borderWidth: 2,
        pointBackgroundColor: '#9ca3af',
        pointBorderColor: '#fff',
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

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { font: { size: 11 } } }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20, backdropColor: 'transparent' }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Academic Results</h1>
          <p className="text-sm text-gray-500 mt-1">Your performance overview</p>
        </div>
        <button
          onClick={handleDownloadReport}
          disabled={isDownloading}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" /> {isDownloading ? 'Preparing...' : 'Download Report'}
        </button>
      </div>

      {/* Student Info Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-wrap justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">Student</p>
          <p className="text-lg font-semibold text-gray-800">{data.student?.name}</p>
          <p className="text-sm text-gray-500">{data.student?.class} • Roll No: {data.student?.rollNo}</p>
        </div>
        <div className="bg-indigo-50 rounded-xl px-4 py-2">
          <p className="text-xs text-gray-500">Overall Grade</p>
          <p className="text-2xl font-bold text-indigo-600">{data.overall.grade}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">CGPA</span>
            <Star className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-gray-800">{data.overall.cgpa}</p>
          <p className="text-xs text-green-600 mt-1">{data.overall.improvement}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Overall %</span>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-800">{data.overall.percentage}%</p>
          <p className="text-xs text-gray-500">Grade: {data.overall.grade}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Class Rank</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-gray-800">{data.overall.rank}/{data.overall.totalStudents}</p>
          <p className="text-xs text-gray-500 mt-1">Top {Math.round((data.overall.rank / data.overall.totalStudents) * 100)}%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Term Performance</span>
            <BarChart className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="flex justify-between mt-1">
            <div>
              <p className="text-xs text-gray-500">Mid Term</p>
              <p className="text-lg font-bold text-gray-800">{data.termPerformance.midTerm}%</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Final Term</p>
              <p className="text-lg font-bold text-gray-800">{data.termPerformance.finalTerm}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Subject-wise Bar Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-indigo-600" />
            Subject-wise Comparison
          </h3>
          <div className="h-80">
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-purple-600" />
            Performance vs Class Average
          </h3>
          <div className="h-80">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <LineChart className="w-5 h-5 text-purple-600" />
            Performance Trend
          </h3>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>{data.overall.improvement} improvement</span>
          </div>
        </div>
        <div className="h-72">
          <Line data={lineChartData} options={chartOptions} />
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Detailed Subject Marks</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Marks</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.subjects.map((subject) => (
                <tr key={subject.name} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-sm font-medium text-gray-800">{subject.name}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.score}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.maxScore}</td>
                  <td className="px-5 py-3 text-sm font-semibold text-gray-800">{subject.percentage}%</td>
                  <td className="px-5 py-3 text-sm">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      subject.grade === 'A+' ? 'bg-green-100 text-green-700' :
                      subject.grade === 'A' ? 'bg-blue-100 text-blue-700' :
                      subject.grade === 'A-' ? 'bg-cyan-100 text-cyan-700' :
                      subject.grade === 'B+' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {subject.grade}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600">{subject.rank}</td>
                  <td className="px-5 py-3 text-sm">
                    <button onClick={() => handleViewDetails(subject)} className="text-indigo-600 hover:text-indigo-700">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Remarks & Highlights */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Remarks</h3>
        </div>
        <p className="text-gray-600">{data.overall.remarks}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="text-xs px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">Class Average: {data.classAverage}%</span>
          <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full">Highest: {data.highestScore}%</span>
          <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">Your Rank: {data.overall.rank}</span>
        </div>
      </div>

      {/* Subject Details Modal */}
      {showModal && selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">{selectedSubject.name} - Details</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Your Score</p>
                  <p className="text-2xl font-bold text-indigo-600">{selectedSubject.score}/{selectedSubject.maxScore}</p>
                  <p className="text-xs text-gray-500">({selectedSubject.percentage}%)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Class Average</p>
                  <p className="text-2xl font-bold text-gray-700">{selectedSubject.classAverage}%</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Highest Score</p>
                  <p className="text-2xl font-bold text-green-600">{selectedSubject.highest}%</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Your Rank</p>
                  <p className="text-2xl font-bold text-amber-600">{selectedSubject.rank}</p>
                </div>
              </div>
              <div className="bg-indigo-50 rounded-xl p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Performance: </span>
                  {selectedSubject.percentage >= 90 ? 'Excellent! Top of the class.' :
                   selectedSubject.percentage >= 75 ? 'Good! Keep improving.' :
                   'Needs improvement. Focus more.'}
                </p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResults;
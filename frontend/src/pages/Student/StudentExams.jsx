import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, MapPin, BookOpen, User, Download, 
  Eye, ChevronRight, ChevronLeft, Loader2, X, 
  AlertCircle, CheckCircle, Clock as ClockIcon,
  Filter, Search, Award, Trophy, Star, TrendingUp,
  FileText, Printer, Share2, ExternalLink
} from 'lucide-react';
import { format, addDays, subDays, isSameDay } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchStudentExams, fetchStudentAdmitCard } from '../../features/student/studentSlice';

const StudentExams = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { exams, admitCard, loading } = useSelector((state) => state.student);
  const [viewType, setViewType] = useState('upcoming'); // upcoming, completed, results
  const [selectedExam, setSelectedExam] = useState(null);
  const [showExamDetails, setShowExamDetails] = useState(false);
  const [showAdmitCard, setShowAdmitCard] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDownloading, setIsDownloading] = useState(false);

  // Mock Data (used when backend not ready)
  const mockExams = {
    upcoming: [
      { 
        id: 1, 
        subject: 'Mathematics', 
        date: '2024-04-10', 
        time: '9:00 AM - 12:00 PM',
        duration: '3 hours',
        room: 'Hall A',
        seatNumber: 'A-42',
        syllabus: 'Algebra, Geometry, Trigonometry',
        marks: 100,
        passingMarks: 35,
        instructions: ['Bring calculator', 'No phones allowed', 'Report 15 mins early'],
        admitCardAvailable: true
      },
      { 
        id: 2, 
        subject: 'Science', 
        date: '2024-04-12', 
        time: '9:00 AM - 12:00 PM',
        duration: '3 hours',
        room: 'Hall B',
        seatNumber: 'B-28',
        syllabus: 'Physics, Chemistry, Biology',
        marks: 100,
        passingMarks: 35,
        instructions: ['Bring pencil and ruler', 'No electronic devices'],
        admitCardAvailable: true
      },
      { 
        id: 3, 
        subject: 'English', 
        date: '2024-04-15', 
        time: '9:00 AM - 12:00 PM',
        duration: '3 hours',
        room: 'Hall A',
        seatNumber: 'A-42',
        syllabus: 'Grammar, Literature, Writing',
        marks: 100,
        passingMarks: 35,
        instructions: ['Bring black/blue pen', 'No correction fluid allowed'],
        admitCardAvailable: true
      },
      { 
        id: 4, 
        subject: 'Social Studies', 
        date: '2024-04-18', 
        time: '9:00 AM - 12:00 PM',
        duration: '3 hours',
        room: 'Hall C',
        seatNumber: 'C-15',
        syllabus: 'History, Geography, Civics',
        marks: 100,
        passingMarks: 35,
        instructions: ['Map work required', 'Bring colored pencils'],
        admitCardAvailable: true
      },
      { 
        id: 5, 
        subject: 'Computer Science', 
        date: '2024-04-22', 
        time: '9:00 AM - 12:00 PM',
        duration: '3 hours',
        room: 'Lab 1',
        seatNumber: 'L-08',
        syllabus: 'Python, HTML, CSS, JavaScript',
        marks: 100,
        passingMarks: 35,
        instructions: ['Practical exam', 'Bring laptop'],
        admitCardAvailable: true
      }
    ],
    completed: [
      { 
        id: 6, 
        subject: 'Mathematics - Mid Term', 
        date: '2024-02-15', 
        marksObtained: 85,
        maxMarks: 100,
        percentage: 85,
        grade: 'A',
        result: 'passed',
        resultDate: '2024-02-25'
      },
      { 
        id: 7, 
        subject: 'Science - Mid Term', 
        date: '2024-02-18', 
        marksObtained: 78,
        maxMarks: 100,
        percentage: 78,
        grade: 'B+',
        result: 'passed',
        resultDate: '2024-02-28'
      },
      { 
        id: 8, 
        subject: 'English - Mid Term', 
        date: '2024-02-20', 
        marksObtained: 88,
        maxMarks: 100,
        percentage: 88,
        grade: 'A',
        result: 'passed',
        resultDate: '2024-03-01'
      }
    ],
    results: [
      {
        id: 9,
        subject: 'Mathematics',
        examDate: '2024-04-10',
        marksObtained: 92,
        maxMarks: 100,
        percentage: 92,
        grade: 'A+',
        rank: 5,
        totalStudents: 120,
        teacherRemarks: 'Excellent performance!'
      },
      {
        id: 10,
        subject: 'Science',
        examDate: '2024-04-12',
        marksObtained: 85,
        maxMarks: 100,
        percentage: 85,
        grade: 'A',
        rank: 12,
        totalStudents: 120,
        teacherRemarks: 'Good improvement'
      }
    ]
  };

  const data = exams || mockExams;
  const currentExams = viewType === 'upcoming' ? data.upcoming : 
                       viewType === 'completed' ? data.completed : data.results;

  useEffect(() => {
    dispatch(fetchStudentExams());
    dispatch(fetchStudentAdmitCard());
  }, [dispatch]);

  const handleDownloadAdmitCard = async (exam) => {
    setIsDownloading(true);
    setTimeout(() => {
      const admitCardData = {
        student: {
          name: 'Alex Johnson',
          rollNo: '2024001',
          class: 'Class 10 - Section A'
        },
        exam: exam,
        generatedDate: new Date().toISOString()
      };
      const dataStr = JSON.stringify(admitCardData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const link = document.createElement('a');
      link.href = dataUri;
      link.download = `admit_card_${exam.subject}_${exam.date}.json`;
      link.click();
      toast.success('Admit card downloaded');
      setIsDownloading(false);
    }, 500);
  };

  const getStatusBadge = (date) => {
    const examDate = new Date(date);
    const today = new Date();
    const daysLeft = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return { label: 'Completed', color: 'bg-gray-100 text-gray-700', icon: CheckCircle };
    if (daysLeft === 0) return { label: 'Today', color: 'bg-green-100 text-green-700', icon: ClockIcon };
    if (daysLeft <= 3) return { label: `${daysLeft} days left`, color: 'bg-orange-100 text-orange-700', icon: AlertCircle };
    return { label: `${daysLeft} days left`, color: 'bg-blue-100 text-blue-700', icon: Calendar };
  };

  const filteredExams = currentExams?.filter(exam => {
    const matchesSearch = exam.subject?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = filterSubject === 'all' || exam.subject === filterSubject;
    return matchesSearch && matchesSubject;
  });

  if (loading.exams && !data.upcoming) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading exam schedule...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Examinations</h1>
          <p className="text-sm text-gray-500 mt-1">View exam schedule, download admit cards, and check results</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-1 shadow-sm border border-gray-100 flex gap-1">
        <button
          onClick={() => setViewType('upcoming')}
          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${viewType === 'upcoming' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Upcoming Exams
        </button>
        <button
          onClick={() => setViewType('completed')}
          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${viewType === 'completed' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Completed Exams
        </button>
        <button
          onClick={() => setViewType('results')}
          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${viewType === 'results' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Results & Marks
        </button>
      </div>

      {/* Search & Filter */}
      {(viewType === 'upcoming' || viewType === 'results') && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
            <option value="Social Studies">Social Studies</option>
            <option value="Computer Science">Computer Science</option>
          </select>
        </div>
      )}

      {/* Upcoming Exams View */}
      {viewType === 'upcoming' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredExams?.map((exam) => {
            const status = getStatusBadge(exam.date);
            const StatusIcon = status.icon;
            return (
              <div key={exam.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer" onClick={() => { setSelectedExam(exam); setShowExamDetails(true); }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{exam.subject}</h3>
                      <p className="text-sm text-gray-500">{exam.duration}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {status.label}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{format(new Date(exam.date), 'EEEE, dd MMM yyyy')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{exam.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>Room: {exam.room} | Seat: {exam.seatNumber}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>Total Marks: {exam.marks} | Passing: {exam.passingMarks}</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedExam(exam); setShowExamDetails(true); }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                  >
                    <Eye className="w-4 h-4" /> View Details
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDownloadAdmitCard(exam); }}
                    disabled={isDownloading}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" /> Admit Card
                  </button>
                </div>
              </div>
            );
          })}
          {filteredExams?.length === 0 && (
            <div className="col-span-2 text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No upcoming exams</h3>
              <p className="text-gray-500 mt-1">You have no exams scheduled at the moment.</p>
            </div>
          )}
        </div>
      )}

      {/* Completed Exams View */}
      {viewType === 'completed' && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Subject</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Exam Date</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Marks Obtained</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Percentage</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Grade</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Result</th>
                  <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Action</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredExams?.map((exam) => (
                  <tr key={exam.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 text-sm font-medium text-gray-800">{exam.subject}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(exam.date), 'dd MMM yyyy')}</td>
                    <td className="px-5 py-3 text-sm font-semibold text-gray-800">{exam.marksObtained}/{exam.maxMarks}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{exam.percentage}%</td>
                    <td className="px-5 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        exam.grade === 'A+' ? 'bg-green-100 text-green-700' :
                        exam.grade === 'A' ? 'bg-blue-100 text-blue-700' :
                        exam.grade === 'B+' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>{exam.grade}</span>
                    </td>
                    <td className="px-5 py-3 text-sm">
                      <span className="inline-flex items-center gap-1 text-green-600">
                        <CheckCircle className="w-4 h-4" /> {exam.result}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm">
                      <button className="text-indigo-600 hover:text-indigo-700">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Results View */}
      {viewType === 'results' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredExams?.map((result) => (
            <div key={result.id} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-yellow-500" />
                  <div>
                    <h3 className="font-bold text-gray-800">{result.subject}</h3>
                    <p className="text-xs text-gray-500">Exam Date: {format(new Date(result.examDate), 'dd MMM yyyy')}</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-indigo-600">{result.percentage}%</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Marks</p>
                  <p className="text-lg font-bold text-gray-800">{result.marksObtained}/{result.maxMarks}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Grade</p>
                  <p className="text-lg font-bold text-purple-600">{result.grade}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Rank</p>
                  <p className="text-lg font-bold text-green-600">{result.rank}/{result.totalStudents}</p>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-500">Percentile</p>
                  <p className="text-lg font-bold text-blue-600">Top {Math.round((result.rank / result.totalStudents) * 100)}%</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">"{result.teacherRemarks}"</p>
              <div className="mt-3 pt-3 border-t border-indigo-200 flex justify-end">
                <button className="text-indigo-600 hover:text-indigo-700 text-sm flex items-center gap-1">
                  View Detailed Analysis <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Exam Details Modal */}
      {showExamDetails && selectedExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center sticky top-0">
              <h3 className="text-lg font-bold text-white">{selectedExam.subject} - Details</h3>
              <button onClick={() => setShowExamDetails(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-indigo-50 rounded-xl p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="font-medium text-gray-800">{format(new Date(selectedExam.date), 'EEEE, dd MMM yyyy')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Time</p>
                    <p className="font-medium text-gray-800">{selectedExam.time}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-medium text-gray-800">{selectedExam.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Room & Seat</p>
                    <p className="font-medium text-gray-800">{selectedExam.room}, Seat {selectedExam.seatNumber}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Syllabus</h4>
                <p className="text-sm text-gray-600">{selectedExam.syllabus}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Important Instructions</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {selectedExam.instructions?.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowExamDetails(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Close
                </button>
                <button onClick={() => handleDownloadAdmitCard(selectedExam)} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                  Download Admit Card
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentExams;
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, Award, Star, Calendar, BookOpen, Clock,
  BarChart3, LineChart, PieChart, Download, Filter,
  ChevronDown, ChevronUp, Loader2, AlertCircle,
  CheckCircle, XCircle, ArrowUp, ArrowDown, Activity,
  Target, Brain, Trophy, Medal, Users, Eye,
  CalendarDays, Settings, Share2, Printer,
  Maximize2, Minimize2, Info, TrendingDown,
  Zap, Flame, Crown, GraduationCap, School,
  UserCheck, BookMarked, ThumbsUp, ThumbsDown,Play,ChevronRight 
} from 'lucide-react';
import { format } from 'date-fns';
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ComposedChart
} from 'recharts';
import toast from 'react-hot-toast';
import { fetchStudentPerformance } from '../../features/student/studentSlice';

const StudentPerformance = () => {
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const { performance, loading } = useSelector((state) => state.student);
  
  // State management
  // const [timeRange, setTimeRange] = useState('semester'); // 'week', 'month', 'semester', 'year'
  const [selectedSubject, setSelectedSubject] = useState('all');
  // const [showDetailedStats, setShowDetailedStats] = useState(false);
  // const [chartType, setChartType] = useState('line'); // 'line', 'bar', 'area'
  // const [showComparison, setShowComparison] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  // const [fullScreenChart, setFullScreenChart] = useState(null);
  
  // Mock Performance Data
  const mockPerformanceData = {
    studentInfo: {
      name: 'John Doe',
      rollNumber: '2024001',
      class: '12th Grade',
      section: 'A',
      overallPercentage: 87.5,
      rank: 15,
      totalStudents: 245,
      attendance: 92,
      subjectsCount: 6,
      achievements: ['Math Olympiad Winner', 'Science Fair 1st Place', 'Perfect Attendance']
    },
    subjects: [
      { id: 1, name: 'Mathematics', score: 92, maxScore: 100, grade: 'A+', attendance: 95, teacher: 'Dr. Sharma', trend: '+5%', performance: 'Excellent' },
      { id: 2, name: 'Physics', score: 88, maxScore: 100, grade: 'A', attendance: 90, teacher: 'Prof. Gupta', trend: '+3%', performance: 'Good' },
      { id: 3, name: 'Chemistry', score: 85, maxScore: 100, grade: 'A', attendance: 88, teacher: 'Dr. Patel', trend: '+2%', performance: 'Good' },
      { id: 4, name: 'English', score: 90, maxScore: 100, grade: 'A+', attendance: 94, teacher: 'Mrs. Verma', trend: '+4%', performance: 'Excellent' },
      { id: 5, name: 'Computer Science', score: 95, maxScore: 100, grade: 'A+', attendance: 96, teacher: 'Ms. Singh', trend: '+7%', performance: 'Outstanding' },
      { id: 6, name: 'History', score: 82, maxScore: 100, grade: 'B+', attendance: 89, teacher: 'Dr. Kumar', trend: '+1%', performance: 'Satisfactory' }
    ],
    monthlyPerformance: [
      { month: 'Jan', math: 85, physics: 82, chemistry: 80, english: 86, cs: 90, history: 78, average: 83.5 },
      { month: 'Feb', math: 87, physics: 84, chemistry: 82, english: 87, cs: 91, history: 79, average: 85.0 },
      { month: 'Mar', math: 88, physics: 85, chemistry: 83, english: 88, cs: 92, history: 80, average: 86.0 },
      { month: 'Apr', math: 90, physics: 86, chemistry: 84, english: 89, cs: 93, history: 81, average: 87.2 },
      { month: 'May', math: 92, physics: 88, chemistry: 85, english: 90, cs: 95, history: 82, average: 88.7 },
      { month: 'Jun', math: 93, physics: 89, chemistry: 86, english: 91, cs: 96, history: 83, average: 89.7 }
    ],
    examResults: [
      { id: 1, exam: 'Mid-Term Exam', date: '2024-02-15', percentage: 86.5, rank: 18, totalStudents: 245, subjects: 6 },
      { id: 2, exam: 'Weekly Test 1', date: '2024-01-10', percentage: 82.3, rank: 32, totalStudents: 245, subjects: 6 },
      { id: 3, exam: 'Weekly Test 2', date: '2024-01-25', percentage: 84.7, rank: 25, totalStudents: 245, subjects: 6 },
      { id: 4, exam: 'Monthly Test Feb', date: '2024-02-28', percentage: 88.2, rank: 20, totalStudents: 245, subjects: 6 },
      { id: 5, exam: 'Weekly Test 3', date: '2024-03-12', percentage: 89.5, rank: 16, totalStudents: 245, subjects: 6 },
      { id: 6, exam: 'Final Term Exam', date: '2024-03-25', percentage: 91.2, rank: 12, totalStudents: 245, subjects: 6 }
    ],
    attendanceTrend: [
      { month: 'Jan', present: 22, total: 25, percentage: 88 },
      { month: 'Feb', present: 20, total: 22, percentage: 91 },
      { month: 'Mar', present: 24, total: 26, percentage: 92 },
      { month: 'Apr', present: 21, total: 23, percentage: 91 },
      { month: 'May', present: 23, total: 24, percentage: 96 },
      { month: 'Jun', present: 22, total: 23, percentage: 96 }
    ],
    skillAnalysis: [
      { subject: 'Mathematics', score: 92, classAverage: 78, target: 95 },
      { subject: 'Physics', score: 88, classAverage: 75, target: 90 },
      { subject: 'Chemistry', score: 85, classAverage: 74, target: 88 },
      { subject: 'English', score: 90, classAverage: 80, target: 92 },
      { subject: 'Computer Science', score: 95, classAverage: 82, target: 98 },
      { subject: 'History', score: 82, classAverage: 76, target: 85 }
    ],
    improvementAreas: [
      { area: 'Calculus', currentScore: 75, targetScore: 90, priority: 'High', resources: 5 },
      { area: 'Organic Chemistry', currentScore: 70, targetScore: 85, priority: 'High', resources: 4 },
      { area: 'World History', currentScore: 78, targetScore: 88, priority: 'Medium', resources: 3 },
      { area: 'Essay Writing', currentScore: 82, targetScore: 92, priority: 'Medium', resources: 2 }
    ],
    upcomingTests: [
      { id: 1, subject: 'Mathematics', topic: 'Calculus', date: '2024-04-10', weightage: 20 },
      { id: 2, subject: 'Physics', topic: 'Thermodynamics', date: '2024-04-12', weightage: 15 },
      { id: 3, subject: 'Chemistry', topic: 'Chemical Bonding', date: '2024-04-15', weightage: 20 }
    ],
    recommendations: [
      { type: 'Video', title: 'Calculus Made Easy', duration: '2h 30m', link: '#' },
      { type: 'Article', title: 'Organic Chemistry Basics', duration: '15 min read', link: '#' },
      { type: 'Quiz', title: 'History Practice Test', duration: '30 min', link: '#' }
    ]
  };

  // Use backend data if available, otherwise use mock data
  const data = performance && Object.keys(performance).length > 0 ? performance : mockPerformanceData;

  useEffect(() => {
    dispatch(fetchStudentPerformance());
  }, [dispatch]);

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'text-green-600 bg-green-100',
      'A': 'text-green-600 bg-green-100',
      'B+': 'text-blue-600 bg-blue-100',
      'B': 'text-blue-600 bg-blue-100',
      'C+': 'text-yellow-600 bg-yellow-100',
      'C': 'text-yellow-600 bg-yellow-100',
      'D': 'text-orange-600 bg-orange-100',
      'F': 'text-red-600 bg-red-100'
    };
    return colors[grade] || 'text-gray-600 bg-gray-100';
  };

  const getPerformanceIcon = (performance) => {
    switch(performance) {
      case 'Outstanding': return <Trophy className="w-4 h-4 text-yellow-500" />;
      case 'Excellent': return <Award className="w-4 h-4 text-green-500" />;
      case 'Good': return <ThumbsUp className="w-4 h-4 text-blue-500" />;
      case 'Satisfactory': return <CheckCircle className="w-4 h-4 text-gray-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTrendIcon = (trend) => {
    const value = parseFloat(trend);
    if (value > 0) return <ArrowUp className="w-3 h-3 text-green-500" />;
    if (value < 0) return <ArrowDown className="w-3 h-3 text-red-500" />;
    return <Activity className="w-3 h-3 text-gray-500" />;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleExport = async () => {
    setIsExporting(true);
    setTimeout(() => {
      toast.success('Performance report exported successfully!');
      setIsExporting(false);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredSubjects = selectedSubject === 'all' 
    ? data.subjects 
    : data.subjects.filter(s => s.name === selectedSubject);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  if (loading.performance && !data.subjects) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading performance data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Academic Performance</h1>
          <p className="text-sm text-gray-500 mt-1">Track your progress, grades, and achievements</p>
          {performance && Object.keys(performance).length === 0 && (
            <p className="text-xs text-amber-600 mt-1">Showing demo data. Connect to backend for live performance tracking.</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* Student Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-3">
            <GraduationCap className="w-6 h-6 opacity-80" />
            <span className="text-xs opacity-80">Overall Performance</span>
          </div>
          <p className="text-3xl font-bold">{data.studentInfo?.overallPercentage}%</p>
          <p className="text-sm mt-1 opacity-90">Rank: #{data.studentInfo?.rank} / {data.studentInfo?.totalStudents}</p>
          <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${data.studentInfo?.overallPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-3">
            <BookOpen className="w-6 h-6 opacity-80" />
            <span className="text-xs opacity-80">Attendance Rate</span>
          </div>
          <p className="text-3xl font-bold">{data.studentInfo?.attendance}%</p>
          <p className="text-sm mt-1 opacity-90">Above average</p>
          <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${data.studentInfo?.attendance}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-3">
            <Award className="w-6 h-6 opacity-80" />
            <span className="text-xs opacity-80">Achievements</span>
          </div>
          <p className="text-3xl font-bold">{data.studentInfo?.achievements?.length || 0}</p>
          <p className="text-sm mt-1 opacity-90">Awards & Honors</p>
          <div className="mt-2 text-xs opacity-80 truncate">
            {data.studentInfo?.achievements?.slice(0, 2).join(', ')}
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-6 h-6 opacity-80" />
            <span className="text-xs opacity-80">Improvement Rate</span>
          </div>
          <p className="text-3xl font-bold">+7.8%</p>
          <p className="text-sm mt-1 opacity-90">From last semester</p>
          <div className="mt-2 text-xs opacity-80">Consistent growth</div>
        </div>
      </div>

      {/* Subject Performance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject-wise Scores */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Subject Performance</h2>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Subjects</option>
              {data.subjects?.map(sub => (
                <option key={sub.id} value={sub.name}>{sub.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-4">
            {filteredSubjects.map((subject) => (
              <div key={subject.id} className="group">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">{subject.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${getGradeColor(subject.grade)}`}>
                      {subject.grade}
                    </span>
                    {getPerformanceIcon(subject.performance)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${getScoreColor(subject.score)}`}>
                      {subject.score}
                    </span>
                    <span className="text-sm text-gray-400">/ {subject.maxScore}</span>
                    <div className="flex items-center gap-0.5">
                      {getTrendIcon(subject.trend)}
                      <span className="text-xs text-gray-500">{subject.trend}</span>
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${(subject.score / subject.maxScore) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                  <span>Attendance: {subject.attendance}%</span>
                  <span>Teacher: {subject.teacher}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Analysis Radar Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Skill Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data.skillAnalysis}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar
                name="Your Score"
                dataKey="score"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.6}
              />
              <Radar
                name="Class Average"
                dataKey="classAverage"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.4}
              />
              <Radar
                name="Target"
                dataKey="target"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.2}
              />
              <Tooltip />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Trend Chart */}
      {/* <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="text-lg font-bold text-gray-800">Performance Trend</h2>
          <div className="flex gap-2">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setChartType('line')}
                className={`p-2 rounded ${chartType === 'line' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              >
                <LineChart className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`p-2 rounded ${chartType === 'bar' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              >
                <BarChart3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('area')}
                className={`p-2 rounded ${chartType === 'area' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
              >
                <Activity className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => setShowComparison(!showComparison)}
              className={`px-3 py-1 rounded-lg border transition-colors ${showComparison ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 hover:bg-gray-50'}`}
            >
              {showComparison ? 'Hide Comparison' : 'Show Comparison'}
            </button>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          {chartType === 'line' && (
            <LineChart data={data.monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="math" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="physics" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="chemistry" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="english" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="cs" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} />
              {showComparison && (
                <Line type="monotone" dataKey="average" stroke="#6B7280" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
              )}
            </LineChart>
          )}
          {chartType === 'bar' && (
            <BarChart data={data.monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="math" fill="#3B82F6" />
              <Bar dataKey="physics" fill="#10B981" />
              <Bar dataKey="chemistry" fill="#F59E0B" />
              <Bar dataKey="english" fill="#EF4444" />
              <Bar dataKey="cs" fill="#8B5CF6" />
            </BarChart>
          )}
          {chartType === 'area' && (
            <AreaChart data={data.monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="math" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              <Area type="monotone" dataKey="physics" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
              <Area type="monotone" dataKey="chemistry" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div> */}

      {/* Exam Results Timeline */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Exam Results Timeline</h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          <div className="space-y-4">
            {data.examResults?.map((exam) => (
              <div key={exam.id} className="relative pl-10">
                <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full ${exam.percentage >= 85 ? 'bg-green-500' : exam.percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">{exam.exam}</h3>
                    <p className="text-xs text-gray-500">{format(new Date(exam.date), 'PPP')}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-indigo-600">{exam.percentage}%</p>
                      <p className="text-xs text-gray-500">Rank: #{exam.rank}</p>
                    </div>
                    <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${exam.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement Areas & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Improvement Areas */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-500" />
            Areas for Improvement
          </h2>
          <div className="space-y-4">
            {data.improvementAreas?.map((area, index) => (
              <div key={index} className="border-b border-gray-100 pb-3 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-medium text-gray-800">{area.area}</h3>
                    <p className="text-xs text-gray-500">{area.resources} resources available</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    area.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {area.priority} Priority
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Current: {area.currentScore}%</span>
                      <span>Target: {area.targetScore}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-orange-500 rounded-full transition-all duration-500"
                        style={{ width: `${(area.currentScore / area.targetScore) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button className="text-indigo-600 text-sm hover:text-indigo-700 whitespace-nowrap">
                    View Resources →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations & Upcoming Tests */}
        <div className="space-y-6">
          {/* Upcoming Tests */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-500" />
              Upcoming Tests
            </h2>
            <div className="space-y-3">
              {data.upcomingTests?.map((test) => (
                <div key={test.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">{test.subject}</p>
                    <p className="text-sm text-gray-600">{test.topic}</p>
                    <p className="text-xs text-gray-500">{format(new Date(test.date), 'PPP')}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-indigo-600">{test.weightage}%</span>
                    <p className="text-xs text-gray-500">Weightage</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Resources */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-green-500" />
              Recommended for You
            </h2>
            <div className="space-y-3">
              {data.recommendations?.map((rec, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    {rec.type === 'Video' && <Play className="w-4 h-4 text-blue-500" />}
                    {rec.type === 'Article' && <BookOpen className="w-4 h-4 text-green-500" />}
                    {rec.type === 'Quiz' && <Target className="w-4 h-4 text-purple-500" />}
                    <div>
                      <p className="font-medium text-gray-800">{rec.title}</p>
                      <p className="text-xs text-gray-500">{rec.duration}</p>
                    </div>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-700">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Trend */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Attendance Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data.attendanceTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" domain={[0, 100]} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 30]} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="percentage" fill="#3B82F6" name="Attendance %" />
            <Line yAxisId="right" type="monotone" dataKey="present" stroke="#10B981" name="Days Present" strokeWidth={2} />
            <Line yAxisId="right" type="monotone" dataKey="total" stroke="#F59E0B" name="Total Days" strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold text-gray-800">Strongest Subject</h3>
          </div>
          <p className="text-2xl font-bold text-indigo-600">
            {data.subjects?.reduce((max, sub) => sub.score > max.score ? sub : max, data.subjects[0])?.name}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Score: {data.subjects?.reduce((max, sub) => sub.score > max.score ? sub : max, data.subjects[0])?.score}%
          </p>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="w-5 h-5 text-red-500" />
            <h3 className="font-semibold text-gray-800">Needs Improvement</h3>
          </div>
          <p className="text-2xl font-bold text-orange-600">
            {data.subjects?.reduce((min, sub) => sub.score < min.score ? sub : min, data.subjects[0])?.name}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Score: {data.subjects?.reduce((min, sub) => sub.score < min.score ? sub : min, data.subjects[0])?.score}%
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Flame className="w-5 h-5 text-green-500" />
            <h3 className="font-semibold text-gray-800">Most Improved</h3>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {data.subjects?.reduce((max, sub) => parseFloat(sub.trend) > parseFloat(max.trend) ? sub : max, data.subjects[0])?.name}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Trend: {data.subjects?.reduce((max, sub) => parseFloat(sub.trend) > parseFloat(max.trend) ? sub : max, data.subjects[0])?.trend}
          </p>
        </div>
      </div>

      {/* Loading State for Backend Data */}
      {loading.performance && data.subjects && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Syncing latest performance data...</span>
        </div>
      )}
    </div>
  );
};

export default StudentPerformance;
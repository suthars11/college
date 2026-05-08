import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Clock,
  Download,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  User,
  GraduationCap,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import { LineChartComponent, BarChartComponent, PieChartComponent } from '../../components/teacher/Charts';

const StudentProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock student data - In real app, fetch based on id
  const studentInfo = {
    id: id,
    name: 'John Doe',
    photo: 'https://via.placeholder.com/150',
    rollNo: '1001',
    class: 'Grade 10-A',
    section: 'A',
    email: 'john.doe@school.edu',
    phone: '+1 234 567 890',
    parentName: 'Robert Doe',
    parentContact: '+1 234 567 891',
    parentEmail: 'robert.doe@email.com',
    address: '123 Education Lane, Knowledge City, ST 12345',
    dob: '2010-05-15',
    joiningDate: '2020-09-01',
    bloodGroup: 'O+',
    emergencyContact: '+1 234 567 892'
  };

  const attendanceData = [
    { month: 'Jan', present: 22, absent: 2, late: 1 },
    { month: 'Feb', present: 20, absent: 3, late: 2 },
    { month: 'Mar', present: 23, absent: 1, late: 1 },
    { month: 'Apr', present: 21, absent: 2, late: 2 },
    { month: 'May', present: 19, absent: 4, late: 2 },
    { month: 'Jun', present: 22, absent: 2, late: 1 }
  ];

  const subjectPerformance = [
    { subject: 'Mathematics', score: 85, classAverage: 78, grade: 'A' },
    { subject: 'Physics', score: 92, classAverage: 80, grade: 'A+' },
    { subject: 'Chemistry', score: 78, classAverage: 75, grade: 'B+' },
    { subject: 'Biology', score: 88, classAverage: 82, grade: 'A' },
    { subject: 'English', score: 90, classAverage: 85, grade: 'A' },
    { subject: 'History', score: 82, classAverage: 79, grade: 'B+' }
  ];

  const recentSubmissions = [
    { 
      id: 1,
      assignment: 'Algebra Problem Set', 
      subject: 'Mathematics',
      submittedDate: '2024-01-15', 
      dueDate: '2024-01-20',
      status: 'graded',
      grade: 'A',
      feedback: 'Excellent work!'
    },
    { 
      id: 2,
      assignment: 'Newton\'s Laws Essay', 
      subject: 'Physics',
      submittedDate: '2024-01-14', 
      dueDate: '2024-01-18',
      status: 'graded',
      grade: 'A+',
      feedback: 'Well researched!'
    },
    { 
      id: 3,
      assignment: 'Periodic Table Quiz', 
      subject: 'Chemistry',
      submittedDate: '2024-01-13', 
      dueDate: '2024-01-15',
      status: 'graded',
      grade: 'B+',
      feedback: 'Good attempt, review chapter 3'
    },
    { 
      id: 4,
      assignment: 'Cell Structure Report', 
      subject: 'Biology',
      submittedDate: '2024-01-16', 
      dueDate: '2024-01-25',
      status: 'submitted',
      grade: 'Pending',
      feedback: ''
    }
  ];

  const upcomingAssignments = [
    { 
      id: 5,
      title: 'Quadratic Equations', 
      subject: 'Mathematics',
      dueDate: '2024-01-25',
      status: 'not_started'
    },
    { 
      id: 6,
      title: 'Thermodynamics Lab', 
      subject: 'Physics',
      dueDate: '2024-01-28',
      status: 'in_progress'
    },
    { 
      id: 7,
      title: 'Chemical Reactions', 
      subject: 'Chemistry',
      dueDate: '2024-01-30',
      status: 'not_started'
    }
  ];

  const examResults = [
    { exam: 'Mid-Term', subject: 'Mathematics', score: 85, maxScore: 100, grade: 'A' },
    { exam: 'Mid-Term', subject: 'Physics', score: 92, maxScore: 100, grade: 'A+' },
    { exam: 'Mid-Term', subject: 'Chemistry', score: 78, maxScore: 100, grade: 'B+' },
    { exam: 'Quarterly', subject: 'Mathematics', score: 88, maxScore: 100, grade: 'A' },
    { exam: 'Quarterly', subject: 'Physics', score: 90, maxScore: 100, grade: 'A' },
  ];

  const attendanceSummary = [
    { name: 'Present', value: 85, color: '#10B981' },
    { name: 'Absent', value: 10, color: '#EF4444' },
    { name: 'Late', value: 5, color: '#F59E0B' }
  ];

  const getGradeColor = (grade) => {
    switch(grade) {
      case 'A+': return 'bg-green-100 text-green-600';
      case 'A': return 'bg-green-100 text-green-600';
      case 'B+': return 'bg-blue-100 text-blue-600';
      case 'B': return 'bg-blue-100 text-blue-600';
      case 'C+': return 'bg-yellow-100 text-yellow-600';
      case 'C': return 'bg-yellow-100 text-yellow-600';
      case 'D': return 'bg-orange-100 text-orange-600';
      case 'F': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'graded': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'submitted': return <Clock className="w-4 h-4 text-blue-500" />;
      case 'pending':
      case 'not_started': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'in_progress': return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Profile</h1>
          <p className="mt-1 text-gray-500">View and manage student details</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-blue-500 text-white 
            rounded-lg hover:bg-blue-600 transition-colors">
            <MessageSquare className="w-4 h-4 mr-2" />
            Send Message
          </button>
          <button className="flex items-center rounded-lg border border-gray-200 px-4 py-2 hover:bg-gray-50 
            transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </button>
        </div>
      </div>

      {/* Student Info Card */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            {/* Profile Image */}
            <div className="relative">
              <img 
                src={studentInfo.photo}
                alt={studentInfo.name}
                className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg lg:h-32 lg:w-32"
              />
              <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>
            </div>
            
            {/* Basic Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-900 lg:text-3xl">
                  {studentInfo.name}
                </h2>
                <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-600">
                  Roll No: {studentInfo.rollNo}
                </span>
              </div>
              
              <p className="mb-4 text-gray-600">
                {studentInfo.class} • Section {studentInfo.section}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">{studentInfo.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>{studentInfo.phone}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>DOB: {new Date(studentInfo.dob).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-row lg:flex-col gap-3">
              <div className="min-w-[100px] rounded-lg bg-green-50 p-3 text-center">
                <p className="text-2xl font-bold text-green-600">85%</p>
                <p className="text-xs text-gray-600">Attendance</p>
              </div>
              <div className="min-w-[100px] rounded-lg bg-blue-50 p-3 text-center">
                <p className="text-2xl font-bold text-blue-600">3.8</p>
                <p className="text-xs text-gray-600">GPA</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Parent Name</p>
                <p className="font-semibold text-gray-900">{studentInfo.parentName}</p>
              </div>
              <User className="w-8 h-8 text-blue-500 opacity-50" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Parent Contact</p>
                <p className="font-semibold text-gray-900">{studentInfo.parentContact}</p>
              </div>
              <Phone className="w-8 h-8 text-green-500 opacity-50" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Blood Group</p>
                <p className="font-semibold text-gray-900">{studentInfo.bloodGroup}</p>
              </div>
              <Award className="w-8 h-8 text-red-500 opacity-50" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Joined Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(studentInfo.joiningDate).toLocaleDateString()}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-purple-500 opacity-50" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {['overview', 'academics', 'attendance', 'assignments', 'exams'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors
                ${activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Attendance Trend */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Attendance Trend</h3>
                  <LineChartComponent 
                    data={attendanceData}
                    xKey="month"
                    lines={[
                      { dataKey: 'present', color: '#10B981', name: 'Present' },
                      { dataKey: 'absent', color: '#EF4444', name: 'Absent' },
                      { dataKey: 'late', color: '#F59E0B', name: 'Late' }
                    ]}
                    height={250}
                  />
                </div>
              </Card>

              {/* Subject Performance */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Subject Performance</h3>
                  <BarChartComponent 
                    data={subjectPerformance}
                    xKey="subject"
                    bars={[
                      { dataKey: 'score', color: '#3B82F6', name: 'Student Score' },
                      { dataKey: 'classAverage', color: '#9CA3AF', name: 'Class Average' }
                    ]}
                    height={250}
                  />
                </div>
              </Card>
            </div>

            {/* Recent Submissions and Upcoming */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Submissions */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Submissions</h3>
                  <div className="space-y-4">
                    {recentSubmissions.slice(0, 3).map((submission) => (
                      <div key={submission.id} 
                        className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                        <div className="flex items-start space-x-3">
                          {getStatusIcon(submission.status)}
                          <div>
                            <p className="font-medium text-gray-900">{submission.assignment}</p>
                            <p className="text-sm text-gray-600">
                              {submission.subject} • {new Date(submission.submittedDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium 
                            ${getGradeColor(submission.grade)}`}>
                            {submission.grade}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Upcoming Assignments */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Upcoming Assignments</h3>
                  <div className="space-y-4">
                    {upcomingAssignments.map((assignment) => (
                      <div key={assignment.id} 
                        className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                        <div className="flex items-start space-x-3">
                          {getStatusIcon(assignment.status)}
                          <div>
                            <p className="font-medium text-gray-900">{assignment.title}</p>
                            <p className="text-sm text-gray-600">
                              {assignment.subject}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-red-500">
                            Due: {new Date(assignment.dueDate).toLocaleDateString()}
                          </p>
                          <span className={`text-xs ${
                            assignment.status === 'in_progress' 
                              ? 'text-yellow-500' 
                              : 'text-gray-500'
                          }`}>
                            {assignment.status.split('_').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </>
        )}

        {/* Academics Tab */}
        {activeTab === 'academics' && (
          <Card>
            <div className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Subject-wise Performance</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-gray-600">Subject</th>
                      <th className="px-4 py-3 text-left text-gray-600">Score</th>
                      <th className="px-4 py-3 text-left text-gray-600">Class Average</th>
                      <th className="px-4 py-3 text-left text-gray-600">Grade</th>
                      <th className="px-4 py-3 text-left text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectPerformance.map((subject, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="px-4 py-3 font-medium text-gray-900">{subject.subject}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <span className="mr-2 text-gray-700">{subject.score}</span>
                            <div className="h-2 w-16 rounded-full bg-gray-200">
                              <div 
                                className="bg-blue-500 rounded-full h-2"
                                style={{ width: `${subject.score}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{subject.classAverage}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium 
                            ${getGradeColor(subject.grade)}`}>
                            {subject.grade}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {subject.score >= subject.classAverage ? (
                            <span className="flex items-center text-green-500">
                              <TrendingUp className="w-4 h-4 mr-1" />
                              Above Average
                            </span>
                          ) : (
                            <span className="flex items-center text-red-500">
                              <TrendingDown className="w-4 h-4 mr-1" />
                              Below Average
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Attendance Chart */}
            <Card className="lg:col-span-1">
              <div className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Attendance Overview</h3>
                <PieChartComponent data={attendanceSummary} height={200} />
                <div className="mt-4 space-y-2">
                  {attendanceSummary.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="flex items-center">
                        <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
                        {item.name}
                      </span>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Monthly Attendance */}
            <Card className="lg:col-span-2">
              <div className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Monthly Attendance</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4">Month</th>
                        <th className="text-left py-3 px-4">Present</th>
                        <th className="text-left py-3 px-4">Absent</th>
                        <th className="text-left py-3 px-4">Late</th>
                        <th className="text-left py-3 px-4">Total Days</th>
                        <th className="text-left py-3 px-4">Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceData.map((month, index) => {
                        const totalDays = month.present + month.absent + month.late;
                        const percentage = ((month.present / totalDays) * 100).toFixed(1);
                        return (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="py-3 px-4 font-medium">{month.month}</td>
                            <td className="py-3 px-4 text-green-600">{month.present}</td>
                            <td className="py-3 px-4 text-red-600">{month.absent}</td>
                            <td className="py-3 px-4 text-yellow-600">{month.late}</td>
                            <td className="py-3 px-4">{totalDays}</td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                percentage >= 90 ? 'bg-green-100 text-green-700' :
                                percentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {percentage}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Assignments Tab */}
        {activeTab === 'assignments' && (
          <Card>
            <div className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">All Assignments</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Assignment</th>
                      <th className="text-left py-3 px-4">Subject</th>
                      <th className="text-left py-3 px-4">Submitted Date</th>
                      <th className="text-left py-3 px-4">Due Date</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Grade</th>
                      <th className="text-left py-3 px-4">Feedback</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSubmissions.map((submission) => (
                      <tr key={submission.id} className="border-b border-gray-100">
                        <td className="py-3 px-4 font-medium">{submission.assignment}</td>
                        <td className="py-3 px-4">{submission.subject}</td>
                        <td className="py-3 px-4">
                          {submission.submittedDate ? new Date(submission.submittedDate).toLocaleDateString() : '-'}
                        </td>
                        <td className="py-3 px-4">{new Date(submission.dueDate).toLocaleDateString()}</td>
                        <td className="py-3 px-4">
                          <span className={`flex items-center space-x-1 ${
                            submission.status === 'graded' ? 'text-green-500' :
                            submission.status === 'submitted' ? 'text-blue-500' :
                            'text-yellow-500'
                          }`}>
                            {getStatusIcon(submission.status)}
                            <span className="capitalize">{submission.status}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium 
                            ${getGradeColor(submission.grade)}`}>
                            {submission.grade}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {submission.feedback || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        )}

        {/* Exams Tab */}
        {activeTab === 'exams' && (
          <Card>
            <div className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Exam Results</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Exam</th>
                      <th className="text-left py-3 px-4">Subject</th>
                      <th className="text-left py-3 px-4">Score</th>
                      <th className="text-left py-3 px-4">Max Score</th>
                      <th className="text-left py-3 px-4">Percentage</th>
                      <th className="text-left py-3 px-4">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examResults.map((exam, index) => {
                      const percentage = ((exam.score / exam.maxScore) * 100).toFixed(1);
                      return (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-3 px-4 font-medium">{exam.exam}</td>
                          <td className="py-3 px-4">{exam.subject}</td>
                          <td className="py-3 px-4">{exam.score}</td>
                          <td className="py-3 px-4">{exam.maxScore}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center">
                              <span className="mr-2">{percentage}%</span>
                              <div className="h-2 w-16 rounded-full bg-gray-200">
                                <div 
                                  className={`rounded-full h-2 ${
                                    percentage >= 90 ? 'bg-green-500' :
                                    percentage >= 75 ? 'bg-blue-500' :
                                    percentage >= 60 ? 'bg-yellow-500' :
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium 
                              ${getGradeColor(exam.grade)}`}>
                              {exam.grade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;

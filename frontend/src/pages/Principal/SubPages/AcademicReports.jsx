import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, ChevronDown } from 'lucide-react';

const AcademicReports = () => {
  // Dummy data for students
  const students = [
    { id: 1, name: 'Aarav Sharma', rollNo: '01', marks: { Math: 92, English: 88, Science: 95, History: 85, Geography: 82 } },
    { id: 2, name: 'Anaya Patel', rollNo: '02', marks: { Math: 88, English: 92, Science: 90, History: 89, Geography: 88 } },
    { id: 3, name: 'Arjun Kumar', rollNo: '03', marks: { Math: 75, English: 78, Science: 72, History: 80, Geography: 76 } },
    { id: 4, name: 'Bhavana Singh', rollNo: '04', marks: { Math: 68, English: 65, Science: 62, History: 70, Geography: 64 } },
    { id: 5, name: 'Chirag Verma', rollNo: '05', marks: { Math: 85, English: 83, Science: 87, History: 84, Geography: 86 } },
    { id: 6, name: 'Deepika Nair', rollNo: '06', marks: { Math: 95, English: 91, Science: 94, History: 92, Geography: 93 } },
    { id: 7, name: 'Esha Desai', rollNo: '07', marks: { Math: 78, English: 80, Science: 79, History: 82, Geography: 81 } },
    { id: 8, name: 'Faizan Ahmed', rollNo: '08', marks: { Math: 55, English: 58, Science: 52, History: 60, Geography: 56 } },
    { id: 9, name: 'Geeta Kumari', rollNo: '09', marks: { Math: 89, English: 87, Science: 91, History: 86, Geography: 88 } },
    { id: 10, name: 'Harsh Gupta', rollNo: '10', marks: { Math: 72, English: 74, Science: 70, History: 75, Geography: 73 } },
    { id: 11, name: 'Ishita Jain', rollNo: '11', marks: { Math: 91, English: 93, Science: 89, History: 91, Geography: 90 } },
    { id: 12, name: 'Jatin Roy', rollNo: '12', marks: { Math: 65, English: 62, Science: 58, History: 64, Geography: 61 } },
    { id: 13, name: 'Kavya Singh', rollNo: '13', marks: { Math: 87, English: 89, Science: 85, History: 88, Geography: 87 } },
    { id: 14, name: 'Lokesh Rao', rollNo: '14', marks: { Math: 48, English: 52, Science: 45, History: 50, Geography: 48 } },
    { id: 15, name: 'Meera Iyer', rollNo: '15', marks: { Math: 93, English: 95, Science: 92, History: 94, Geography: 91 } },
  ];

  const subjects = ['Math', 'English', 'Science', 'History', 'Geography'];
  const exams = ['Mid Term 1', 'Mid Term 2', 'Final Exam'];
  const classes = ['Class 9', 'Class 10'];
  const sections = ['A', 'B', 'C'];
  const academicYears = ['2024-25', '2023-24'];

  // State management
  const [selectedExam, setSelectedExam] = useState('Mid Term 1');
  const [selectedClass, setSelectedClass] = useState('Class 9');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedYear, setSelectedYear] = useState('2024-25');
  const [reportGenerated, setReportGenerated] = useState(false);
  const [selectedSubjectDeepDive, setSelectedSubjectDeepDive] = useState('Math');
  const [compareExam1, setCompareExam1] = useState('Mid Term 1');
  const [compareExam2, setCompareExam2] = useState('Mid Term 2');

  const handleGenerateReport = () => {
    // TODO: fetch from /api/principal/reports/academic?school_id=
    setReportGenerated(true);
  };

  // Helper function to calculate grade
  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    if (percentage >= 40) return 'D';
    return 'F';
  };

  // Calculate performance data
  const performanceData = useMemo(() => {
    return students.map(student => {
      const subjectMarks = student.marks;
      let totalMarks = 0;
      let count = 0;

      if (selectedSubject === 'All') {
        Object.values(subjectMarks).forEach(mark => {
          totalMarks += mark;
          count++;
        });
      } else {
        totalMarks = subjectMarks[selectedSubject];
        count = 1;
      }

      const percentage = count > 0 ? Math.round((totalMarks / (count * 100)) * 100) : 0;
      const grade = getGrade(percentage);
      const result = percentage >= 40 ? 'Pass' : 'Fail';

      return {
        ...student,
        totalMarks,
        percentage,
        grade,
        result
      };
    });
  }, [selectedSubject]);

  const sortedPerformance = [...performanceData].sort((a, b) => b.percentage - a.percentage);

  // Overview Cards
  const totalStudentsAppeared = students.length;
  const passCount = performanceData.filter(s => s.result === 'Pass').length;
  const failCount = performanceData.filter(s => s.result === 'Fail').length;
  const passPercentage = Math.round((passCount / totalStudentsAppeared) * 100);
  const failPercentage = Math.round((failCount / totalStudentsAppeared) * 100);
  const classAverage = Math.round(performanceData.reduce((sum, s) => sum + s.percentage, 0) / totalStudentsAppeared);
  const topScorer = sortedPerformance[0];

  // Grade distribution data
  const gradeDistribution = [
    { name: 'A+', value: performanceData.filter(s => s.grade === 'A+').length },
    { name: 'A', value: performanceData.filter(s => s.grade === 'A').length },
    { name: 'B+', value: performanceData.filter(s => s.grade === 'B+').length },
    { name: 'B', value: performanceData.filter(s => s.grade === 'B').length },
    { name: 'C', value: performanceData.filter(s => s.grade === 'C').length },
    { name: 'D', value: performanceData.filter(s => s.grade === 'D').length },
    { name: 'F', value: performanceData.filter(s => s.grade === 'F').length },
  ];

  // Subject-wise average
  const subjectAverages = subjects.map(subject => {
    const total = students.reduce((sum, s) => sum + s.marks[subject], 0);
    return {
      subject,
      average: Math.round(total / students.length)
    };
  });

  // Pass/Fail data
  const passFail = [
    { name: 'Pass', value: passCount },
    { name: 'Fail', value: failCount }
  ];

  // Subject-wise deep dive
  const subjectDeepDive = useMemo(() => {
    const marks = students.map(s => s.marks[selectedSubjectDeepDive]);
    const highestMark = Math.max(...marks);
    const lowestMark = Math.min(...marks);
    const avgMark = Math.round(marks.reduce((a, b) => a + b, 0) / marks.length);
    const passed = students.filter(s => s.marks[selectedSubjectDeepDive] >= 40).length;
    const failed = students.filter(s => s.marks[selectedSubjectDeepDive] < 40).length;
    const failedStudents = students.filter(s => s.marks[selectedSubjectDeepDive] < 40);

    // Marks distribution
    const distribution = [
      { range: '0-20', count: marks.filter(m => m >= 0 && m <= 20).length },
      { range: '21-40', count: marks.filter(m => m >= 21 && m <= 40).length },
      { range: '41-60', count: marks.filter(m => m >= 41 && m <= 60).length },
      { range: '61-80', count: marks.filter(m => m >= 61 && m <= 80).length },
      { range: '81-100', count: marks.filter(m => m >= 81 && m <= 100).length },
    ];

    return { highestMark, lowestMark, avgMark, passed, failed, failedStudents, distribution };
  }, [selectedSubjectDeepDive]);

  // Comparison data
  const comparisonData = useMemo(() => {
    return students.map((student, idx) => ({
      name: student.name,
      rollNo: student.rollNo,
      exam1Percentage: 80 + Math.floor(Math.random() * 20),
      exam2Percentage: 75 + Math.floor(Math.random() * 25),
    })).map(item => ({
      ...item,
      change: item.exam2Percentage - item.exam1Percentage
    }));
  }, [compareExam1, compareExam2]);

  const pieColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Academic Reports</h1>
            <p className="text-grey-600 mt-1">Analyze student and class academic performance</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <Download size={20} />
            Export PDF
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Exam</label>
              <select
                value={selectedExam}
                onChange={(e) => setSelectedExam(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {exams.map(exam => (
                  <option key={exam}>{exam}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {classes.map(cls => (
                  <option key={cls}>{cls}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Section</label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sections.map(sec => (
                  <option key={sec}>{sec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                {subjects.map(sub => (
                  <option key={sub}>{sub}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Academic Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {academicYears.map(year => (
                  <option key={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleGenerateReport}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {reportGenerated && (
          <>
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                <p className="text-grey-600 text-sm">Total Students Appeared</p>
                <p className="text-3xl font-bold text-grey-900 mt-2">{totalStudentsAppeared}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                <p className="text-grey-600 text-sm">Overall Pass %</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{passPercentage}%</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
                <p className="text-grey-600 text-sm">Overall Fail %</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{failPercentage}%</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
                <p className="text-grey-600 text-sm">Class Average %</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">{classAverage}%</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                <p className="text-grey-600 text-sm">Top Scorer</p>
                <p className="text-lg font-bold text-grey-900 mt-2">{topScorer?.name?.split(' ')[0]}</p>
                <p className="text-yellow-600 font-semibold">{topScorer?.percentage}%</p>
              </div>
            </div>

            {/* Performance Summary Table */}
            <div className="bg-white rounded-lg shadow-sm mb-8 overflow-x-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold text-grey-900 mb-4">Performance Summary</h2>
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-grey-100 border-b border-grey-300">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-grey-900">Student Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-grey-900">Roll No</th>
                      {selectedSubject === 'All' && subjects.map(sub => (
                        <th key={sub} className="px-4 py-3 text-center font-semibold text-grey-900">
                          {sub}
                          <div className="text-xs text-grey-600 mt-1">
                            Topper: {Math.max(...students.map(s => s.marks[sub]))}
                          </div>
                        </th>
                      ))}
                      {selectedSubject !== 'All' && (
                        <th className="px-4 py-3 text-center font-semibold text-grey-900">{selectedSubject}</th>
                      )}
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Marks</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Percentage</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Grade</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Result</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Rank</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedPerformance.map((student, idx) => (
                      <tr
                        key={student.id}
                        className={`border-b border-grey-200 hover:bg-grey-50 transition ${
                          idx === 0 ? 'bg-yellow-100' : ''
                        }`}
                      >
                        <td className="px-4 py-3 font-semibold text-grey-900">{student.name}</td>
                        <td className="px-4 py-3 text-grey-700">{student.rollNo}</td>
                        {selectedSubject === 'All' && subjects.map(sub => (
                          <td key={sub} className="px-4 py-3 text-center text-grey-700">
                            {student.marks[sub]}
                          </td>
                        ))}
                        {selectedSubject !== 'All' && (
                          <td className="px-4 py-3 text-center text-grey-700">
                            {student.marks[selectedSubject]}
                          </td>
                        )}
                        <td className="px-4 py-3 text-center font-semibold text-grey-900">{student.totalMarks}</td>
                        <td className="px-4 py-3 text-center font-semibold text-grey-900">{student.percentage}%</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            student.grade === 'A+' ? 'bg-green-100 text-green-700' :
                            student.grade === 'A' ? 'bg-blue-100 text-blue-700' :
                            student.grade === 'B+' ? 'bg-cyan-100 text-cyan-700' :
                            student.grade === 'B' ? 'bg-yellow-100 text-yellow-700' :
                            student.grade === 'C' ? 'bg-orange-100 text-orange-700' :
                            student.grade === 'D' ? 'bg-red-100 text-red-700' :
                            'bg-red-200 text-red-900'
                          }`}>
                            {student.grade}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            student.result === 'Pass' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {student.result}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-grey-900">#{idx + 1}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Grade Distribution */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Grade Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={gradeDistribution} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                      {gradeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Subject wise Average */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Subject wise Class Average</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={subjectAverages}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="average" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pass vs Fail */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Pass / Fail Ratio</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={passFail} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      <Cell fill="#10b981" />
                      <Cell fill="#ef4444" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Subject-wise Deep Dive */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-grey-900">Subject wise Deep Dive</h3>
                <select
                  value={selectedSubjectDeepDive}
                  onChange={(e) => setSelectedSubjectDeepDive(e.target.value)}
                  className="border border-grey-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {subjects.map(sub => (
                    <option key={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-grey-600">Highest Marks</p>
                  <p className="text-2xl font-bold text-blue-600">{subjectDeepDive.highestMark}</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-sm text-grey-600">Lowest Marks</p>
                  <p className="text-2xl font-bold text-red-600">{subjectDeepDive.lowestMark}</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm text-grey-600">Average Marks</p>
                  <p className="text-2xl font-bold text-purple-600">{subjectDeepDive.avgMark}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-grey-600">Pass Count</p>
                  <p className="text-2xl font-bold text-green-600">{subjectDeepDive.passed}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-grey-600">Fail Count</p>
                  <p className="text-2xl font-bold text-orange-600">{subjectDeepDive.failed}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Failed Students */}
                <div>
                  <h4 className="font-semibold text-grey-900 mb-3">Students who Failed</h4>
                  <div className="space-y-2">
                    {subjectDeepDive.failedStudents.length > 0 ? (
                      subjectDeepDive.failedStudents.map(student => (
                        <div key={student.id} className="bg-red-50 p-3 rounded-lg flex justify-between items-center">
                          <span className="text-grey-900 font-semibold">{student.name}</span>
                          <span className="text-red-600 font-bold">{student.marks[selectedSubjectDeepDive]}/100</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-grey-600">All students passed this subject!</p>
                    )}
                  </div>
                </div>

                {/* Marks Distribution Chart */}
                <div>
                  <h4 className="font-semibold text-grey-900 mb-3">Marks Distribution</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={subjectDeepDive.distribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 overflow-x-auto">
              <h3 className="text-lg font-bold text-grey-900 mb-6">Performance Comparison</h3>
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Exam 1</label>
                  <select
                    value={compareExam1}
                    onChange={(e) => setCompareExam1(e.target.value)}
                    className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {exams.map(exam => (
                      <option key={exam}>{exam}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-grey-900 mb-2">Exam 2</label>
                  <select
                    value={compareExam2}
                    onChange={(e) => setCompareExam2(e.target.value)}
                    className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {exams.map(exam => (
                      <option key={exam}>{exam}</option>
                    ))}
                  </select>
                </div>
              </div>

              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Student Name</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">{compareExam1} %</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">{compareExam2} %</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map(student => (
                    <tr key={student.rollNo} className="border-b border-grey-200 hover:bg-grey-50">
                      <td className="px-4 py-3 font-semibold text-grey-900">{student.name}</td>
                      <td className="px-4 py-3 text-center text-grey-700">{student.exam1Percentage}%</td>
                      <td className="px-4 py-3 text-center text-grey-700">{student.exam2Percentage}%</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`font-semibold ${student.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {student.change >= 0 ? '↑' : '↓'} {Math.abs(student.change)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50 border-t-2 border-blue-300 font-semibold">
                    <td className="px-4 py-3 text-grey-900">Class Average</td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      {Math.round(comparisonData.reduce((sum, s) => sum + s.exam1Percentage, 0) / comparisonData.length)}%
                    </td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      {Math.round(comparisonData.reduce((sum, s) => sum + s.exam2Percentage, 0) / comparisonData.length)}%
                    </td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      {Math.round(comparisonData.reduce((sum, s) => sum + s.change, 0) / comparisonData.length)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}

        {!reportGenerated && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-grey-600 text-lg">Select filters and click "Generate Report" to view academic performance data</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AcademicReports;

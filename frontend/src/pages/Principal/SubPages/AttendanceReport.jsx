import React, { useState, useMemo } from 'react';
import { Download, Search, Eye, AlertCircle, X, Send, FileDown } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Months and years
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const students = [
  { id: 1, name: 'Aarav Sharma', class: 'Class 9', section: 'A', present: 24, absent: 2, leave: 1 },
  { id: 2, name: 'Anaya Patel', class: 'Class 9', section: 'A', present: 26, absent: 0, leave: 1 },
  { id: 3, name: 'Arjun Kumar', class: 'Class 9', section: 'B', present: 20, absent: 5, leave: 2 },
  { id: 4, name: 'Bhavana Singh', class: 'Class 9', section: 'B', present: 23, absent: 3, leave: 1 },
  { id: 5, name: 'Chirag Verma', class: 'Class 10', section: 'A', present: 22, absent: 3, leave: 2 },
  { id: 6, name: 'Deepika Nair', class: 'Class 10', section: 'A', present: 25, absent: 1, leave: 1 },
  { id: 7, name: 'Esha Desai', class: 'Class 10', section: 'B', present: 18, absent: 7, leave: 2 },
  { id: 8, name: 'Faizan Ahmed', class: 'Class 10', section: 'B', present: 26, absent: 0, leave: 1 },
  { id: 9, name: 'Geeta Kumari', class: 'Class 9', section: 'A', present: 24, absent: 2, leave: 1 },
  { id: 10, name: 'Harsh Gupta', class: 'Class 9', section: 'B', present: 25, absent: 1, leave: 1 },
  { id: 11, name: 'Ishita Jain', class: 'Class 10', section: 'A', present: 19, absent: 6, leave: 2 },
  { id: 12, name: 'Jatin Roy', class: 'Class 10', section: 'B', present: 21, absent: 4, leave: 2 },
  { id: 13, name: 'Kavya Singh', class: 'Class 9', section: 'A', present: 16, absent: 8, leave: 3 },
  { id: 14, name: 'Lokesh Rao', class: 'Class 9', section: 'B', present: 24, absent: 2, leave: 1 },
  { id: 15, name: 'Meera Iyer', class: 'Class 10', section: 'A', present: 27, absent: 0, leave: 0 },
];

const AttendanceReports = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedType, setSelectedType] = useState('Student');
  const [selectedClass, setSelectedClass] = useState('Class 9');
  const [selectedSection, setSelectedSection] = useState('A');
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showMonthlyCalendar, setShowMonthlyCalendar] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const workingDays = 27;

  const handleGenerateReport = () => {
    // TODO: fetch from /api/principal/reports/attendance?school_id=
    setReportGenerated(true);
  };

  const getAttendancePercentage = (record) => {
    return Math.round((record.present / workingDays) * 100);
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100' };
    if (percentage >= 75) return { bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100' };
    return { bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-red-100' };
  };

  const getStatusLabel = (percentage) => {
    if (percentage >= 90) return 'Regular';
    if (percentage >= 75) return 'Irregular';
    return 'Critical';
  };

  // Filter students based on selection
  const filteredStudents = useMemo(() => {
    return students.filter(s => s.class === selectedClass && s.section === selectedSection);
  }, [selectedClass, selectedSection]);

  // Calculate overview cards
  const avgAttendance = Math.round(filteredStudents.reduce((sum, s) => sum + getAttendancePercentage(s), 0) / filteredStudents.length);
  const below75Count = filteredStudents.filter(s => getAttendancePercentage(s) < 75).length;

  // Daily attendance trend (mock data for selected month)
  const dailyTrendData = Array.from({ length: 27 }, (_, i) => ({
    day: i + 1,
    students: 85 + Math.floor(Math.random() * 15),
    staff: 88 + Math.floor(Math.random() * 12),
  }));

  // Class-wise attendance
  const classWiseData = [
    { name: 'Class 9A', attendance: 88 },
    { name: 'Class 9B', attendance: 82 },
    { name: 'Class 10A', attendance: 91 },
    { name: 'Class 10B', attendance: 79 },
  ];

  // Month-wise comparison (last 6 months)
  const monthwiseData = [
    { class: 'Class 9A', 'Sep': 85, 'Oct': 87, 'Nov': 86, 'Dec': 89, 'Jan': 88, 'Feb': 90 },
    { class: 'Class 9B', 'Sep': 80, 'Oct': 82, 'Nov': 81, 'Dec': 83, 'Jan': 82, 'Feb': 85 },
    { class: 'Class 10A', 'Sep': 90, 'Oct': 92, 'Nov': 91, 'Dec': 93, 'Jan': 92, 'Feb': 94 },
    { class: 'Class 10B', 'Sep': 77, 'Oct': 78, 'Nov': 76, 'Dec': 79, 'Jan': 81, 'Feb': 83 },
  ];

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Attendance Reports</h1>
            <p className="text-grey-600 mt-1">School wide attendance analysis</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <Download size={20} />
            Export CSV
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {MONTHS.map((month, idx) => (
                  <option key={idx} value={idx}>{month}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>2024</option>
                <option>2025</option>
                <option>2026</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Student</option>
                <option>Staff</option>
                <option>Both</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Class 9</option>
                <option>Class 10</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Section</label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>A</option>
                <option>B</option>
                <option>C</option>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                <p className="text-grey-600 text-sm">School Average Attendance %</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{avgAttendance}%</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                <p className="text-grey-600 text-sm">Total Working Days</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{workingDays}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
                <p className="text-grey-600 text-sm">Students Below 75%</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{below75Count}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                <p className="text-grey-600 text-sm">Staff Below 75%</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">2</p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Monthly Attendance Trend */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Daily Attendance Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dailyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#3b82f6" name="Students" />
                    <Line type="monotone" dataKey="staff" stroke="#10b981" name="Staff" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Class-wise Attendance */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Class wise Attendance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={classWiseData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="attendance" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Student Attendance Table */}
            <div className="bg-white rounded-lg shadow-sm mb-8 overflow-x-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold text-grey-900 mb-4">Student Attendance</h2>
                <table className="w-full min-w-max text-sm">
                  <thead className="bg-grey-100 border-b border-grey-300">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-grey-900">Student Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-grey-900">Class & Section</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Present</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Absent</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Leave</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Attendance %</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Status</th>
                      <th className="px-4 py-3 text-center font-semibold text-grey-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map(student => {
                      const percentage = getAttendancePercentage(student);
                      const colors = getAttendanceColor(percentage);
                      return (
                        <tr key={student.id} className={`border-b border-grey-200 hover:bg-grey-50 transition ${colors.bg}`}>
                          <td className="px-4 py-3 font-semibold text-grey-900">{student.name}</td>
                          <td className="px-4 py-3 text-grey-700">{student.class} - {student.section}</td>
                          <td className="px-4 py-3 text-center text-green-600 font-semibold">{student.present}</td>
                          <td className="px-4 py-3 text-center text-red-600 font-semibold">{student.absent}</td>
                          <td className="px-4 py-3 text-center text-yellow-600 font-semibold">{student.leave}</td>
                          <td className={`px-4 py-3 text-center font-bold ${colors.text}`}>{percentage}%</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}>
                              {getStatusLabel(percentage)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowMonthlyCalendar(true);
                              }}
                              className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center justify-center gap-1"
                            >
                              <Eye size={16} /> View Calendar
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Below 75% Alert Box */}
            {below75Count > 0 && (
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle size={24} className="text-red-600" />
                  <h3 className="text-lg font-bold text-red-900">Critical: Students Below 75% Attendance</h3>
                </div>
                <div className="space-y-3 mb-4">
                  {filteredStudents.filter(s => getAttendancePercentage(s) < 75).map(student => (
                    <div key={student.id} className="bg-white p-3 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-grey-900">{student.name}</p>
                        <p className="text-sm text-grey-600">{getAttendancePercentage(student)}% attendance</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                    <Send size={16} /> Send Bulk SMS
                  </button>
                  <button className="flex items-center gap-2 bg-grey-600 text-white px-4 py-2 rounded-lg hover:bg-grey-700 transition">
                    <FileDown size={16} /> Download List
                  </button>
                </div>
              </div>
            )}

            {/* Month-wise Comparison Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 overflow-x-auto">
              <h2 className="text-xl font-bold text-grey-900 mb-4">Month-wise Attendance Comparison</h2>
              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Class</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Sep</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Oct</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Nov</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Dec</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Jan</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Feb</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Average</th>
                  </tr>
                </thead>
                <tbody>
                  {monthwiseData.map((row, idx) => (
                    <tr key={idx} className="border-b border-grey-200 hover:bg-grey-50">
                      <td className="px-4 py-3 font-semibold text-grey-900">{row.class}</td>
                      {['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'].map(month => {
                        const value = row[month];
                        const colors = getAttendanceColor(value);
                        return (
                          <td key={month} className={`px-4 py-3 text-center font-semibold ${colors.text}`}>
                            {value}%
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-center font-bold text-blue-600">
                        {Math.round((row.Sep + row.Oct + row.Nov + row.Dec + row.Jan + row.Feb) / 6)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!reportGenerated && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-grey-600 text-lg">Select filters and click "Generate Report" to view attendance data</p>
          </div>
        )}

        {/* Monthly Calendar Drawer */}
        {showMonthlyCalendar && selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-grey-900">{selectedStudent.name}</h2>
                <button
                  onClick={() => {
                    setShowMonthlyCalendar(false);
                    setSelectedStudent(null);
                  }}
                  className="p-2 hover:bg-grey-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="bg-grey-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-grey-600">Month: {MONTHS[selectedMonth]} {selectedYear}</p>
                <p className="text-sm text-grey-600">Class & Section: {selectedStudent.class} - {selectedStudent.section}</p>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-xs font-bold text-grey-900 bg-grey-100 py-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 27 }).map((_, i) => {
                  const isPresent = Math.random() > 0.15;
                  return (
                    <div
                      key={i + 1}
                      className={`text-center text-xs py-2 rounded font-semibold ${isPresent ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
              <div className="space-y-2 pt-4 border-t border-grey-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-100 rounded"></div>
                  <span className="text-sm text-grey-700">Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-100 rounded"></div>
                  <span className="text-sm text-grey-700">Absent</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AttendanceReports;

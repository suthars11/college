import React, { useState } from 'react';
import { 
  Users, 
  CheckCircle, 
  XCircle,
  Clock,
  Calendar,
  Search,
  Filter,
  Save
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import { PieChartComponent } from '../../components/teacher/Charts';

const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState('grade10');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([
    { id: 1, rollNo: '1001', name: 'John Doe', present: true, remarks: '' },
    { id: 2, rollNo: '1002', name: 'Jane Smith', present: false, remarks: 'Sick' },
    { id: 3, rollNo: '1003', name: 'Mike Johnson', present: true, remarks: '' },
    { id: 4, rollNo: '1004', name: 'Sarah Williams', present: true, remarks: '' },
    { id: 5, rollNo: '1005', name: 'Tom Brown', present: false, remarks: 'Family emergency' },
    { id: 6, rollNo: '1006', name: 'Emily Davis', present: true, remarks: '' },
    { id: 7, rollNo: '1007', name: 'Alex Wilson', present: true, remarks: '' },
    { id: 8, rollNo: '1008', name: 'Lisa Anderson', present: false, remarks: 'Late' },
  ]);

  const toggleAttendance = (id) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, present: !student.present } : student
    ));
  };

  const updateRemarks = (id, remarks) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, remarks } : student
    ));
  };

  const markAllPresent = () => {
    setStudents(students.map(student => ({ ...student, present: true, remarks: '' })));
  };

  const markAllAbsent = () => {
    setStudents(students.map(student => ({ ...student, present: false, remarks: '' })));
  };

  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.filter(s => !s.present).length;
  const attendancePercentage = ((presentCount / students.length) * 100).toFixed(1);

  const attendanceData = [
    { name: 'Present', value: presentCount, color: '#10B981' },
    { name: 'Absent', value: absentCount, color: '#EF4444' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Attendance</h1>
        <p className="mt-1 text-gray-500">Mark and manage student attendance</p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Class
            </label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                focus:ring-blue-500"
            >
              <option value="grade10">Grade 10 - A</option>
              <option value="grade11">Grade 11 - B</option>
              <option value="grade12">Grade 12 - A</option>
              <option value="grade9">Grade 9 - C</option>
            </select>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                focus:ring-blue-500"
            />
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Quick Actions
            </label>
            <div className="flex space-x-2">
              <button
                onClick={markAllPresent}
                className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg 
                  hover:bg-green-600 transition-colors text-sm"
              >
                All Present
              </button>
              <button
                onClick={markAllAbsent}
                className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg 
                  hover:bg-red-600 transition-colors text-sm"
              >
                All Absent
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">{students.length}</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Present</p>
                <p className="text-2xl font-bold text-green-600">{presentCount}</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Absent</p>
                <p className="text-2xl font-bold text-red-600">{absentCount}</p>
              </div>
              <div className="rounded-lg bg-red-100 p-3">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Attendance %</p>
                <p className="text-2xl font-bold text-gray-900">{attendancePercentage}%</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Chart and Table */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Pie Chart */}
        <Card className="lg:col-span-1">
          <div className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Overview</h3>
            <PieChartComponent data={attendanceData} height={200} />
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  Present
                </span>
                <span className="font-medium">{presentCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center">
                  <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                  Absent
                </span>
                <span className="font-medium">{absentCount}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Attendance Table */}
        <Card className="lg:col-span-3">
          <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Student Attendance</h3>
              <div className="flex space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-gray-600">Roll No</th>
                    <th className="px-4 py-3 text-left text-gray-600">Student Name</th>
                    <th className="px-4 py-3 text-left text-gray-600">Status</th>
                    <th className="px-4 py-3 text-left text-gray-600">Remarks</th>
                    <th className="px-4 py-3 text-left text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} 
                      className="border-b border-gray-100 transition-colors hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-700">{student.rollNo}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 
                            rounded-full flex items-center justify-center text-white 
                            font-semibold text-sm mr-3">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-gray-900">{student.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => toggleAttendance(student.id)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            student.present
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {student.present ? 'Present' : 'Absent'}
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={student.remarks}
                          onChange={(e) => updateRemarks(student.id, e.target.value)}
                          placeholder="Add remarks..."
                          className="w-full rounded border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700 
                            focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => toggleAttendance(student.id)}
                          className={`p-1 rounded transition-colors ${
                            student.present
                              ? 'text-red-500 hover:bg-red-50'
                              : 'text-green-500 hover:bg-green-50'
                          }`}
                        >
                          {student.present ? (
                            <XCircle className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="flex items-center px-6 py-2 bg-gradient-to-r 
                from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg 
                transform hover:scale-105 transition-all duration-200">
                <Save className="w-4 h-4 mr-2" />
                Save Attendance
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Attendance;

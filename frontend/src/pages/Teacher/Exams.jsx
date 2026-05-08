import React, { useState } from 'react';
import {
  GraduationCap,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  TrendingUp,
  Award,
  Users,
  Calendar
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import { BarChartComponent, LineChartComponent } from '../../components/teacher/Charts';

const Exams = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  const exams = [
    {
      id: 1,
      name: 'Mid-Term Examination',
      subject: 'Mathematics',
      class: 'Grade 10-A',
      date: '2024-02-15',
      totalStudents: 42,
      submitted: 40,
      averageMarks: 78,
      status: 'ongoing'
    },
    {
      id: 2,
      name: 'Final Examination',
      subject: 'Physics',
      class: 'Grade 11-B',
      date: '2024-03-10',
      totalStudents: 38,
      submitted: 0,
      averageMarks: 0,
      status: 'upcoming'
    },
    {
      id: 3,
      name: 'Unit Test',
      subject: 'Chemistry',
      class: 'Grade 12-A',
      date: '2024-01-10',
      totalStudents: 35,
      submitted: 35,
      averageMarks: 82,
      status: 'completed'
    },
    {
      id: 4,
      name: 'Quarterly Assessment',
      subject: 'Biology',
      class: 'Grade 9-C',
      date: '2024-02-20',
      totalStudents: 40,
      submitted: 15,
      averageMarks: 75,
      status: 'ongoing'
    }
  ];

  const performanceData = [
    { subject: 'Mathematics', average: 78, highest: 98, lowest: 45 },
    { subject: 'Physics', average: 82, highest: 96, lowest: 52 },
    { subject: 'Chemistry', average: 75, highest: 94, lowest: 48 },
    { subject: 'Biology', average: 80, highest: 95, lowest: 50 },
    { subject: 'English', average: 85, highest: 99, lowest: 60 }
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exams & Grades</h1>
          <p className="mt-1 text-gray-500">Manage examinations and student grades</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
            text-white rounded-lg hover:shadow-lg transform hover:scale-105 
            transition-all duration-200"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Exam
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Exams</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">16</p>
              </div>
              <div className="rounded-lg bg-green-100 p-3">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Score</p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Students</p>
                <p className="text-2xl font-bold text-gray-900">155</p>
              </div>
              <div className="rounded-lg bg-orange-100 p-3">
                <Users className="w-6 h-6 text-orange-600" />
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
                { dataKey: 'average', color: '#3B82F6', name: 'Average' },
                { dataKey: 'highest', color: '#10B981', name: 'Highest' }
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

      {/* Exams List */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming & Ongoing Exams</h3>
            <div className="flex space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search exams..."
                  className="rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {exams.map((exam) => (
              <div key={exam.id} 
                className="flex flex-col items-start justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-semibold text-gray-900">{exam.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      exam.status === 'completed' 
                        ? 'bg-green-100 text-green-700'
                        : exam.status === 'ongoing'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    <div className="text-sm">
                      <span className="text-gray-500">Subject: </span>
                      <span className="font-medium text-gray-900">{exam.subject}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Class: </span>
                      <span className="font-medium text-gray-900">{exam.class}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Date: </span>
                      <span className="font-medium text-gray-900">
                        {new Date(exam.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Submissions: </span>
                      <span className="font-medium text-gray-900">
                        {exam.submitted}/{exam.totalStudents}
                      </span>
                    </div>
                  </div>

                  {exam.status === 'completed' && (
                    <div className="mt-2">
                      <span className="text-sm text-gray-500">
                        Average Marks: 
                      </span>
                      <span className="ml-2 font-semibold text-blue-600">
                        {exam.averageMarks}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2 mt-4 md:mt-0">
                  <button className="rounded-lg p-2 hover:bg-white 
                    rounded-lg transition-colors" title="View">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="rounded-lg p-2 hover:bg-white 
                    rounded-lg transition-colors" title="Edit">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="rounded-lg p-2 hover:bg-white 
                    rounded-lg transition-colors" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="rounded-lg p-2 hover:bg-white 
                    rounded-lg transition-colors text-red-500" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Marks Entry Section */}
      <Card>
        <div className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Quick Marks Entry</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <select className="rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
              focus:ring-blue-500">
              <option>Select Exam</option>
              <option>Mid-Term Examination</option>
              <option>Final Examination</option>
            </select>
            
            <select className="rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
              focus:ring-blue-500">
              <option>Select Class</option>
              <option>Grade 10-A</option>
              <option>Grade 11-B</option>
            </select>
            
            <select className="rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
              focus:ring-blue-500">
              <option>Select Subject</option>
              <option>Mathematics</option>
              <option>Physics</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-gray-600">Roll No</th>
                  <th className="px-4 py-3 text-left text-gray-600">Student Name</th>
                  <th className="px-4 py-3 text-left text-gray-600">Marks</th>
                  <th className="px-4 py-3 text-left text-gray-600">Grade</th>
                  <th className="px-4 py-3 text-left text-gray-600">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-gray-700">100{i}</td>
                    <td className="px-4 py-3 text-gray-900">Student {i}</td>
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        className="w-20 rounded border border-gray-200 bg-white p-1 text-gray-700 focus:outline-none focus:ring-1 
                          focus:ring-blue-500"
                        placeholder="Marks"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <select className="rounded border border-gray-200 bg-white p-1 text-gray-700 focus:outline-none focus:ring-1 
                        focus:ring-blue-500">
                        <option>A</option>
                        <option>B</option>
                        <option>C</option>
                        <option>D</option>
                        <option>F</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        className="w-full rounded border border-gray-200 bg-white p-1 text-gray-700 focus:outline-none focus:ring-1 
                          focus:ring-blue-500"
                        placeholder="Optional"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
              text-white rounded-lg hover:shadow-lg transition-all">
              Save Marks
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Exams;

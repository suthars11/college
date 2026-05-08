import React, { useState } from 'react';
import { 
  FileText,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Award
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import Table from '../../components/teacher/Table';

const Assignments = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const assignments = [
    {
      id: 1,
      title: 'Algebra Problem Set',
      class: 'Grade 10-A',
      dueDate: '2024-01-20',
      submissions: 32,
      totalStudents: 42,
      status: 'active',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Newton\'s Laws Essay',
      class: 'Grade 11-B',
      dueDate: '2024-01-22',
      submissions: 28,
      totalStudents: 38,
      status: 'active',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Periodic Table Quiz',
      class: 'Grade 12-A',
      dueDate: '2024-01-18',
      submissions: 35,
      totalStudents: 35,
      status: 'completed',
      priority: 'high'
    },
    {
      id: 4,
      title: 'Cell Structure Report',
      class: 'Grade 9-C',
      dueDate: '2024-01-25',
      submissions: 15,
      totalStudents: 40,
      status: 'active',
      priority: 'low'
    }
  ];

  const columns = [
    {
      header: 'Assignment',
      accessor: 'title',
      cell: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.title}</p>
          <p className="text-sm text-gray-500">{row.class}</p>
        </div>
      )
    },
    {
      header: 'Due Date',
      accessor: 'dueDate',
      cell: (row) => (
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm text-gray-700">
            {new Date(row.dueDate).toLocaleDateString()}
          </span>
        </div>
      )
    },
    {
      header: 'Submissions',
      accessor: 'submissions',
      cell: (row) => (
        <div>
          <div className="flex items-center mb-1">
            <span className="text-sm font-medium text-gray-900">
              {row.submissions}/{row.totalStudents}
            </span>
          </div>
          <div className="h-2 w-24 rounded-full bg-gray-200">
            <div 
              className="bg-blue-500 rounded-full h-2"
              style={{ width: `${(row.submissions / row.totalStudents) * 100}%` }}
            />
          </div>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      cell: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'active' 
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      )
    },
    {
      header: 'Priority',
      accessor: 'priority',
      cell: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.priority === 'high' 
            ? 'bg-red-100 text-red-700'
            : row.priority === 'medium'
            ? 'bg-yellow-100 text-yellow-700'
            : 'bg-blue-100 text-blue-700'
        }`}>
          {row.priority.charAt(0).toUpperCase() + row.priority.slice(1)}
        </span>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors" title="View">
            <Eye className="w-4 h-4" />
          </button>
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors" title="Edit">
            <Edit className="w-4 h-4" />
          </button>
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors" title="Download">
            <Download className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
          <p className="mt-1 text-gray-500">Create and manage assignments</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
            text-white rounded-lg hover:shadow-lg transform hover:scale-105 
            transition-all duration-200"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Assignment
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Assignments</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <div className="rounded-lg bg-blue-100 p-3">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-2xl font-bold text-gray-900">18</p>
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
                <p className="text-sm text-gray-600">Graded</p>
                <p className="text-2xl font-bold text-gray-900">142</p>
              </div>
              <div className="rounded-lg bg-purple-100 p-3">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">86</p>
              </div>
              <div className="rounded-lg bg-yellow-100 p-3">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-gray-700
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center rounded-lg border border-gray-200 px-4 py-2 hover:bg-gray-50 
              transition-colors">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
          </div>
        </div>
      </Card>

      {/* Assignments Table */}
      <Card>
        <Table 
          columns={columns}
          data={assignments}
          pagination={true}
          currentPage={1}
          totalPages={3}
          onPageChange={() => {}}
        />
      </Card>

      {/* Create Assignment Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="mx-4 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="p-6">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">Create New Assignment</h2>
              
              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Assignment Title
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                      focus:ring-blue-500"
                    placeholder="Enter assignment title"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    rows="4"
                    className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                      focus:ring-blue-500"
                    placeholder="Enter assignment description"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Class
                    </label>
                    <select
                      className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                        focus:ring-blue-500"
                    >
                      <option>Grade 10-A</option>
                      <option>Grade 11-B</option>
                      <option>Grade 12-A</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Due Date
                    </label>
                    <input
                      type="date"
                      className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-700 focus:outline-none focus:ring-2 
                        focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Attachments
                  </label>
                  <div className="rounded-lg border-2 border-dashed border-gray-300 
                    rounded-lg p-6 text-center">
                    <input type="file" multiple className="hidden" />
                    <p className="text-gray-600">
                      Drag and drop files here or click to browse
                    </p>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="rounded-lg border border-gray-200 px-6 py-2 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 
                      text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    Create Assignment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  Award,
  AlertCircle,
  ChevronDown
} from 'lucide-react';
import Card from '../../components/teacher/Card';
import Table from '../../components/teacher/Table';

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const students = [
    {
      id: 1,
      photo: 'https://via.placeholder.com/40',
      name: 'John Doe',
      rollNo: '1001',
      class: 'Grade 10-A',
      email: 'john.doe@school.com',
      attendance: 95,
      assignments: 88,
      status: 'active',
      parentContact: '+1234567890'
    },
    {
      id: 2,
      photo: 'https://via.placeholder.com/40',
      name: 'Jane Smith',
      rollNo: '1002',
      class: 'Grade 10-A',
      email: 'jane.smith@school.com',
      attendance: 92,
      assignments: 95,
      status: 'active',
      parentContact: '+1234567891'
    },
    {
      id: 3,
      photo: 'https://via.placeholder.com/40',
      name: 'Mike Johnson',
      rollNo: '1003',
      class: 'Grade 11-B',
      email: 'mike.j@school.com',
      attendance: 78,
      assignments: 82,
      status: 'warning',
      parentContact: '+1234567892'
    },
    {
      id: 4,
      photo: 'https://via.placeholder.com/40',
      name: 'Sarah Williams',
      rollNo: '1004',
      class: 'Grade 11-B',
      email: 'sarah.w@school.com',
      attendance: 98,
      assignments: 96,
      status: 'active',
      parentContact: '+1234567893'
    },
    {
      id: 5,
      photo: 'https://via.placeholder.com/40',
      name: 'Tom Brown',
      rollNo: '1005',
      class: 'Grade 12-A',
      email: 'tom.b@school.com',
      attendance: 65,
      assignments: 70,
      status: 'danger',
      parentContact: '+1234567894'
    }
  ];

  const filteredStudents = students
    .filter(student => 
      (selectedClass === 'all' || student.class === selectedClass) &&
      (student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
       student.rollNo.includes(searchTerm))
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'attendance') return b.attendance - a.attendance;
      return 0;
    });

  const columns = [
    {
      header: 'Student',
      accessor: 'name',
      cell: (row) => (
        <div className="flex items-center space-x-3">
          <img 
            src={row.photo} 
            alt={row.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-gray-900">{row.name}</p>
            <p className="text-sm text-gray-500">{row.email}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Roll No',
      accessor: 'rollNo',
      cell: (row) => (
        <span className="text-sm text-gray-700">{row.rollNo}</span>
      )
    },
    {
      header: 'Class',
      accessor: 'class',
      cell: (row) => (
        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-600">
          {row.class}
        </span>
      )
    },
    {
      header: 'Attendance',
      accessor: 'attendance',
      cell: (row) => (
        <div className="flex items-center">
          <div className="mr-2 h-2 w-16 rounded-full bg-gray-200">
            <div 
              className={`rounded-full h-2 ${
                row.attendance >= 90 ? 'bg-green-500' :
                row.attendance >= 75 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${row.attendance}%` }}
            />
          </div>
          <span className="text-sm text-gray-700">{row.attendance}%</span>
        </div>
      )
    },
    {
      header: 'Assignments',
      accessor: 'assignments',
      cell: (row) => (
        <span className={`text-sm font-medium ${
          row.assignments >= 90 ? 'text-green-500' :
          row.assignments >= 75 ? 'text-yellow-500' : 'text-red-500'
        }`}>
          {row.assignments}%
        </span>
      )
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <Link to={`/teacher/dashboard/student/${row.id}`}>
            <button className="rounded p-1 hover:bg-gray-100 
              transition-colors">
              <Search className="w-4 h-4" />
            </button>
          </Link>
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors">
            <Mail className="w-4 h-4" />
          </button>
          <button className="rounded p-1 hover:bg-gray-100 
            transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Students</h1>
        <p className="mt-1 text-gray-500">Manage and monitor all students</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-2xl font-bold text-gray-900">245</p>
            <p className="text-xs text-green-500 mt-1">+12 this month</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-600">Active Today</p>
            <p className="text-2xl font-bold text-gray-900">198</p>
            <p className="text-xs text-green-500 mt-1">81% attendance</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-600">Average Grade</p>
            <p className="text-2xl font-bold text-gray-900">82%</p>
            <p className="text-xs text-yellow-500 mt-1">+5% from last month</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-sm text-gray-600">Needs Attention</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-red-500 mt-1">Below 70% attendance</p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search students by name, email or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-gray-700
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex space-x-4">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 
                  focus:ring-blue-500"
              >
                <option value="all">All Classes</option>
                <option value="Grade 10-A">Grade 10-A</option>
                <option value="Grade 11-B">Grade 11-B</option>
                <option value="Grade 12-A">Grade 12-A</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 
                  focus:ring-blue-500"
              >
                <option value="name">Sort by Name</option>
                <option value="attendance">Sort by Attendance</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Students Table */}
      <Card>
        <Table 
          columns={columns}
          data={filteredStudents}
          pagination={true}
          currentPage={1}
          totalPages={5}
          onPageChange={() => {}}
        />
      </Card>
    </div>
  );
};

export default Students;

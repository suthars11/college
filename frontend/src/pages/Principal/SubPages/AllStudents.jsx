import React, { useState, useMemo } from 'react';
import { Search, X, Eye, Edit2, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import StudentDetailsDrawer from '../StudentDetailsDrawer';

const AllStudents = () => {
  // TODO: fetch from /api/principal/students?school_id=
  const allStudents = [
    {
      id: 1,
      admissionNo: 'STU001',
      name: 'Aarav Kumar',
      class: '1',
      section: 'A',
      parentName: 'Rajesh Kumar',
      contactNumber: '+91-9876543210',
      status: 'Active',
      dob: '2015-05-15',
      gender: 'Male',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Aarav'
    },
    {
      id: 2,
      admissionNo: 'STU002',
      name: 'Priya Sharma',
      class: '1',
      section: 'B',
      parentName: 'Amit Sharma',
      contactNumber: '+91-9876543211',
      status: 'Active',
      dob: '2015-08-22',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Priya'
    },
    {
      id: 3,
      admissionNo: 'STU003',
      name: 'Rohit Patel',
      class: '2',
      section: 'A',
      parentName: 'Vikram Patel',
      contactNumber: '+91-9876543212',
      status: 'Active',
      dob: '2014-03-10',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Rohit'
    },
    {
      id: 4,
      admissionNo: 'STU004',
      name: 'Anjali Singh',
      class: '2',
      section: 'C',
      parentName: 'Suresh Singh',
      contactNumber: '+91-9876543213',
      status: 'Inactive',
      dob: '2014-11-30',
      gender: 'Female',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Anjali'
    },
    {
      id: 5,
      admissionNo: 'STU005',
      name: 'Nihar Desai',
      class: '3',
      section: 'A',
      parentName: 'Kiran Desai',
      contactNumber: '+91-9876543214',
      status: 'Active',
      dob: '2013-07-18',
      gender: 'Male',
      admissionDate: '2021-06-01',
      photo: 'https://via.placeholder.com/150?text=Nihar'
    },
    {
      id: 6,
      admissionNo: 'STU006',
      name: 'Divya Gupta',
      class: '3',
      section: 'B',
      parentName: 'Arun Gupta',
      contactNumber: '+91-9876543215',
      status: 'Transferred',
      dob: '2013-02-14',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Divya'
    },
    {
      id: 7,
      admissionNo: 'STU007',
      name: 'Arjun Nair',
      class: '4',
      section: 'B',
      parentName: 'Mohan Nair',
      contactNumber: '+91-9876543216',
      status: 'Active',
      dob: '2012-09-25',
      gender: 'Male',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Arjun'
    },
    {
      id: 8,
      admissionNo: 'STU008',
      name: 'Megha Reddy',
      class: '4',
      section: 'A',
      parentName: 'Srinivas Reddy',
      contactNumber: '+91-9876543217',
      status: 'Active',
      dob: '2012-04-08',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Megha'
    },
    {
      id: 9,
      admissionNo: 'STU009',
      name: 'Vikram Singh',
      class: '5',
      section: 'C',
      parentName: 'Harjeet Singh',
      contactNumber: '+91-9876543218',
      status: 'Active',
      dob: '2011-12-12',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Vikram'
    },
    {
      id: 10,
      admissionNo: 'STU010',
      name: 'Sneha Dutta',
      class: '5',
      section: 'B',
      parentName: 'Subrata Dutta',
      contactNumber: '+91-9876543219',
      status: 'Inactive',
      dob: '2011-06-20',
      gender: 'Female',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Sneha'
    },
    {
      id: 11,
      admissionNo: 'STU011',
      name: 'Ravi Bhatt',
      class: '6',
      section: 'A',
      parentName: 'Deepak Bhatt',
      contactNumber: '+91-9876543220',
      status: 'Active',
      dob: '2010-01-30',
      gender: 'Male',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Ravi'
    },
    {
      id: 12,
      admissionNo: 'STU012',
      name: 'Ritika Verma',
      class: '6',
      section: 'C',
      parentName: 'Rajinder Verma',
      contactNumber: '+91-9876543221',
      status: 'Active',
      dob: '2010-10-05',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Ritika'
    },
    {
      id: 13,
      admissionNo: 'STU013',
      name: 'Sanjay Rao',
      class: '7',
      section: 'A',
      parentName: 'Govind Rao',
      contactNumber: '+91-9876543222',
      status: 'Transferred',
      dob: '2009-03-22',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Sanjay'
    },
    {
      id: 14,
      admissionNo: 'STU014',
      name: 'Isha Chopra',
      class: '7',
      section: 'B',
      parentName: 'Vikram Chopra',
      contactNumber: '+91-9876543223',
      status: 'Active',
      dob: '2009-09-19',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Isha'
    },
    {
      id: 15,
      admissionNo: 'STU015',
      name: 'Aditya Joshi',
      class: '8',
      section: 'A',
      parentName: 'Pranav Joshi',
      contactNumber: '+91-9876543224',
      status: 'Inactive',
      dob: '2008-05-11',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Aditya'
    }
  ];

  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [sectionFilter, setSectionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  const itemsPerPage = 10;

  // Get unique classes and sections
  const classes = ['All', ...new Set(allStudents.map(s => s.class)).sort((a, b) => {
    if (a === 'All') return -1;
    return parseInt(a) - parseInt(b);
  })];
  const sections = ['All', 'A', 'B', 'C'];
  const statuses = ['All', 'Active', 'Inactive', 'Transferred'];

  // Filter and search logic
  const filteredStudents = useMemo(() => {
    return allStudents.filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesClass = classFilter === 'All' || student.class === classFilter;
      const matchesSection = sectionFilter === 'All' || student.section === sectionFilter;
      const matchesStatus = statusFilter === 'All' || student.status === statusFilter;

      return matchesSearch && matchesClass && matchesSection && matchesStatus;
    });
  }, [searchQuery, classFilter, sectionFilter, statusFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = filteredStudents.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, classFilter, sectionFilter, statusFilter]);

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowDrawer(true);
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log('Export students data');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Inactive':
        return 'bg-red-100 text-red-800';
      case 'Transferred':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Students</h1>
            <p className="text-gray-600 mt-1">{filteredStudents.length} students found</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            <Download size={18} />
            Export
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Input */}
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or admission no..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Class Filter */}
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {classes.map(cls => (
                <option key={cls} value={cls}>
                  {cls === 'All' ? 'All Classes' : `Class ${cls}`}
                </option>
              ))}
            </select>

            {/* Section Filter */}
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sections.map(section => (
                <option key={section} value={section}>
                  {section === 'All' ? 'All Sections' : `Section ${section}`}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All Status' : status}
                </option>
              ))}
            </select>

            {/* Reset Filters Button */}
            <button
              onClick={() => {
                setSearchQuery('');
                setClassFilter('All');
                setSectionFilter('All');
                setStatusFilter('All');
              }}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
          {paginatedStudents.length > 0 ? (
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Admission No</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Student Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Class & Section</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Parent Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{student.admissionNo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{`Class ${student.class} - ${student.section}`}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.parentName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.contactNumber}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(student.status)}`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewStudent(student)}
                          className="text-blue-600 hover:text-blue-800 transition"
                          title="View"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          className="text-yellow-600 hover:text-yellow-800 transition"
                          title="Edit"
                          // TODO: Implement edit functionality
                        >
                          <Edit2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No students found matching your filters.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {paginatedStudents.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-lg shadow-sm p-4">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredStudents.length)} of {filteredStudents.length} students
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded transition ${
                      currentPage === i + 1
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Student Details Drawer */}
      {showDrawer && selectedStudent && (
        <StudentDetailsDrawer
          student={selectedStudent}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </div>
  );
};

export default AllStudents;

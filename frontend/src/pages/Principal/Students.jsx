import React, { useState, useMemo } from 'react';
import { Search, X, Eye, Edit2, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import StudentDetailsDrawer from './StudentDetailsDrawer';

const Students = () => {
  // Dummy student data - Note: school_id will be added when API integration happens
  const allStudents = [
    {
      id: 1,
      admissionNo: 'STU001',
      name: 'Aarav Kumar',
      class: 'X',
      section: 'A',
      parentName: 'Rajesh Kumar',
      contactNumber: '+91-9876543210',
      status: 'Active',
      dob: '2009-05-15',
      gender: 'Male',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Aarav'
    },
    {
      id: 2,
      admissionNo: 'STU002',
      name: 'Priya Sharma',
      class: 'X',
      section: 'B',
      parentName: 'Amit Sharma',
      contactNumber: '+91-9876543211',
      status: 'Active',
      dob: '2009-08-22',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Priya'
    },
    {
      id: 3,
      admissionNo: 'STU003',
      name: 'Rohit Patel',
      class: 'XI',
      section: 'A',
      parentName: 'Vikram Patel',
      contactNumber: '+91-9876543212',
      status: 'Active',
      dob: '2008-03-10',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Rohit'
    },
    {
      id: 4,
      admissionNo: 'STU004',
      name: 'Anjali Singh',
      class: 'XI',
      section: 'B',
      parentName: 'Suresh Singh',
      contactNumber: '+91-9876543213',
      status: 'Inactive',
      dob: '2008-11-30',
      gender: 'Female',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Anjali'
    },
    {
      id: 5,
      admissionNo: 'STU005',
      name: 'Nihar Desai',
      class: 'XII',
      section: 'A',
      parentName: 'Kiran Desai',
      contactNumber: '+91-9876543214',
      status: 'Active',
      dob: '2007-07-18',
      gender: 'Male',
      admissionDate: '2021-06-01',
      photo: 'https://via.placeholder.com/150?text=Nihar'
    },
    {
      id: 6,
      admissionNo: 'STU006',
      name: 'Divya Gupta',
      class: 'X',
      section: 'A',
      parentName: 'Arun Gupta',
      contactNumber: '+91-9876543215',
      status: 'Transferred',
      dob: '2009-02-14',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Divya'
    },
    {
      id: 7,
      admissionNo: 'STU007',
      name: 'Arjun Nair',
      class: 'XII',
      section: 'B',
      parentName: 'Mohan Nair',
      contactNumber: '+91-9876543216',
      status: 'Active',
      dob: '2007-09-25',
      gender: 'Male',
      admissionDate: '2021-06-01',
      photo: 'https://via.placeholder.com/150?text=Arjun'
    },
    {
      id: 8,
      admissionNo: 'STU008',
      name: 'Sakshi Verma',
      class: 'X',
      section: 'B',
      parentName: 'Ravi Verma',
      contactNumber: '+91-9876543217',
      status: 'Active',
      dob: '2009-12-05',
      gender: 'Female',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Sakshi'
    },
    {
      id: 9,
      admissionNo: 'STU009',
      name: 'Krish Menon',
      class: 'XI',
      section: 'A',
      parentName: 'Vivek Menon',
      contactNumber: '+91-9876543218',
      status: 'Active',
      dob: '2008-04-12',
      gender: 'Male',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Krish'
    },
    {
      id: 10,
      admissionNo: 'STU010',
      name: 'Neha Iyer',
      class: 'XII',
      section: 'A',
      parentName: 'Sanjay Iyer',
      contactNumber: '+91-9876543219',
      status: 'Inactive',
      dob: '2007-06-20',
      gender: 'Female',
      admissionDate: '2021-06-01',
      photo: 'https://via.placeholder.com/150?text=Neha'
    },
    {
      id: 11,
      admissionNo: 'STU011',
      name: 'Varun Singh',
      class: 'X',
      section: 'A',
      parentName: 'Ashok Singh',
      contactNumber: '+91-9876543220',
      status: 'Active',
      dob: '2009-01-08',
      gender: 'Male',
      admissionDate: '2023-06-01',
      photo: 'https://via.placeholder.com/150?text=Varun'
    },
    {
      id: 12,
      admissionNo: 'STU012',
      name: 'Pooja Dasgupta',
      class: 'XI',
      section: 'B',
      parentName: 'Debasis Dasgupta',
      contactNumber: '+91-9876543221',
      status: 'Active',
      dob: '2008-10-16',
      gender: 'Female',
      admissionDate: '2022-06-01',
      photo: 'https://via.placeholder.com/150?text=Pooja'
    },
    {
      id: 13,
      admissionNo: 'STU013',
      name: 'Sarvesh Rao',
      class: 'XII',
      section: 'B',
      parentName: 'Suresh Rao',
      contactNumber: '+91-9876543222',
      status: 'Transferred',
      dob: '2007-08-28',
      gender: 'Male',
      admissionDate: '2021-06-01',
      photo: 'https://via.placeholder.com/150?text=Sarvesh'
    },
    {
      id: 14,
      admissionNo: 'STU014',
      name: 'Isha Chatterjee',
      class: 'X',
      section: 'B',
      parentName: 'Rajib Chatterjee',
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
      class: 'XI',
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
  const classes = ['All', ...new Set(allStudents.map(s => s.class))];
  const sections = ['All', ...new Set(allStudents.map(s => s.section))];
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

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = filteredStudents.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when filters change
  const handleFilterChange = (filterType, value) => {
    setCurrentPage(1);
    if (filterType === 'class') setClassFilter(value);
    if (filterType === 'section') setSectionFilter(value);
    if (filterType === 'status') setStatusFilter(value);
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowDrawer(true);
  };

  const getStatusBadgeColor = (status) => {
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
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Students Management</h1>
          <p className="text-gray-600">View and manage all students in the school</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Box */}
            <div className="lg:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Name or Admission No"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Class Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Class</label>
              <select
                value={classFilter}
                onChange={(e) => handleFilterChange('class', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {classes.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            {/* Section Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Section</label>
              <select
                value={sectionFilter}
                onChange={(e) => handleFilterChange('section', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {sections.map(sec => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-end">
              <div className="text-sm text-gray-600 font-semibold">
                {filteredStudents.length} Result{filteredStudents.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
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
              <tbody className="divide-y divide-gray-200">
                {paginatedStudents.length > 0 ? (
                  paginatedStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.admissionNo}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.class}-{student.section}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.parentName}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.contactNumber}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(student.status)}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewStudent(student)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600 hover:text-blue-700"
                            title="View"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-gray-700"
                            title="Edit (Coming soon)"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-gray-700"
                            title="More options"
                          >
                            <MoreHorizontal size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                      <p className="text-lg font-semibold mb-2">No students found</p>
                      <p className="text-sm">Try adjusting your search or filter criteria</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {filteredStudents.length > 0 && (
          <div className="flex items-center justify-between bg-white rounded-2xl shadow-sm p-6">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredStudents.length)} of {filteredStudents.length} results
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </button>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} className="text-gray-600" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Student Details Drawer */}
      {showDrawer && selectedStudent && (
        <StudentDetailsDrawer
          student={selectedStudent}
          onClose={() => {
            setShowDrawer(false);
            setSelectedStudent(null);
          }}
        />
      )}
    </div>
  );
};

export default Students;

import React, { useState, useMemo } from 'react';
import { Search, Download, Plus, Eye, X, AlertCircle, CheckCircle, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StudentDetailsDrawer from '../StudentDetailsDrawer';

const AdmissionList = () => {
  const navigate = useNavigate();

  // TODO: fetch from /api/principal/admissions?school_id=
  const allAdmissions = [
    {
      id: 1,
      admissionNo: 'ADM-2024-001',
      name: 'Aarav Kumar',
      class: '1',
      section: 'A',
      fatherName: 'Rajesh Kumar',
      contactNumber: '+91-9876543210',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2015-05-15',
      gender: 'Male',
      parentName: 'Rajesh Kumar',
      photo: 'https://via.placeholder.com/150?text=Aarav'
    },
    {
      id: 2,
      admissionNo: 'ADM-2024-002',
      name: 'Priya Sharma',
      class: '1',
      section: 'B',
      fatherName: 'Amit Sharma',
      contactNumber: '+91-9876543211',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2015-08-22',
      gender: 'Female',
      parentName: 'Amit Sharma',
      photo: 'https://via.placeholder.com/150?text=Priya'
    },
    {
      id: 3,
      admissionNo: 'ADM-2024-003',
      name: 'Rohit Patel',
      class: '2',
      section: 'A',
      fatherName: 'Vikram Patel',
      contactNumber: '+91-9876543212',
      status: 'Active',
      admissionDate: '2022-06-01',
      dob: '2014-03-10',
      gender: 'Male',
      parentName: 'Vikram Patel',
      photo: 'https://via.placeholder.com/150?text=Rohit'
    },
    {
      id: 4,
      admissionNo: 'ADM-2024-004',
      name: 'Anjali Singh',
      class: '2',
      section: 'C',
      fatherName: 'Suresh Singh',
      contactNumber: '+91-9876543213',
      status: 'Cancelled',
      admissionDate: '2022-06-01',
      dob: '2014-11-30',
      gender: 'Female',
      parentName: 'Suresh Singh',
      photo: 'https://via.placeholder.com/150?text=Anjali'
    },
    {
      id: 5,
      admissionNo: 'ADM-2024-005',
      name: 'Nihar Desai',
      class: '3',
      section: 'A',
      fatherName: 'Kiran Desai',
      contactNumber: '+91-9876543214',
      status: 'Active',
      admissionDate: '2021-06-01',
      dob: '2013-07-18',
      gender: 'Male',
      parentName: 'Kiran Desai',
      photo: 'https://via.placeholder.com/150?text=Nihar'
    },
    {
      id: 6,
      admissionNo: 'ADM-2024-006',
      name: 'Divya Gupta',
      class: '3',
      section: 'B',
      fatherName: 'Arun Gupta',
      contactNumber: '+91-9876543215',
      status: 'Transferred',
      admissionDate: '2023-06-01',
      dob: '2013-02-14',
      gender: 'Female',
      parentName: 'Arun Gupta',
      photo: 'https://via.placeholder.com/150?text=Divya'
    },
    {
      id: 7,
      admissionNo: 'ADM-2024-007',
      name: 'Arjun Nair',
      class: '4',
      section: 'B',
      fatherName: 'Mohan Nair',
      contactNumber: '+91-9876543216',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2012-09-25',
      gender: 'Male',
      parentName: 'Mohan Nair',
      photo: 'https://via.placeholder.com/150?text=Arjun'
    },
    {
      id: 8,
      admissionNo: 'ADM-2024-008',
      name: 'Megha Reddy',
      class: '4',
      section: 'A',
      fatherName: 'Srinivas Reddy',
      contactNumber: '+91-9876543217',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2012-04-08',
      gender: 'Female',
      parentName: 'Srinivas Reddy',
      photo: 'https://via.placeholder.com/150?text=Megha'
    },
    {
      id: 9,
      admissionNo: 'ADM-2024-009',
      name: 'Vikram Singh',
      class: '5',
      section: 'C',
      fatherName: 'Harjeet Singh',
      contactNumber: '+91-9876543218',
      status: 'Active',
      admissionDate: '2022-06-01',
      dob: '2011-12-12',
      gender: 'Male',
      parentName: 'Harjeet Singh',
      photo: 'https://via.placeholder.com/150?text=Vikram'
    },
    {
      id: 10,
      admissionNo: 'ADM-2024-010',
      name: 'Sneha Dutta',
      class: '5',
      section: 'B',
      fatherName: 'Subrata Dutta',
      contactNumber: '+91-9876543219',
      status: 'Cancelled',
      admissionDate: '2022-06-01',
      dob: '2011-06-20',
      gender: 'Female',
      parentName: 'Subrata Dutta',
      photo: 'https://via.placeholder.com/150?text=Sneha'
    },
    {
      id: 11,
      admissionNo: 'ADM-2024-011',
      name: 'Ravi Bhatt',
      class: '6',
      section: 'A',
      fatherName: 'Deepak Bhatt',
      contactNumber: '+91-9876543220',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2010-01-30',
      gender: 'Male',
      parentName: 'Deepak Bhatt',
      photo: 'https://via.placeholder.com/150?text=Ravi'
    },
    {
      id: 12,
      admissionNo: 'ADM-2024-012',
      name: 'Ritika Verma',
      class: '6',
      section: 'C',
      fatherName: 'Rajinder Verma',
      contactNumber: '+91-9876543221',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2010-10-05',
      gender: 'Female',
      parentName: 'Rajinder Verma',
      photo: 'https://via.placeholder.com/150?text=Ritika'
    },
    {
      id: 13,
      admissionNo: 'ADM-2024-013',
      name: 'Sanjay Rao',
      class: '7',
      section: 'A',
      fatherName: 'Govind Rao',
      contactNumber: '+91-9876543222',
      status: 'Transferred',
      admissionDate: '2022-06-01',
      dob: '2009-03-22',
      gender: 'Male',
      parentName: 'Govind Rao',
      photo: 'https://via.placeholder.com/150?text=Sanjay'
    },
    {
      id: 14,
      admissionNo: 'ADM-2024-014',
      name: 'Isha Chopra',
      class: '7',
      section: 'B',
      fatherName: 'Vikram Chopra',
      contactNumber: '+91-9876543223',
      status: 'Active',
      admissionDate: '2023-06-01',
      dob: '2009-09-19',
      gender: 'Female',
      parentName: 'Vikram Chopra',
      photo: 'https://via.placeholder.com/150?text=Isha'
    },
    {
      id: 15,
      admissionNo: 'ADM-2024-015',
      name: 'Aditya Joshi',
      class: '8',
      section: 'A',
      fatherName: 'Pranav Joshi',
      contactNumber: '+91-9876543224',
      status: 'Active',
      admissionDate: '2022-06-01',
      dob: '2008-05-11',
      gender: 'Male',
      parentName: 'Pranav Joshi',
      photo: 'https://via.placeholder.com/150?text=Aditya'
    }
  ];

  // State management
  const [admissions, setAdmissions] = useState(allAdmissions);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [sectionFilter, setSectionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAdmission, setSelectedAdmission] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [leavingDate, setLeavingDate] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const itemsPerPage = 10;

  // Calculate summary stats
  const totalAdmissions = admissions.length;
  const activeStudents = admissions.filter(a => a.status === 'Active').length;
  const cancelledAdmissions = admissions.filter(a => a.status === 'Cancelled').length;
  const transferredStudents = admissions.filter(a => a.status === 'Transferred').length;

  // Get unique classes
  const classes = ['All', ...Array.from(new Set(admissions.map(a => a.class))).sort((a, b) => {
    if (a === 'All') return -1;
    return parseInt(a) - parseInt(b);
  })];
  const sections = ['All', 'A', 'B', 'C'];
  const statuses = ['All', 'Active', 'Cancelled', 'Transferred'];

  // Filter logic
  const filteredAdmissions = useMemo(() => {
    return admissions.filter(admission => {
      const matchesSearch = 
        admission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        admission.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesClass = classFilter === 'All' || admission.class === classFilter;
      const matchesSection = sectionFilter === 'All' || admission.section === sectionFilter;
      const matchesStatus = statusFilter === 'All' || admission.status === statusFilter;
      
      let matchesDate = true;
      if (fromDate || toDate) {
        const admissionDate = new Date(admission.admissionDate);
        if (fromDate && admissionDate < new Date(fromDate)) matchesDate = false;
        if (toDate && admissionDate > new Date(toDate)) matchesDate = false;
      }

      return matchesSearch && matchesClass && matchesSection && matchesStatus && matchesDate;
    });
  }, [admissions, searchQuery, classFilter, sectionFilter, statusFilter, fromDate, toDate]);

  // Pagination
  const totalPages = Math.ceil(filteredAdmissions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAdmissions = filteredAdmissions.slice(startIndex, startIndex + itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, classFilter, sectionFilter, statusFilter, fromDate, toDate]);

  const handleViewAdmission = (admission) => {
    setSelectedAdmission(admission);
    setShowDrawer(true);
  };

  const handleCancelClick = (admission) => {
    setSelectedAdmission(admission);
    setCancelModal(true);
  };

  const handleConfirmCancel = () => {
    if (!cancelReason.trim() || !leavingDate) {
      return;
    }

    // TODO: PATCH /api/principal/admissions/:id/cancel?school_id=
    setAdmissions(prev =>
      prev.map(a =>
        a.id === selectedAdmission.id ? { ...a, status: 'Cancelled' } : a
      )
    );

    setSuccessMessage(`Admission cancelled for ${selectedAdmission.name}`);
    setCancelModal(false);
    setCancelReason('');
    setLeavingDate('');
    setSelectedAdmission(null);

    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'Transferred':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const SummaryCard = ({ title, value, icon: Icon, bgColor }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4">
      <div className={`${bgColor} p-4 rounded-lg`}>
        <Icon size={28} className="text-white" />
      </div>
      <div>
        <p className="text-gray-600 text-sm">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admission List</h1>
            <p className="text-gray-600 mt-1">{filteredAdmissions.length} admissions found</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg transition flex-1 md:flex-none justify-center">
              <Download size={18} />
              Export CSV
            </button>
            <button
              onClick={() => navigate('/principal/admissions/new')}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition flex-1 md:flex-none justify-center"
            >
              <Plus size={18} />
              New Admission
            </button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex gap-3">
            <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-green-800 font-semibold">{successMessage}</p>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard title="Total Admissions" value={totalAdmissions} icon={FileText} bgColor="bg-blue-600" />
          <SummaryCard title="Active Students" value={activeStudents} icon={FileText} bgColor="bg-green-600" />
          <SummaryCard title="Cancelled Admissions" value={cancelledAdmissions} icon={FileText} bgColor="bg-red-600" />
          <SummaryCard title="Transferred Students" value={transferredStudents} icon={FileText} bgColor="bg-gray-600" />
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Search */}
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

            {/* Class */}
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

            {/* Section */}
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

            {/* Status */}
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

            {/* From Date */}
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />

            {/* To Date */}
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
        </div>

        {/* Admissions Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
          {paginatedAdmissions.length > 0 ? (
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Admission No</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Student Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Class & Section</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Father Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Admission Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedAdmissions.map((admission) => (
                  <tr key={admission.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{admission.admissionNo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{admission.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{`Class ${admission.class} - ${admission.section}`}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{admission.fatherName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{admission.contactNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(admission.admissionDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(admission.status)}`}>
                        {admission.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewAdmission(admission)}
                          className="text-blue-600 hover:text-blue-800 transition"
                          title="View"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleCancelClick(admission)}
                          disabled={admission.status === 'Cancelled'}
                          className={`transition ${
                            admission.status === 'Cancelled'
                              ? 'text-gray-300 cursor-not-allowed'
                              : 'text-red-600 hover:text-red-800'
                          }`}
                          title="Cancel"
                        >
                          <X size={18} />
                        </button>
                        <button
                          disabled={admission.status !== 'Transferred'}
                          className={`transition ${
                            admission.status === 'Transferred'
                              ? 'text-green-600 hover:text-green-800'
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                          title={admission.status === 'Transferred' ? 'TC' : 'Not transferred'}
                        >
                          <FileText size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No admissions found matching your filters.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {paginatedAdmissions.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-lg shadow-sm p-4">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredAdmissions.length)} of {filteredAdmissions.length} admissions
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
      {showDrawer && selectedAdmission && (
        <StudentDetailsDrawer
          student={selectedAdmission}
          onClose={() => setShowDrawer(false)}
        />
      )}

      {/* Cancel Admission Modal */}
      {cancelModal && selectedAdmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cancel Admission</h3>
            
            <p className="text-gray-600 mb-4">
              You are about to cancel admission for <span className="font-semibold">{selectedAdmission.name}</span>. Please provide the details below.
            </p>

            <div className="space-y-4 mb-6">
              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Cancellation <span className="text-red-600">*</span>
                </label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter reason for cancellation"
                />
              </div>

              {/* Leaving Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Leaving Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  value={leavingDate}
                  onChange={(e) => setLeavingDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setCancelModal(false);
                  setCancelReason('');
                  setLeavingDate('');
                }}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
              >
                Go Back
              </button>
              <button
                onClick={handleConfirmCancel}
                disabled={!cancelReason.trim() || !leavingDate}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdmissionList;

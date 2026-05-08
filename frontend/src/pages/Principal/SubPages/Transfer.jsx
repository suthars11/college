import React, { useState, useMemo } from 'react';
import { Search, Download, Plus, Eye, X, AlertCircle, CheckCircle, ChevronLeft, ChevronRight, FileText, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StudentDetailsDrawer from '../StudentDetailsDrawer';

const Transfer = () => {
  const navigate = useNavigate();

  // TODO: fetch from /api/principal/transfers?school_id=
  const allTransfers = [
    {
      id: 1,
      admissionNo: 'ADM-2024-006',
      name: 'Divya Gupta',
      class: '3',
      section: 'B',
      dob: '2013-02-14',
      fatherName: 'Arun Gupta',
      contactNumber: '+91-9876543215',
      status: 'TC Generated',
      transferRequestDate: '2024-01-10',
      reason: 'Parent relocation to Bangalore',
      tcNumber: 'TC-2024-001',
      transferDate: '2024-02-15',
      destinationSchool: 'Delhi Public School, Bangalore',
      lastAttendedDate: '2024-02-14',
      conduct: 'Excellent',
      characterCertificate: true,
      generatedOn: '2024-02-14',
      parentName: 'Arun Gupta',
      photo: 'https://via.placeholder.com/150?text=Divya'
    },
    {
      id: 2,
      admissionNo: 'ADM-2024-010',
      name: 'Meera Verma',
      class: '4',
      section: 'A',
      dob: '2012-09-08',
      fatherName: 'Vikram Verma',
      contactNumber: '+91-9876543217',
      status: 'TC Generated',
      transferRequestDate: '2024-01-15',
      reason: 'Admission in new school',
      tcNumber: 'TC-2024-002',
      transferDate: '2024-02-20',
      destinationSchool: 'Kendriya Vidyalaya, Mumbai',
      lastAttendedDate: '2024-02-19',
      conduct: 'Good',
      characterCertificate: true,
      generatedOn: '2024-02-19',
      parentName: 'Vikram Verma',
      photo: 'https://via.placeholder.com/150?text=Meera'
    },
    {
      id: 3,
      admissionNo: 'ADM-2024-013',
      name: 'Sanjay Rao',
      class: '5',
      section: 'C',
      dob: '2009-03-22',
      fatherName: 'Govind Rao',
      contactNumber: '+91-9876543222',
      status: 'TC Generated',
      transferRequestDate: '2024-02-01',
      reason: 'Job relocation of parent',
      tcNumber: 'TC-2024-003',
      transferDate: '2024-03-10',
      destinationSchool: 'Cambridge International School, Hyderabad',
      lastAttendedDate: '2024-03-09',
      conduct: 'Satisfactory',
      characterCertificate: true,
      generatedOn: '2024-03-09',
      parentName: 'Govind Rao',
      photo: 'https://via.placeholder.com/150?text=Sanjay'
    },
    {
      id: 4,
      admissionNo: 'ADM-2024-007',
      name: 'Neha Reddy',
      class: '2',
      section: 'A',
      dob: '2014-06-28',
      fatherName: 'Arjun Reddy',
      contactNumber: '+91-9876543216',
      status: 'Pending',
      transferRequestDate: '2024-02-10',
      reason: 'Family relocation to Pune',
      tcNumber: null,
      transferDate: null,
      destinationSchool: null,
      lastAttendedDate: null,
      conduct: null,
      characterCertificate: false,
      generatedOn: null,
      parentName: 'Arjun Reddy',
      photo: 'https://via.placeholder.com/150?text=Neha'
    },
    {
      id: 5,
      admissionNo: 'ADM-2024-009',
      name: 'Karan Singh',
      class: '5',
      section: 'B',
      dob: '2009-11-05',
      fatherName: 'Harendra Singh',
      contactNumber: '+91-9876543219',
      status: 'Pending',
      transferRequestDate: '2024-02-15',
      reason: 'Higher education institute admission',
      tcNumber: null,
      transferDate: null,
      destinationSchool: null,
      lastAttendedDate: null,
      conduct: null,
      characterCertificate: false,
      generatedOn: null,
      parentName: 'Harendra Singh',
      photo: 'https://via.placeholder.com/150?text=Karan'
    },
    {
      id: 6,
      admissionNo: 'ADM-2024-011',
      name: 'Riya Nair',
      class: '3',
      section: 'C',
      dob: '2013-04-19',
      fatherName: 'Anand Nair',
      contactNumber: '+91-9876543220',
      status: 'Pending',
      transferRequestDate: '2024-02-18',
      reason: 'Parent business relocation',
      tcNumber: null,
      transferDate: null,
      destinationSchool: null,
      lastAttendedDate: null,
      conduct: null,
      characterCertificate: false,
      generatedOn: null,
      parentName: 'Anand Nair',
      photo: 'https://via.placeholder.com/150?text=Riya'
    },
    {
      id: 7,
      admissionNo: 'ADM-2024-003',
      name: 'Rohit Patel',
      class: '4',
      section: 'B',
      dob: '2014-03-10',
      fatherName: 'Vikram Patel',
      contactNumber: '+91-9876543212',
      status: 'Pending',
      transferRequestDate: '2024-02-20',
      reason: 'International school admission',
      tcNumber: null,
      transferDate: null,
      destinationSchool: null,
      lastAttendedDate: null,
      conduct: null,
      characterCertificate: false,
      generatedOn: null,
      parentName: 'Vikram Patel',
      photo: 'https://via.placeholder.com/150?text=Rohit'
    },
    {
      id: 8,
      admissionNo: 'ADM-2024-008',
      name: 'Pooja Malik',
      class: '6',
      section: 'A',
      dob: '2010-08-12',
      fatherName: 'Rajesh Malik',
      contactNumber: '+91-9876543218',
      status: 'Pending',
      transferRequestDate: '2024-02-22',
      reason: 'Relocation to Delhi',
      tcNumber: null,
      transferDate: null,
      destinationSchool: null,
      lastAttendedDate: null,
      conduct: null,
      characterCertificate: false,
      generatedOn: null,
      parentName: 'Rajesh Malik',
      photo: 'https://via.placeholder.com/150?text=Pooja'
    }
  ];

  // State management
  const [transfers, setTransfers] = useState(allTransfers);
  const [activeTab, setActiveTab] = useState('requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [sectionFilter, setSectionFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showGenerateTCModal, setShowGenerateTCModal] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [loadingTC, setLoadingTC] = useState(false);

  // Form state for TC generation
  const [tcForm, setTcForm] = useState({
    transferDate: '',
    reason: '',
    destinationSchool: '',
    lastAttendedDate: '',
    conduct: 'Good',
    characterCertificate: false
  });

  // Calculate summary stats
  const totalTransfers = transfers.length;
  const tcGenerated = transfers.filter(t => t.status === 'TC Generated').length;
  const pendingTC = transfers.filter(t => t.status === 'Pending').length;

  // Get unique classes for filter
  const classes = ['All', ...Array.from(new Set(transfers.map(t => t.class))).sort((a, b) => {
    if (a === 'All') return -1;
    return parseInt(a) - parseInt(b);
  })];
  const sections = ['All', 'A', 'B', 'C'];

  // Filter logic for Transfer Requests tab
  const filteredRequests = useMemo(() => {
    return transfers.filter(transfer => {
      const matchesSearch = 
        transfer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transfer.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesClass = classFilter === 'All' || transfer.class === classFilter;
      const matchesSection = sectionFilter === 'All' || transfer.section === sectionFilter;
      
      return matchesSearch && matchesClass && matchesSection;
    }).sort((a, b) => new Date(b.transferRequestDate) - new Date(a.transferRequestDate));
  }, [transfers, searchQuery, classFilter, sectionFilter]);

  // Filtered TC Generated records
  const tcGeneratedRecords = useMemo(() => {
    return transfers
      .filter(t => t.status === 'TC Generated')
      .sort((a, b) => new Date(b.generatedOn) - new Date(a.generatedOn));
  }, [transfers]);

  // Pagination
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPagesTc = Math.ceil(tcGeneratedRecords.length / itemsPerPage);
  const paginatedTcGenerated = tcGeneratedRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // View student details
  const handleViewDetails = (transfer) => {
    setSelectedStudent({
      ...transfer,
      parentName: transfer.fatherName
    });
    setShowDrawer(true);
  };

  // Open TC generation modal
  const handleGenerateTC = (transfer) => {
    setSelectedTransfer(transfer);
    setTcForm({
      transferDate: '',
      reason: transfer.reason,
      destinationSchool: '',
      lastAttendedDate: '',
      conduct: 'Good',
      characterCertificate: false
    });
    setShowGenerateTCModal(true);
  };

  // Close TC modal
  const handleCloseTCModal = () => {
    setShowGenerateTCModal(false);
    setSelectedTransfer(null);
    setTcForm({
      transferDate: '',
      reason: '',
      destinationSchool: '',
      lastAttendedDate: '',
      conduct: 'Good',
      characterCertificate: false
    });
  };

  // Generate TC
  const handleGenerateTCSubmit = async () => {
    // Validate required fields
    if (!tcForm.transferDate || !tcForm.lastAttendedDate) {
      alert('Please fill all required fields');
      return;
    }

    setLoadingTC(true);
    
    // TODO: POST /api/principal/admissions/:id/transfer?school_id=
    // Simulate API call
    setTimeout(() => {
      const tcNumber = `TC-2024-${String(tcGenerated + 1).padStart(3, '0')}`;
      const updatedTransfers = transfers.map(t => {
        if (t.id === selectedTransfer.id) {
          return {
            ...t,
            status: 'TC Generated',
            transferDate: tcForm.transferDate,
            destinationSchool: tcForm.destinationSchool,
            lastAttendedDate: tcForm.lastAttendedDate,
            conduct: tcForm.conduct,
            characterCertificate: tcForm.characterCertificate,
            tcNumber: tcNumber,
            generatedOn: new Date().toISOString().split('T')[0]
          };
        }
        return t;
      });

      setTransfers(updatedTransfers);
      setLoadingTC(false);
      handleCloseTCModal();
      
      // Success toast (simulated)
      const toast = document.createElement('div');
      toast.innerHTML = `
        <div class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          TC Generated successfully for ${selectedTransfer.name}
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Transfer / TC Management</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Manage student transfers and generate Transfer Certificates</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Transfer Requests</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{totalTransfers}</p>
                </div>
                <FileText className="w-12 h-12 text-blue-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">TC Generated</p>
                  <p className="text-3xl font-bold text-green-600 mt-2">{tcGenerated}</p>
                </div>
                <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Pending TC</p>
                  <p className="text-3xl font-bold text-yellow-600 mt-2">{pendingTC}</p>
                </div>
                <AlertCircle className="w-12 h-12 text-yellow-500 opacity-20" />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => {
                  setActiveTab('requests');
                  setCurrentPage(1);
                }}
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'requests'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Transfer Requests
              </button>
              <button
                onClick={() => {
                  setActiveTab('generated');
                  setCurrentPage(1);
                }}
                className={`flex-1 py-4 px-6 text-center font-medium ${
                  activeTab === 'generated'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                TC Generated
              </button>
            </div>

            {/* Tab Content - Transfer Requests */}
            {activeTab === 'requests' && (
              <div className="p-6">
                {/* Filter Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  {/* Search */}
                  <div className="relative sm:col-span-2 lg:col-span-1">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* Class Filter */}
                  <select
                    value={classFilter}
                    onChange={(e) => {
                      setClassFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {classes.map(c => (
                      <option key={c} value={c}>{c === 'All' ? 'All Class' : `Class ${c}`}</option>
                    ))}
                  </select>

                  {/* Section Filter */}
                  <select
                    value={sectionFilter}
                    onChange={(e) => {
                      setSectionFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {sections.map(s => (
                      <option key={s} value={s}>{s === 'All' ? 'All Section' : `Section ${s}`}</option>
                    ))}
                  </select>
                </div>

                {/* Transfer Requests Table */}
                <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                      <tr>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Adm No</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden sm:table-cell">Student Name</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Class</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden md:table-cell">Father Name</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden lg:table-cell whitespace-nowrap">Contact</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden lg:table-cell whitespace-nowrap">Req Date</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden xl:table-cell">Reason</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Status</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedRequests.map(transfer => (
                        <tr key={transfer.id} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium whitespace-nowrap text-xs sm:text-sm">{transfer.admissionNo}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 hidden sm:table-cell">{transfer.name}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 whitespace-nowrap">{transfer.class}-{transfer.section}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden md:table-cell">{transfer.fatherName}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden lg:table-cell text-xs">{transfer.contactNumber}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden lg:table-cell whitespace-nowrap text-xs">{new Date(transfer.transferRequestDate).toLocaleDateString('en-IN', {month: 'short', day: 'numeric'})}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden xl:table-cell max-w-xs truncate text-xs">{transfer.reason}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                              transfer.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {transfer.status.slice(0, 3)}
                            </span>
                          </td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleGenerateTC(transfer)}
                                disabled={transfer.status === 'TC Generated'}
                                className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                                  transfer.status === 'TC Generated'
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                                }`}
                                title="Generate TC"
                              >
                                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button
                                onClick={() => handleViewDetails(transfer)}
                                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {paginatedRequests.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No transfer requests found</p>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 sm:mt-6 gap-3">
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Page {currentPage} of {totalPages} • Total: {filteredRequests.length} records
                    </p>
                    <div className="flex gap-1 sm:gap-2 flex-wrap">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-1.5 sm:p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg transition-colors ${
                            currentPage === i + 1
                              ? 'bg-blue-500 text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-1.5 sm:p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab Content - TC Generated */}
            {activeTab === 'generated' && (
              <div className="p-4 sm:p-6">
                <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                      <tr>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Adm No</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden sm:table-cell">Student Name</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Class</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">TC No</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden md:table-cell whitespace-nowrap">Transfer Date</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden lg:table-cell">Destination School</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 hidden lg:table-cell whitespace-nowrap">Gen Date</th>
                        <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-700 whitespace-nowrap">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedTcGenerated.map(transfer => (
                        <tr key={transfer.id} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium whitespace-nowrap text-xs sm:text-sm">{transfer.admissionNo}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 hidden sm:table-cell">{transfer.name}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 whitespace-nowrap">{transfer.class}-{transfer.section}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium whitespace-nowrap text-xs sm:text-sm">{transfer.tcNumber}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden md:table-cell whitespace-nowrap text-xs">{new Date(transfer.transferDate).toLocaleDateString('en-IN', {month: 'short', day: 'numeric'})}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden lg:table-cell max-w-xs truncate text-xs">{transfer.destinationSchool}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3 text-gray-600 hidden lg:table-cell whitespace-nowrap text-xs">{new Date(transfer.generatedOn).toLocaleDateString('en-IN', {month: 'short', day: 'numeric'})}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-3">
                            <div className="flex gap-1">
                              <button
                                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                                title="Print TC"
                              >
                                <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button
                                onClick={() => handleViewDetails(transfer)}
                                className="p-1.5 sm:p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                                title="View"
                              >
                                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {paginatedTcGenerated.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No TC records found</p>
                  </div>
                )}

                {/* Pagination */}
                {totalPagesTc > 1 && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 sm:mt-6 gap-3">
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Page {currentPage} of {totalPagesTc} • Total: {tcGeneratedRecords.length} records
                    </p>
                    <div className="flex gap-1 sm:gap-2 flex-wrap">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-1.5 sm:p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {Array.from({ length: totalPagesTc }).map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg transition-colors ${
                            currentPage === i + 1
                              ? 'bg-blue-500 text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPagesTc))}
                        disabled={currentPage === totalPagesTc}
                        className="p-1.5 sm:p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Student Details Drawer */}
          {showDrawer && selectedStudent && (
            <StudentDetailsDrawer
              student={selectedStudent}
              onClose={() => setShowDrawer(false)}
            />
          )}

          {/* Generate TC Modal */}
          {showGenerateTCModal && selectedTransfer && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
              <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800">Generate Transfer Certificate</h2>
                  <button
                    onClick={handleCloseTCModal}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                  >
                    <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-4 sm:p-6 space-y-4">
                  {/* Student Details - Read Only */}
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <h3 className="text-xs sm:text-sm font-bold text-gray-700 mb-3 sm:mb-4">Student Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <label className="text-gray-600">Student Name</label>
                        <p className="font-medium text-gray-800 truncate">{selectedTransfer.name}</p>
                      </div>
                      <div>
                        <label className="text-gray-600">Admission No</label>
                        <p className="font-medium text-gray-800">{selectedTransfer.admissionNo}</p>
                      </div>
                      <div>
                        <label className="text-gray-600">Class & Section</label>
                        <p className="font-medium text-gray-800">Class {selectedTransfer.class}-{selectedTransfer.section}</p>
                      </div>
                      <div>
                        <label className="text-gray-600">Date of Birth</label>
                        <p className="font-medium text-gray-800">{new Date(selectedTransfer.dob).toLocaleDateString()}</p>
                      </div>
                      <div className="col-span-1 sm:col-span-2">
                        <label className="text-gray-600">Father Name</label>
                        <p className="font-medium text-gray-800 truncate">{selectedTransfer.fatherName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-3">
                    {/* Transfer Date */}
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Transfer Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={tcForm.transferDate}
                        onChange={(e) => setTcForm({...tcForm, transferDate: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Reason for Transfer */}
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Reason for Transfer <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={tcForm.reason}
                        onChange={(e) => setTcForm({...tcForm, reason: e.target.value})}
                        rows="2"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Destination School */}
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Destination School Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={tcForm.destinationSchool}
                        onChange={(e) => setTcForm({...tcForm, destinationSchool: e.target.value})}
                        placeholder="Enter school name"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Last Attended Date */}
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Last Attended Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={tcForm.lastAttendedDate}
                        onChange={(e) => setTcForm({...tcForm, lastAttendedDate: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Conduct */}
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Conduct
                      </label>
                      <select
                        value={tcForm.conduct}
                        onChange={(e) => setTcForm({...tcForm, conduct: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Excellent">Excellent</option>
                        <option value="Good">Good</option>
                        <option value="Satisfactory">Satisfactory</option>
                      </select>
                    </div>

                    {/* Character Certificate */}
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="characterCert"
                        checked={tcForm.characterCertificate}
                        onChange={(e) => setTcForm({...tcForm, characterCertificate: e.target.checked})}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                      />
                      <label htmlFor="characterCert" className="ml-2 text-xs sm:text-sm font-medium text-gray-700 cursor-pointer">
                        Character Certificate
                      </label>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
                  <button
                    onClick={handleCloseTCModal}
                    className="px-3 sm:px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleGenerateTCSubmit}
                    disabled={loadingTC}
                    className={`px-3 sm:px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors whitespace-nowrap ${
                      loadingTC
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {loadingTC ? 'Generating...' : 'Generate & Download TC'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Student Details Drawer */}
          {showDrawer && selectedStudent && (
            <StudentDetailsDrawer
              student={selectedStudent}
              onClose={() => setShowDrawer(false)}
            />
          )}
        </main>
      </div>
    );
  };
  
  export default Transfer;

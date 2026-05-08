import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  School, Search, Filter, Eye, Edit, MoreVertical,
  CheckCircle, XCircle, AlertCircle, Calendar,
  Users, BookOpen, Award, Download, RefreshCw,
  Mail, Phone, MapPin, Building2, TrendingUp,
  ChevronDown, ChevronUp, Clock, Star, AlertTriangle
} from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as graphuraApi from '../../services/api/graphuraApi';

const SchoolsManagement = () => {
  const navigate = useNavigate();
  
  const [schools, setSchools] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterBoard, setFilterBoard] = useState('all');
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  // Mock schools data if none from backend
  const mockSchools = [
    {
      id: 1,
      schoolName: 'Delhi Public School',
      registrationNumber: 'SCH-2023-001',
      email: 'admin@dps.edu',
      phone: '+91 9876543212',
      city: 'Delhi',
      state: 'Delhi',
      establishedYear: 2000,
      board: 'CBSE',
      studentCount: 2500,
      teacherCount: 150,
      status: 'active',
      subscriptionPlan: 'Premium',
      subscriptionValidUntil: '2025-03-31',
      joinedDate: '2023-01-15',
      address: '123 Education District, Delhi'
    },
    {
      id: 2,
      schoolName: 'St. Mary\'s School',
      registrationNumber: 'SCH-2023-002',
      email: 'admin@stmarys.edu',
      phone: '+91 8765432112',
      city: 'Mumbai',
      state: 'Maharashtra',
      establishedYear: 1995,
      board: 'ICSE',
      studentCount: 1800,
      teacherCount: 110,
      status: 'active',
      subscriptionPlan: 'Standard',
      subscriptionValidUntil: '2025-02-28',
      joinedDate: '2023-02-20',
      address: '45 Church Road, Mumbai'
    },
    {
      id: 3,
      schoolName: 'Green Valley School',
      registrationNumber: 'SCH-2023-003',
      email: 'info@greenvalley.edu',
      phone: '+91 7654321098',
      city: 'Bangalore',
      state: 'Karnataka',
      establishedYear: 2005,
      board: 'State Board',
      studentCount: 1200,
      teacherCount: 85,
      status: 'inactive',
      subscriptionPlan: 'Basic',
      subscriptionValidUntil: '2024-12-31',
      joinedDate: '2023-03-10',
      address: '78 Green Valley, Bangalore'
    }
  ];

  const fetchSchoolsData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true);
    else setIsLoading(true);
    
    setError(null);
    try {
      const response = await graphuraApi.fetchAllOrganizations({});
      // The API returns { data: { organizations: [...] } }
      const orgs = response.data?.data?.organizations || [];
      
      const mappedSchools = orgs.map(org => ({
        id: org._id,
        schoolName: org.organizationName || "Unknown",
        registrationNumber: org.organizationId || "N/A",
        email: org.officialEmail || "N/A",
        phone: org.contactNumber || "N/A",
        city: org.address?.city || "N/A",
        state: org.address?.state || "N/A",
        board: org.organizationAcademic?.organizationBoard || "N/A",
        status: org.status || "active",
        joinedDate: org.createdAt || new Date().toISOString(),
        studentCount: org.studentCount || 0,
        teacherCount: org.teacherCount || 0,
        subscriptionPlan: org.subscriptionPlan || "Basic",
        address: org.address ? `${org.address.line1 || ""}, ${org.address.city || ""}` : "N/A"
      }));

      setSchools(mappedSchools);
    } catch (err) {
      console.error("Fetch schools failed:", err);
      setError("Failed to load schools list. Showing cached data if available.");
      toast.error("Network error: Could not fetch latest schools");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchSchoolsData();
  }, [fetchSchoolsData]);

  const handleStatusChange = async () => {
    try {
      const response = await graphuraApi.updateOrganizationStatus(
        selectedSchool._id || selectedSchool.id, 
        newStatus
      );
      
      if (response.data.success) {
        toast.success(`Organization status updated to ${newStatus}`);
        // Locally update the UI
        setSchools(prev => prev.map(s => 
          (s.id === (selectedSchool._id || selectedSchool.id)) ? { ...s, status: newStatus } : s
        ));
        setShowStatusModal(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update organization status');
    }
  };

  const data = (schools && schools.length > 0) ? schools : (isLoading ? [] : mockSchools);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Active</span>;
      case 'inactive':
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center gap-1"><XCircle className="w-3 h-3" /> Inactive</span>;
      case 'suspended':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Suspended</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{status}</span>;
    }
  };

  const getPlanBadge = (plan) => {
    switch(plan) {
      case 'Premium':
        return <span className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs flex items-center gap-1"><Star className="w-3 h-3" /> Premium</span>;
      case 'Standard':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Standard</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">Basic</span>;
    }
  };

  const filteredSchools = data.filter(school => {
    const matchesSearch = school.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          school.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || school.status === filterStatus;
    const matchesBoard = filterBoard === 'all' || school.board === filterBoard;
    return matchesSearch && matchesStatus && matchesBoard;
  });

  const boards = [...new Set(data.map(s => s.board))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Schools Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all registered schools on the platform</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => fetchSchoolsData(true)}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Schools</span>
            <School className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{data.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Active Schools</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-green-600">{data.filter(s => s.status === 'active').length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Students</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-blue-600">{data.reduce((sum, s) => sum + (s.studentCount || 0), 0).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Premium Schools</span>
            <Star className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">{data.filter(s => s.subscriptionPlan === 'Premium').length}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by school name, city, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
          <select
            value={filterBoard}
            onChange={(e) => setFilterBoard(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Boards</option>
            {boards.map(board => <option key={board} value={board}>{board}</option>)}
          </select>
        </div>
      </div>

      {/* Schools Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">School</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Location</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Students</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Plan</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Joined</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSchools.map((school) => (
                <tr key={school.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <div>
                      <p className="font-medium text-gray-800">{school.schoolName}</p>
                      <p className="text-xs text-gray-500">{school.board}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="w-3 h-3" />
                      {school.city}, {school.state}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {school.studentCount?.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-5 py-3">{getPlanBadge(school.subscriptionPlan)}</td>
                  <td className="px-5 py-3">{getStatusBadge(school.status)}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(school.joinedDate), 'dd MMM yyyy')}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/graphura-admin/school-details/${school.id}`)}
                        className="p-1 text-indigo-600 hover:bg-indigo-50 rounded"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedSchool(school);
                          setNewStatus(school.status);
                          setShowStatusModal(true);
                        }}
                        className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                        title="Change Status"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredSchools.length === 0 && (
          <div className="text-center py-12">
            <School className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No schools found</p>
          </div>
        )}
      </div>

      {/* Status Change Modal */}
      {showStatusModal && selectedSchool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowStatusModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Change School Status</h3>
              <p className="text-sm text-gray-600 mb-4">Update status for {selectedSchool.schoolName}</p>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 mb-4"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStatusChange}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchoolsManagement;
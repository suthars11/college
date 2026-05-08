import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import OrganizationDetailsModal from '../../components/GraphuraAdmin/Organizationdetailsmodal';
import {
  School, CheckCircle, XCircle, Eye, Search,
  Mail, Phone, MapPin, Calendar,
  ChevronDown, ChevronUp, Download, RefreshCw,
  Clock, AlertCircle, Star
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import {
  fetchOrganizationRequests,
  approveOrganizationRequest,
  rejectOrganizationRequest,
  fetchOrganizationRequestStats
} from '../../services/api/graphuraApi';

const SchoolRequests = () => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0, pending: 0, approved: 0, rejected: 0
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPlan, setFilterPlan] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [localRequests, setLocalRequests] = useState([]);
  const [selectedRequests, setSelectedRequests] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const [requestsRes, statsRes] = await Promise.all([
        fetchOrganizationRequests({ page: 1, limit: 50 }),
        fetchOrganizationRequestStats()
      ]);
      console.log(requestsRes.data.data.requests);
      console.log(statsRes.data.data.statusBreakdown);

      setLocalRequests(requestsRes.data.data.requests);
      const breakdown = statsRes.data.data.statusBreakdown;
      setStats({
        ...breakdown,
        total: (breakdown.pending || 0) + (breakdown.approved || 0) + (breakdown.rejected || 0)
      });
    } catch (error) {
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (request) => {
    try {
      await approveOrganizationRequest(request._id);
      toast.success(`${request.organizationName} approved successfully!`);
      setLocalRequests(prev =>
        prev.map(req => req._id === request._id ? { ...req, status: 'approved' } : req)
      );
    } catch (error) {
      toast.error('Failed to approve request');
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    try {
      await rejectOrganizationRequest(selectedRequest._id, rejectReason);
      toast.success(`${selectedRequest.organizationName} rejected`);
      setLocalRequests(prev =>
        prev.map(req => req._id === selectedRequest._id
          ? { ...req, status: 'rejected', rejectionReason: rejectReason } : req)
      );
      setShowRejectModal(false);
      setRejectReason('');
      setSelectedRequest(null);
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const handleOpenReject = (request) => {
    setSelectedRequest(request);
    setShowRejectModal(true);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const exportData = filteredRequests.map(req => ({
        'School Name': req.schoolName,
        'Registration Number': req.registrationNumber,
        'Email': req.email,
        'Phone': req.phone,
        'City': req.city,
        'State': req.state,
        'Board': req.board,
        'Status': req.status,
        'Subscription Plan': req.subscriptionPlan,
        'Students': req.studentCount,
        'Teachers': req.teacherCount,
        'Submitted Date': format(new Date(req.createdAt), 'PPP')
      }));

      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'School Requests');
      XLSX.writeFile(workbook, `school_requests_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
      toast.success('Export completed successfully!');
    } catch (error) {
      toast.error('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadRequests();
      toast.success('Data refreshed!');
    } catch (error) {
      toast.error('Failed to refresh');
    } finally {
      setRefreshing(false);
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRequests([]);
    } else {
      setSelectedRequests(filteredRequests.map(r => r.id));
    }
    setSelectAll(!selectAll);
  };

  const handleBulkApprove = async () => {
    for (const id of selectedRequests) {
      const request = localRequests.find(r => r.id === id);
      if (request && request.status === 'pending') {
        await handleApprove(request);
      }
    }
    setSelectedRequests([]);
    setSelectAll(false);
    toast.success(`${selectedRequests.length} requests approved`);
  };

  const getPlanBadge = (plan) => {
    switch (plan) {
      case 'Premium':
        return <span className="px-2 py-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-xs flex items-center gap-1"><Star className="w-3 h-3" /> Premium</span>;
      case 'Standard':
        return <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">Standard</span>;
      default:
        return <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">Basic</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      case 'approved':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Approved</span>;
      case 'rejected':
      case 'deactivated':
        return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1"><XCircle className="w-3 h-3" /> Deactivated</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{status}</span>;
    }
  };

  const filteredRequests = localRequests.filter(request => {
    const matchesSearch =
      request.organizationName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.officialEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.city?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">School Registration Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Review and manage school registration applications</p>
        </div>
        <div className="flex gap-2">
          {selectedRequests.length > 0 && (
            <button
              onClick={handleBulkApprove}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Approve Selected ({selectedRequests.length})
            </button>
          )}
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {exporting ? 'Exporting...' : 'Export'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Requests</span>
            <School className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-xs text-gray-500 mt-1">All time requests</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Pending</span>
            <Clock className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-xs text-gray-500 mt-1">Awaiting review</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Approved</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
          <p className="text-xs text-gray-500 mt-1">Successfully onboarded</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Deactivated</span>
            <XCircle className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
          <p className="text-xs text-gray-500 mt-1">Declined applications</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Premium Requests</span>
            <Star className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-yellow-600">{stats.premium}</p>
          <p className="text-xs text-gray-500 mt-1">Premium plan selected</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by school name, email, or city..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="deactivated">Deactivated</option>
          </select>
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Plans</option>
            <option value="Premium">Premium</option>
            <option value="Standard">Standard</option>
            <option value="Basic">Basic</option>
          </select>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <motion.div
            key={request._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all ${selectedRequests.includes(request._id) ? 'border-indigo-300 ring-2 ring-indigo-200' : 'border-gray-100'
              } hover:shadow-md`}
          >
            <div className="p-5">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={selectedRequests.includes(request._id)}
                      onChange={() => {
                        if (selectedRequests.includes(request._id)) {
                          setSelectedRequests(selectedRequests.filter(id => id !== request._id));
                        } else {
                          setSelectedRequests([...selectedRequests, request._id]);
                        }
                      }}
                      className="mt-2 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                    />

                    {/* School Icon */}
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                      <School className="w-6 h-6 text-indigo-600" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">{request.organizationName}</h3>
                        {getStatusBadge(request.status)}
                        {getPlanBadge(request.subscriptionPlan)}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-4 h-4 text-gray-400" />
                          {request.officialEmail}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4 text-gray-400" />
                          {request.contactNumber}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          {request.city}, {request.state}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          Applied: {format(new Date(request.createdAt), 'dd MMM yyyy')}
                        </div>
                      </div>

                      {/* Expandable Details */}
                      {expandedId === request._id && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-3">School Details</h4>
                              <div className="space-y-2 text-sm">
                                <p><span className="text-gray-500">Registration No:</span> {request.registrationNumber}</p>
                                <p><span className="text-gray-500">Established:</span> {request.yearEstablished}</p>
                                <p><span className="text-gray-500">Type:</span> {request.organizationType}</p>
                                <p><span className="text-gray-500">Branches:</span> {request.numberOfBranches}</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-3">SuperAdmin(HQ) Details</h4>
                              <div className="space-y-2 text-sm">
                                <p><span className="text-gray-500">Name:</span> {request.adminName}</p>
                                <p><span className="text-gray-500">Email:</span> {request.adminEmail}</p>
                                <p><span className="text-gray-500">Phone:</span> {request.adminPhone}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setExpandedId(expandedId === request._id ? null : request._id)}
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                    title={expandedId === request._id ? "Show Less" : "View More"}
                  >
                    {expandedId === request._id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => { setSelectedRequest(request); setShowDetailsModal(true); }}
                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Full Details"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  {request.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(request)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          setSelectedRequest(request);
                          setShowRejectModal(true);
                        }}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Deactivate
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <School className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No school requests found</p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedRequest && (
          <OrganizationDetailsModal
            request={selectedRequest}
            onClose={() => { setShowDetailsModal(false); setSelectedRequest(null); }}
            onApprove={handleApprove}
            onReject={handleOpenReject}
          />
        )}
      </AnimatePresence>

      {/* Reject Modal */}
      {createPortal(
        <AnimatePresence>
          {showRejectModal && selectedRequest && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowRejectModal(false)}>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">Reject School Request</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Are you sure you want to reject <span className="font-medium">{selectedRequest?.organizationName}</span>'s registration request?
                  </p>
                  <textarea
                    rows="3"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Please provide a reason for rejection..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 mb-4"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowRejectModal(false);
                        setRejectReason('');
                      }}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleReject}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Reject Request
                    </button>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Deactivate School Request</h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Are you sure you want to deactivate <span className="font-medium">{selectedRequest?.organizationName}</span>'s registration request?
                </p>
                <textarea
                  rows="3"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Please provide a reason for deactivation..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 mb-4"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowRejectModal(false);
                      setRejectReason('');
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Deactivate Request
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
      {/* Loading State */}
      {(loading || refreshing) && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-indigo-500" />
          <span className="text-sm text-gray-600">Loading requests...</span>
        </div>
      )}
    </div>
  );
};

export default SchoolRequests;
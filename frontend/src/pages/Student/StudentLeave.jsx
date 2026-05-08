import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Calendar, Clock, CheckCircle, XCircle, AlertCircle, 
  TrendingUp, TrendingDown, Activity, PieChart, BarChart,
  Download, Filter, Eye, Info, Bell,
  Award, Target, Zap, Sparkles, Star, Trophy, Heart,
  User, BookOpen, Users, ArrowRight, RefreshCw,
  FileText, Loader2, Grid3x3, List, LayoutGrid,
  CalendarDays, ChevronLeft, ChevronRight, Maximize2,
  Plus, Trash2, Edit2, Send, Paperclip, X
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import {
  fetchStudentProfile,
  fetchLeaveHistory,
  submitLeaveApplication
} from '../../features/student/studentSlice';

const StudentLeave = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { profile, leaveHistory, loading } = useSelector((state) => state.student);
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    type: 'sick',
    startDate: '',
    endDate: '',
    reason: '',
    attachment: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch profile and leave history on mount
  useEffect(() => {
    if (!profile) {
      dispatch(fetchStudentProfile());
    }
    dispatch(fetchLeaveHistory());
  }, [dispatch, profile]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'attachment') {
      setLeaveForm({ ...leaveForm, attachment: files[0] });
    } else {
      setLeaveForm({ ...leaveForm, [name]: value });
    }
  };

  const handleSubmitLeave = async (e) => {
    e.preventDefault();
    if (!leaveForm.startDate || !leaveForm.endDate || !leaveForm.reason) {
      toast.error('Please fill in all required fields');
      return;
    }
    const start = new Date(leaveForm.startDate);
    const end = new Date(leaveForm.endDate);
    if (start > end) {
      toast.error('End date must be after start date');
      return;
    }

    setIsSubmitting(true);
    try {
      // Prepare FormData if attachment is present
      let formData;
      if (leaveForm.attachment) {
        formData = new FormData();
        formData.append('type', leaveForm.type);
        formData.append('startDate', leaveForm.startDate);
        formData.append('endDate', leaveForm.endDate);
        formData.append('reason', leaveForm.reason);
        formData.append('attachment', leaveForm.attachment);
      } else {
        formData = {
          type: leaveForm.type,
          startDate: leaveForm.startDate,
          endDate: leaveForm.endDate,
          reason: leaveForm.reason
        };
      }
      
      await dispatch(submitLeaveApplication(formData)).unwrap();
      toast.success('Leave application submitted successfully! Parents and class teacher will be notified.');
      setShowLeaveForm(false);
      setLeaveForm({
        type: 'sick',
        startDate: '',
        endDate: '',
        reason: '',
        attachment: null
      });
    } catch (err) {
      toast.error(err.message || 'Failed to submit leave application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" /> Approved</span>;
      case 'rejected':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" /> Rejected</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" /> Pending</span>;
    }
  };

  // Calculate totals from real data
  const totalLeavesTaken = leaveHistory?.filter(l => l.status === 'approved').reduce((sum, l) => {
    const start = new Date(l.startDate);
    const end = new Date(l.endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return sum + days;
  }, 0) || 0;
  const pendingCount = leaveHistory?.filter(l => l.status === 'pending').length || 0;
  const approvedCount = leaveHistory?.filter(l => l.status === 'approved').length || 0;

  if (loading.profile && !profile) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="ml-2 text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Leave Management</h1>
          <p className="text-sm text-gray-500 mt-1">Apply for leave and track your requests</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowLeaveForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" /> Apply for Leave
          </button>
        </div>
      </div>

      {/* Class Teacher Info Card */}
      {profile?.classTeacher && (
        <div className="bg-gradient-to-r from-sky-50 to-indigo-50 rounded-2xl p-4 border border-sky-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-100 rounded-lg">
              <User className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Your Class Teacher</p>
              <p className="font-semibold text-gray-800">{profile.classTeacher.name}</p>
              <p className="text-xs text-gray-500">Email: {profile.classTeacher.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Leaves Taken</span>
            <Calendar className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{totalLeavesTaken}</p>
          <p className="text-xs text-gray-500 mt-1">this academic year</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Pending Requests</span>
            <Clock className="w-4 h-4 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{pendingCount}</p>
          <p className="text-xs text-gray-500 mt-1">awaiting approval</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Approved Leaves</span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{approvedCount}</p>
          <p className="text-xs text-gray-500 mt-1">total requests</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Remaining Leaves</span>
            <Zap className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">15</p>
          <p className="text-xs text-gray-500 mt-1">out of 15 total</p>
        </div>
      </div>

      {/* Leave Application Form Modal */}
      {showLeaveForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Apply for Leave</h3>
              <button onClick={() => setShowLeaveForm(false)} className="text-white hover:bg-white/20 rounded-lg p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitLeave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
                <select
                  name="type"
                  value={leaveForm.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="sick">Sick Leave</option>
                  <option value="vacation">Vacation</option>
                  <option value="personal">Personal Leave</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={leaveForm.startDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={leaveForm.endDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                <textarea
                  name="reason"
                  rows="3"
                  value={leaveForm.reason}
                  onChange={handleInputChange}
                  placeholder="Please provide reason for leave..."
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attachment (optional)</label>
                <input
                  type="file"
                  name="attachment"
                  onChange={handleInputChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowLeaveForm(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50">
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Leave History Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Leave History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dates</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied On</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leaveHistory && leaveHistory.length > 0 ? (
                leaveHistory.map(leave => (
                  <tr key={leave.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 text-sm font-medium text-gray-800">{leave.type}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">
                      {format(new Date(leave.startDate), 'dd MMM')} - {format(new Date(leave.endDate), 'dd MMM yyyy')}
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600 max-w-xs truncate" title={leave.reason}>{leave.reason}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(leave.appliedOn), 'dd MMM yyyy')}</td>
                    <td className="px-5 py-3 text-sm">{getStatusBadge(leave.status)}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 max-w-xs truncate">{leave.remarks || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-5 py-8 text-center text-gray-500">
                    No leave applications found. Click "Apply for Leave" to request leave.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tips / Guidelines */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Leave Guidelines</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <ul className="list-disc list-inside space-y-1">
            <li>Submit leave requests at least 3 days in advance</li>
            <li>Emergency leave can be applied with immediate effect</li>
            <li>Medical leave requires a medical certificate for more than 3 days</li>
          </ul>
          <ul className="list-disc list-inside space-y-1">
            <li>You have 15 total leave days per academic year</li>
            <li>Parents and class teacher will be notified of your leave status</li>
            <li>Contact the office for any urgent queries</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StudentLeave;
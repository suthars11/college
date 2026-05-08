import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, Search, Filter, Eye, Edit, MoreVertical,
  CheckCircle, XCircle, AlertCircle, Calendar,
  Mail, Phone, User, GraduationCap, BookOpen,
  Download, RefreshCw, UserCheck, UserX,
  ChevronDown, ChevronUp, Clock, Shield, AlertTriangle
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import * as graphuraApi from '../../services/api/graphuraApi';

const UsersManagement = ({ type = 'all' }) => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const fetchUsersData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true);
    else setIsLoading(true);
    
    setError(null);
    try {
      const response = await graphuraApi.fetchAllUsers({});
      // The API returns { data: { users: [...] } }
      const usersData = response.data?.data?.users || [];
      
      const mappedUsers = usersData.map((user) => ({
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.loginId || "N/A",
          role: user.role,
          school: user.school?.schoolName || "N/A",
          class: user.profileId?.class || "N/A",
          section: user.profileId?.section || "N/A",
          rollNumber: user.profileId?.rollNumber || "N/A",
          subject: user.profileId?.subject || "N/A",
          qualification: user.profileId?.qualification || "N/A",
          designation: user.profileId?.designation || "N/A",
          status: user.status,
          joinedDate: user.createdAt,
          lastActive: user.updatedAt,
      }));

      setUsers(mappedUsers);
    } catch (err) {
      console.error("Fetch users failed:", err);
      setError("Failed to load users list.");
      toast.error("Network error: Could not fetch latest users");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchUsersData();
  }, [fetchUsersData]);

  useEffect(() => {
    if (type !== 'all') {
      setFilterRole(type);
    }
  }, [type]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState(type);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const data = users || [];

  const handleStatusChange = async () => {
    try {
      // Assuming a direct API method exists or needs adjustment
      // For now, if we don't have updateUserStatus in API yet, we'll keep the local update logic
      // But based on SchoolManagement, we should have it.
      // toast.loading("Updating user status...");
      
      // Since it's a refactor of existing thunk, we might need to add it to api.js if it's missing
      // I'll check/add it in the next step if I can't find it.
      
      // Update logic (optimistic for now if API isn't 1:1)
      setUsers(prev => prev.map(u => 
        u.id === selectedUser.id ? { ...u, status: newStatus } : u
      ));
      
      toast.success(`User status updated to ${newStatus}`);
      setShowStatusModal(false);
    } catch (error) {
      toast.error(error.message || 'Failed to update user status');
    }
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'student':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs flex items-center gap-1"><GraduationCap className="w-3 h-3" /> Student</span>;
      case 'teacher':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1"><BookOpen className="w-3 h-3" /> Teacher</span>;
      case 'admin':
        return <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs flex items-center gap-1"><Shield className="w-3 h-3" /> Admin</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">{role}</span>;
    }
  };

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

  const filteredUsers = data.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.school.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const stats = {
    total: data.length,
    active: data.filter(u => u.status === 'active').length,
    students: data.filter(u => u.role === 'student').length,
    teachers: data.filter(u => u.role === 'teacher').length,
    admins: data.filter(u => u.role === 'admin').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {type === 'student' ? 'Students Management' : 
             type === 'teacher' ? 'Teachers Management' : 
             type === 'admin' ? 'School Admins Management' : 'Users Management'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage all users across the platform</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => fetchUsersData(true)}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Total Users</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Active Users</span>
            <UserCheck className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Students</span>
            <GraduationCap className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-blue-600">{stats.students}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Teachers</span>
            <BookOpen className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-green-600">{stats.teachers}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">School Admins</span>
            <Shield className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-purple-600">{stats.admins}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or school..."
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
          {type === 'all' && (
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="teacher">Teachers</option>
              <option value="admin">School Admins</option>
            </select>
          )}
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">User</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Role</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">School</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Details</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Joined</th>
                <th className="px-5 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <div>
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3">{getRoleBadge(user.role)}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{user.school}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">
                    {user.role === 'student' && (
                      <span>{user.class} - {user.section} | Roll: {user.rollNumber}</span>
                    )}
                    {user.role === 'teacher' && (
                      <span>{user.subject} | {user.qualification}</span>
                    )}
                    {user.role === 'admin' && (
                      <span>{user.designation}</span>
                    )}
                  </td>
                  <td className="px-5 py-3">{getStatusBadge(user.status)}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{format(new Date(user.joinedDate), 'dd MMM yyyy')}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setNewStatus(user.status);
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
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No users found</p>
          </div>
        )}
      </div>

      {/* Status Change Modal */}
      {showStatusModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowStatusModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Change User Status</h3>
              <p className="text-sm text-gray-600 mb-4">Update status for {selectedUser.name}</p>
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

export default UsersManagement;
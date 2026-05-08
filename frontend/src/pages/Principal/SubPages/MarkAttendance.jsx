import React, { useState, useMemo } from 'react';
import { Save, Search, AlertCircle, Check } from 'lucide-react';

// Dummy staff data
const DUMMY_STAFF = [
  { id: 1, name: 'Rajesh Kumar', role: 'Teacher', contact: '9876543210', department: 'Science' },
  { id: 2, name: 'Priya Sharma', role: 'Teacher', contact: '9876543211', department: 'English' },
  { id: 3, name: 'Amit Patel', role: 'Teacher', contact: '9876543212', department: 'Mathematics' },
  { id: 4, name: 'Deepa Singh', role: 'Teacher', contact: '9876543213', department: 'Hindi' },
  { id: 5, name: 'Vikram Desai', role: 'Teacher', contact: '9876543214', department: 'Science' },
  { id: 6, name: 'Anjali Verma', role: 'Teacher', contact: '9876543215', department: 'Sanskrit' },
  { id: 7, name: 'Suresh Nair', role: 'Teacher', contact: '9876543216', department: 'PE' },
  { id: 8, name: 'Fatima Khan', role: 'Teacher', contact: '9876543217', department: 'Art' },
  { id: 9, name: 'Arjun Gupta', role: 'Teacher', contact: '9876543218', department: 'Social Studies' },
  { id: 10, name: 'Neha Malhotra', role: 'Teacher', contact: '9876543219', department: 'Computer Science' },
  { id: 11, name: 'Ramesh Kumar', role: 'Accountant', contact: '9876543220' },
  { id: 12, name: 'Meera Reddy', role: 'Accountant', contact: '9876543221' },
  { id: 13, name: 'Vikrant Shah', role: 'Accountant', contact: '9876543222' },
  { id: 14, name: 'Sarah Khan', role: 'Front Office', contact: '9876543223' },
  { id: 15, name: 'Ravi Patel', role: 'Front Office', contact: '9876543224' },
  { id: 16, name: 'Divya Singh', role: 'Front Office', contact: '9876543225' },
  { id: 17, name: 'Mohan Sharma', role: 'Administration', contact: '9876543226' },
  { id: 18, name: 'Kavya Nair', role: 'Administration', contact: '9876543227' },
  { id: 19, name: 'Sanjay Desai', role: 'Administration', contact: '9876543228' },
  { id: 20, name: 'Rupesh Verma', role: 'Administration', contact: '9876543229' },
];

// Initial attendance states (dummy)
const getDummyAttendanceData = () => {
  const data = {};
  DUMMY_STAFF.forEach(staff => {
    const randomStatus = ['P', 'A', 'L', 'Late'][Math.floor(Math.random() * 4)];
    data[staff.id] = {
      status: randomStatus,
      remarks: '',
      saved: false,
    };
  });
  return data;
};

const MarkAttendance = () => {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const [attendanceData, setAttendanceData] = useState(getDummyAttendanceData());
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [hasChanges, setHasChanges] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Check if attendance already marked for selected date (simulate for yesterday)
  const isAlreadyMarked = () => {
    const selected = new Date(selectedDate);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    return selected.toDateString() === yesterday.toDateString();
  };

  // Get filtered staff
  const filteredStaff = useMemo(() => {
    return DUMMY_STAFF.filter(staff => {
      const matchesSearch = staff.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === 'All' || staff.role === roleFilter;
      const matchesStatus = statusFilter === 'All' || attendanceData[staff.id]?.status === (statusFilter === 'Present' ? 'P' : statusFilter === 'Absent' ? 'A' : statusFilter === 'Leave' ? 'L' : 'Late');
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [searchQuery, roleFilter, statusFilter, attendanceData]);

  // Calculate summary stats
  const stats = useMemo(() => {
    const total = DUMMY_STAFF.length;
    const present = Object.values(attendanceData).filter(a => a.status === 'P').length;
    const absent = Object.values(attendanceData).filter(a => a.status === 'A').length;
    const onLeave = Object.values(attendanceData).filter(a => a.status === 'L').length;
    return { total, present, absent, onLeave };
  }, [attendanceData]);

  // Handle status change
  const handleStatusChange = (staffId, newStatus) => {
    setAttendanceData(prev => ({
      ...prev,
      [staffId]: { ...prev[staffId], status: newStatus, saved: false }
    }));
    setHasChanges(true);
  };

  // Handle remarks change
  const handleRemarksChange = (staffId, remarks) => {
    setAttendanceData(prev => ({
      ...prev,
      [staffId]: { ...prev[staffId], remarks, saved: false }
    }));
    setHasChanges(true);
  };

  // Handle save attendance
  const handleSaveAttendance = async () => {
    setLoadingSave(true);
    
    // TODO: POST /api/principal/attendance/staff?school_id=
    setTimeout(() => {
      const newAttendanceData = { ...attendanceData };
      Object.keys(newAttendanceData).forEach(key => {
        newAttendanceData[key].saved = true;
      });
      setAttendanceData(newAttendanceData);
      setLoadingSave(false);
      setHasChanges(false);

      const date = new Date(selectedDate);
      const formattedDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      setToastMessage(`Attendance saved for ${formattedDate}. ${stats.present} Present, ${stats.absent} Absent, ${stats.onLeave} On Leave`);
      setTimeout(() => setToastMessage(''), 4000);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'P': return { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' };
      case 'A': return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' };
      case 'L': return { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' };
      case 'Late': return { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' };
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'P': return 'Present';
      case 'A': return 'Absent';
      case 'L': return 'Leave';
      case 'Late': return 'Late';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mark Staff Attendance</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Mark daily attendance for all staff members</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSaveAttendance}
              disabled={!hasChanges || loadingSave}
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition-colors ${
                hasChanges && !loadingSave
                  ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              <Save className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">{loadingSave ? 'Saving...' : 'Save Attendance'}</span>
            </button>
          </div>
        </div>

        {/* Already Marked Banner */}
        {isAlreadyMarked() && (
          <div className="flex items-center gap-3 p-4 mb-6 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
            <p className="text-sm text-yellow-800">
              <span className="font-semibold">Attendance already marked for this date.</span> You can still make changes.
            </p>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 font-medium">Total Staff</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 font-medium">Present Today</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">{stats.present}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 font-medium">Absent Today</p>
            <p className="text-2xl sm:text-3xl font-bold text-red-600 mt-2">{stats.absent}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-600 font-medium">On Leave Today</p>
            <p className="text-2xl sm:text-3xl font-bold text-yellow-600 mt-2">{stats.onLeave}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by staff name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Roles</option>
              <option value="Teacher">Teacher</option>
              <option value="Accountant">Accountant</option>
              <option value="Front Office">Front Office</option>
              <option value="Administration">Administration</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Leave">On Leave</option>
              <option value="Late">Late</option>
            </select>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700">Staff Name</th>
                <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700">Role</th>
                <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700 hidden sm:table-cell">Contact</th>
                <th className="px-3 sm:px-4 py-3 text-center font-semibold text-gray-700">Status</th>
                <th className="px-3 sm:px-4 py-3 text-left font-semibold text-gray-700 hidden md:table-cell">Remarks</th>
                <th className="px-3 sm:px-4 py-3 text-center font-semibold text-gray-700 hidden lg:table-cell">Saved</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map(staff => {
                const attendance = attendanceData[staff.id];
                const colors = getStatusColor(attendance.status);
                return (
                  <tr key={staff.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-3 sm:px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{staff.name}</p>
                        <p className="text-xs text-gray-500 sm:hidden">{staff.role}</p>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3 hidden sm:table-cell">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                        {staff.role}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-gray-600 hidden sm:table-cell">{staff.contact}</td>
                    <td className="px-3 sm:px-4 py-3">
                      <div className="flex flex-wrap gap-1 justify-center">
                        {['P', 'A', 'L', 'Late'].map(status => (
                          <button
                            key={status}
                            onClick={() => handleStatusChange(staff.id, status)}
                            className={`px-2 py-1 text-xs font-semibold rounded border-2 cursor-pointer transition-all ${
                              attendance.status === status
                                ? `${colors.bg} ${colors.text} ${colors.border}`
                                : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
                            }`}
                          >
                            {status === 'P' ? 'P' : status === 'A' ? 'A' : status === 'L' ? 'L' : 'Late'}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3 hidden md:table-cell">
                      {(attendance.status === 'A' || attendance.status === 'Late') && (
                        <input
                          type="text"
                          placeholder="Add remarks..."
                          value={attendance.remarks}
                          onChange={(e) => handleRemarksChange(staff.id, e.target.value)}
                          className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      )}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center hidden lg:table-cell">
                      {attendance.saved && (
                        <div className="flex items-center justify-center gap-1">
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-green-600 font-semibold">Saved</span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredStaff.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-500">No staff found matching your criteria</p>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleSaveAttendance}
            disabled={!hasChanges || loadingSave}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-white transition-colors ${
              hasChanges && !loadingSave
                ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            <Save className="w-5 h-5" />
            {loadingSave ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium z-50">
            {toastMessage}
          </div>
        )}
      </main>
    </div>
  );
};

export default MarkAttendance;

import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Clock3,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  UserCheck,
} from 'lucide-react';
import Card from '../../components/teacher/Card';

const Leave = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const requests = [
    {
      id: 'SL-2026-011',
      studentName: 'Aarav Sharma',
      className: 'Grade 10-A',
      leaveType: 'Medical Leave',
      range: '10 Mar 2026 - 11 Mar 2026',
      days: 2,
      reason: 'Fever and doctor-advised rest',
      status: 'Approved',
      appliedOn: '03 Mar 2026',
      guardian: 'Mr. Rajesh Sharma',
    },
    {
      id: 'SL-2026-008',
      studentName: 'Priya Nair',
      className: 'Grade 9-B',
      leaveType: 'Personal Leave',
      range: '24 Feb 2026 - 24 Feb 2026',
      days: 1,
      reason: 'Family travel',
      status: 'Approved',
      appliedOn: '23 Feb 2026',
      guardian: 'Mrs. Lakshmi Nair',
    },
    {
      id: 'SL-2026-004',
      studentName: 'Kabir Verma',
      className: 'Grade 11-C',
      leaveType: 'Medical Leave',
      range: '27 Jan 2026 - 29 Jan 2026',
      days: 3,
      reason: 'Viral infection recovery',
      status: 'Pending',
      appliedOn: '15 Jan 2026',
      guardian: 'Mrs. Anjali Verma',
    },
    {
      id: 'SL-2025-093',
      studentName: 'Neha Khan',
      className: 'Grade 8-A',
      leaveType: 'Personal Leave',
      range: '16 Dec 2025 - 17 Dec 2025',
      days: 2,
      reason: 'Non-urgent outstation trip',
      status: 'Rejected',
      appliedOn: '08 Dec 2025',
      guardian: 'Mr. Imran Khan',
    },
    {
      id: 'SL-2026-014',
      studentName: 'Riya Das',
      className: 'Grade 10-B',
      leaveType: 'Medical Leave',
      range: '14 Mar 2026 - 15 Mar 2026',
      days: 2,
      reason: 'Dental procedure and recovery',
      status: 'Pending',
      appliedOn: '13 Mar 2026',
      guardian: 'Mrs. Sushmita Das',
    },
  ];

  const pendingRequests = useMemo(() => requests.filter((item) => item.status === 'Pending').length, [requests]);
  const approvedRequests = useMemo(() => requests.filter((item) => item.status === 'Approved').length, [requests]);
  const rejectedRequests = useMemo(() => requests.filter((item) => item.status === 'Rejected').length, [requests]);
  const totalLeaveDays = useMemo(() => requests.reduce((acc, item) => acc + item.days, 0), [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      const statusMatch = statusFilter === 'all' || item.status.toLowerCase() === statusFilter;
      const searchMatch =
        searchTerm.trim() === '' ||
        item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());
      return statusMatch && searchMatch;
    });
  }, [requests, searchTerm, statusFilter]);

  const getStatusTone = (status) => {
    if (status === 'Approved') return 'bg-emerald-100 text-emerald-700';
    if (status === 'Pending') return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Leave Management</h1>
          <p className="mt-1 text-gray-500">Review, approve, or reject student leave applications.</p>
        </div>
        <div className="inline-flex items-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700">
          <UserCheck className="mr-2 h-4 w-4" />
          Class Teacher Approval Desk
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <div className="p-5">
            <p className="text-sm text-gray-500">Total Leave Days</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{totalLeaveDays}</p>
            <div className="mt-3 inline-flex items-center rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
              <CalendarDays className="mr-1.5 h-3.5 w-3.5" />
              Current records
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-5">
            <p className="text-sm text-gray-500">Pending Requests</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{pendingRequests}</p>
            <div className="mt-3 inline-flex items-center rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
              <Clock3 className="mr-1.5 h-3.5 w-3.5" />
              Waiting for approval
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-5">
            <p className="text-sm text-gray-500">Approved</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{approvedRequests}</p>
            <div className="mt-3 inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              Processed
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-5">
            <p className="text-sm text-gray-500">Rejected</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{rejectedRequests}</p>
            <div className="mt-3 inline-flex items-center rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
              <XCircle className="mr-1.5 h-3.5 w-3.5" />
              Review reasons
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr,220px,220px]">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by student name, class, or request ID"
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <button className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
              Export Report
            </button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Student Leave Requests</h2>
              <p className="mt-1 text-sm text-gray-500">Review submitted requests and update approval status.</p>
            </div>
            <span className="inline-flex items-center rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gray-600">
              <Briefcase className="mr-1.5 h-3.5 w-3.5" />
              Teacher Records
            </span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Request ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Student</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Dates</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Days</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Applied On</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Reason</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.id}</td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-gray-900">{item.studentName}</p>
                      <p className="text-xs text-gray-500">{item.className} • {item.guardian}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.leaveType}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.range}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.days}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{item.appliedOn}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${getStatusTone(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{item.reason}</td>
                    <td className="px-4 py-3">
                      {item.status === 'Pending' ? (
                        <div className="flex gap-2">
                          <button className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            Approve
                          </button>
                          <button className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-500">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredRequests.length === 0 && (
              <div className="py-8 text-center text-sm text-gray-500">No student leave requests match your filter.</div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Leave;

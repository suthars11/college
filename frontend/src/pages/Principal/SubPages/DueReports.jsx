import React, { useState } from 'react';
import { Download, AlertTriangle, MessageSquare, DollarSign, Eye, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DueReports = () => {
  // TODO: fetch from /api/principal/fees/due?school_id=
  const studentsWithDues = [
    { id: 1, name: 'Ananya Verma', class: '6', section: 'A', fatherName: 'Rajesh Verma', contact: '9876543210', totalFee: 5600, amountPaid: 3600, due: 2000, duesSince: 18, status: 'overdue' },
    { id: 2, name: 'Aditya Singh', class: '6', section: 'A', fatherName: 'Ravi Singh', contact: '9876543211', totalFee: 5600, amountPaid: 2800, due: 2800, duesSince: 32, status: 'critical' },
    { id: 3, name: 'Alisha Nair', class: '6', section: 'A', fatherName: 'Mohan Nair', contact: '9876543212', totalFee: 5600, amountPaid: 0, due: 5600, duesSince: 75, status: 'critical' },
    { id: 4, name: 'Anand Reddy', class: '6', section: 'A', fatherName: 'Krishna Reddy', contact: '9876543213', totalFee: 5600, amountPaid: 0, due: 5600, duesSince: 62, status: 'critical' },
    { id: 5, name: 'Anjali Chopra', class: '6', section: 'A', fatherName: 'Vikram Chopra', contact: '9876543214', totalFee: 5600, amountPaid: 0, due: 5600, duesSince: 45, status: 'overdue' },
    { id: 6, name: 'Abhinav Mishra', class: '6', section: 'A', fatherName: 'Ajay Mishra', contact: '9876543215', totalFee: 5600, amountPaid: 0, due: 5600, duesSince: 28, status: 'overdue' },
  ];

  const [filteredStudents, setFilteredStudents] = useState(studentsWithDues);
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [sectionFilter, setSectionFilter] = useState('');
  const [dueRangeFilter, setDueRangeFilter] = useState('All');
  const [amountRangeFilter, setAmountRangeFilter] = useState('All');
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getDueAmountColor = (amount) => {
    if (amount < 1000) return 'bg-yellow-100 text-yellow-800';
    if (amount >= 1000 && amount <= 5000) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const handleFilter = () => {
    let filtered = studentsWithDues;

    if (searchTerm) {
      filtered = filtered.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (classFilter) {
      filtered = filtered.filter(s => s.class === classFilter);
    }

    if (sectionFilter) {
      filtered = filtered.filter(s => s.section === sectionFilter);
    }

    if (dueRangeFilter === '0-30') {
      filtered = filtered.filter(s => s.duesSince <= 30);
    } else if (dueRangeFilter === '31-60') {
      filtered = filtered.filter(s => s.duesSince > 30 && s.duesSince <= 60);
    } else if (dueRangeFilter === '60+') {
      filtered = filtered.filter(s => s.duesSince > 60);
    }

    if (amountRangeFilter === 'below-1000') {
      filtered = filtered.filter(s => s.due < 1000);
    } else if (amountRangeFilter === '1000-5000') {
      filtered = filtered.filter(s => s.due >= 1000 && s.due <= 5000);
    } else if (amountRangeFilter === '5000+') {
      filtered = filtered.filter(s => s.due > 5000);
    }

    setFilteredStudents(filtered);
  };

  React.useEffect(() => {
    handleFilter();
  }, [searchTerm, classFilter, sectionFilter, dueRangeFilter, amountRangeFilter]);

  const handleSendReminder = (student) => {
    alert(`Reminder sent to ${student.fatherName} (${student.contact}) for ₹${student.due} due`);
    setShowReminderModal(false);
  };

  const criticalDues = studentsWithDues.filter(s => s.duesSince > 60);

  const chartData = [
    { name: 'Class 6', due: 33400 },
  ];

  const stats = [
    {
      label: 'Total Due Amount',
      value: formatAmount(33600),
      color: 'text-red-600'
    },
    {
      label: 'Students with Dues',
      value: '6',
      color: 'text-orange-600'
    },
    {
      label: 'Overdue by 30+ Days',
      value: '3',
      color: 'text-yellow-600'
    },
    {
      label: 'Highest Due Amount',
      value: formatAmount(5600),
      color: 'text-red-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Due Reports</h1>
              <p className="text-gray-600 mt-2">Track and manage pending fee dues</p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              <Download className="w-5 h-5" />
              Export CSV
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Critical Dues Alert */}
          {criticalDues.length > 0 && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-8">
              <div className="flex items-start gap-4 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-red-900 mb-3">⚠ Critical Dues (60+ Days Overdue)</h3>
                  <div className="space-y-2 mb-4">
                    {criticalDues.map(student => (
                      <p key={student.id} className="text-sm text-red-800">
                        <span className="font-semibold">{student.name}</span> - {formatAmount(student.due)} due since {student.duesSince} days
                      </p>
                    ))}
                  </div>
                  <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold text-sm">
                    Send Bulk Reminder
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="Search by student name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Classes</option>
                <option value="6">Class 6</option>
              </select>
              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Sections</option>
                <option value="A">A</option>
              </select>
              <select
                value={dueRangeFilter}
                onChange={(e) => setDueRangeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Due Range</option>
                <option value="0-30">0-30 days</option>
                <option value="31-60">31-60 days</option>
                <option value="60+">60+ days</option>
              </select>
              <select
                value={amountRangeFilter}
                onChange={(e) => setAmountRangeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Amounts</option>
                <option value="below-1000">Below ₹1000</option>
                <option value="1000-5000">₹1000-5000</option>
                <option value="5000+">Above ₹5000</option>
              </select>
            </div>
          </div>

          {/* Due Report Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto mb-8">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Student Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Class & Section</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Father Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Contact</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Total Fee</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Amount Paid</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Due Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Due Since (Days)</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.class}-{student.section}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.fatherName}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.contact}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatAmount(student.totalFee)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatAmount(student.amountPaid)}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDueAmountColor(student.due)}`}>
                        {formatAmount(student.due)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.duesSince} days</td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => { setSelectedStudent(student); setShowReminderModal(true); }}
                        className="text-purple-600 hover:bg-purple-50 p-2 rounded transition"
                        title="Send Reminder"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button className="text-blue-600 hover:bg-blue-50 p-2 rounded transition" title="Collect Fee">
                        <DollarSign className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:bg-green-50 p-2 rounded transition" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Due Amount by Class</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatAmount(value)} />
                <Legend />
                <Bar dataKey="due" fill="#ef4444" name="Due Amount" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Send Reminder Modal */}
          {showReminderModal && selectedStudent && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-md">
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Send Reminder</h2>
                  <button onClick={() => setShowReminderModal(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-6">
                    Send SMS reminder to <span className="font-semibold">{selectedStudent.fatherName}</span> for {formatAmount(selectedStudent.due)} due?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleSendReminder(selectedStudent)}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      Send Reminder
                    </button>
                    <button
                      onClick={() => setShowReminderModal(false)}
                      className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DueReports;

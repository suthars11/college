import React, { useState } from 'react';
import { Eye, DollarSign, Printer, X, ChevronDown } from 'lucide-react';

const FeeCollection = () => {
  // TODO: fetch from /api/principal/fees/collection?school_id=
  const students = [
    { id: 1, admissionNo: 'ADM001', name: 'Aarav Sharma', class: '6', section: 'A', totalFee: 5600, amountPaid: 5600, status: 'Paid', lastPaymentDate: '2026-03-15' },
    { id: 2, admissionNo: 'ADM002', name: 'Ananya Verma', class: '6', section: 'A', totalFee: 5600, amountPaid: 3600, status: 'Partial', lastPaymentDate: '2026-03-01' },
    { id: 3, admissionNo: 'ADM003', name: 'Arjun Patel', class: '6', section: 'A', totalFee: 5600, amountPaid: 0, status: 'Pending', lastPaymentDate: null },
    { id: 4, admissionNo: 'ADM004', name: 'Avni Gupta', class: '6', section: 'A', totalFee: 5600, amountPaid: 5600, status: 'Paid', lastPaymentDate: '2026-03-10' },
    { id: 5, admissionNo: 'ADM005', name: 'Aditya Singh', class: '6', section: 'A', totalFee: 5600, amountPaid: 2800, status: 'Partial', lastPaymentDate: '2026-02-20' },
    { id: 6, admissionNo: 'ADM006', name: 'Alisha Nair', class: '6', section: 'A', totalFee: 5600, amountPaid: 0, status: 'Pending', lastPaymentDate: null },
    { id: 7, admissionNo: 'ADM007', name: 'Ashok Kumar', class: '6', section: 'A', totalFee: 5600, amountPaid: 5600, status: 'Paid', lastPaymentDate: '2026-03-12' },
    { id: 8, admissionNo: 'ADM008', name: 'Amrita Das', class: '6', section: 'A', totalFee: 5600, amountPaid: 1400, status: 'Partial', lastPaymentDate: '2026-02-01' },
    { id: 9, admissionNo: 'ADM009', name: 'Anand Reddy', class: '6', section: 'A', totalFee: 5600, amountPaid: 0, status: 'Pending', lastPaymentDate: null },
    { id: 10, admissionNo: 'ADM010', name: 'Anya Malhotra', class: '6', section: 'A', totalFee: 5600, amountPaid: 5600, status: 'Paid', lastPaymentDate: '2026-03-14' },
    { id: 11, admissionNo: 'ADM011', name: 'Aryan Kapoor', class: '6', section: 'A', totalFee: 5600, amountPaid: 2800, status: 'Partial', lastPaymentDate: '2026-02-28' },
    { id: 12, admissionNo: 'ADM012', name: 'Anjali Chopra', class: '6', section: 'A', totalFee: 5600, amountPaid: 0, status: 'Pending', lastPaymentDate: null },
    { id: 13, admissionNo: 'ADM013', name: 'Akshat Joshi', class: '6', section: 'A', totalFee: 5600, amountPaid: 5600, status: 'Paid', lastPaymentDate: '2026-03-13' },
    { id: 14, admissionNo: 'ADM014', name: 'Avya Saxena', class: '6', section: 'A', totalFee: 5600, amountPaid: 4200, status: 'Partial', lastPaymentDate: '2026-03-05' },
    { id: 15, admissionNo: 'ADM015', name: 'Abhinav Mishra', class: '6', section: 'A', totalFee: 5600, amountPaid: 0, status: 'Pending', lastPaymentDate: null },
  ];

  const [filteredStudents, setFilteredStudents] = useState(students);
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [sectionFilter, setSectionFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showCollectModal, setShowCollectModal] = useState(false);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [transactionId, setTransactionId] = useState('');
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [remarks, setRemarks] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const feeBreakdown = [
    { category: 'Tuition Fee', amount: 2000 },
    { category: 'Transport Fee', amount: 800 },
    { category: 'Computer Fee', amount: 400 },
    { category: 'Development Fee', amount: 2400 }
  ];

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleFilter = () => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.admissionNo.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (classFilter) {
      filtered = filtered.filter(s => s.class === classFilter);
    }

    if (sectionFilter) {
      filtered = filtered.filter(s => s.section === sectionFilter);
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(s => s.status === statusFilter);
    }

    setFilteredStudents(filtered);
  };

  React.useEffect(() => {
    handleFilter();
  }, [searchTerm, classFilter, sectionFilter, statusFilter]);

  const handleCollectPayment = (student) => {
    setSelectedStudent(student);
    setPaymentAmount('');
    setPaymentMode('Cash');
    setTransactionId('');
    setPaymentDate(new Date().toISOString().split('T')[0]);
    setRemarks('');
    setShowCollectModal(true);
  };

  const handleConfirmPayment = async () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      alert('Please enter a valid payment amount');
      return;
    }

    setIsLoading(true);
    // TODO: POST /api/principal/fees/collect?school_id=
    setTimeout(() => {
      alert(`Payment of ${formatAmount(paymentAmount)} collected for ${selectedStudent.name}`);
      setShowCollectModal(false);
      setIsLoading(false);
      // Update student data (simplified - in real app would wait for API response)
      setFilteredStudents(filteredStudents.map(s =>
        s.id === selectedStudent.id
          ? { ...s, amountPaid: s.amountPaid + parseFloat(paymentAmount), status: 'Paid', lastPaymentDate: paymentDate }
          : s
      ));
    }, 1000);
  };

  const stats = [
    {
      label: 'Total Collected Today',
      value: formatAmount(12000),
      color: 'text-green-600'
    },
    {
      label: 'Total Collected This Month',
      value: formatAmount(56000),
      color: 'text-blue-600'
    },
    {
      label: 'Total Pending Dues',
      value: formatAmount(16800),
      color: 'text-red-600'
    },
    {
      label: 'Total Students with Dues',
      value: '6',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Fee Collection</h1>
            <p className="text-gray-600 mt-2">Record and manage student fee payments</p>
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

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="Search by name or admission no..."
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
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Partial">Partial</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* Students Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Admission No</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Student Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Class & Section</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Total Fee</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Amount Paid</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Balance Due</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Last Payment</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(student => {
                  const balanceDue = student.totalFee - student.amountPaid;
                  const statusColor = {
                    'Paid': 'bg-green-100 text-green-800',
                    'Partial': 'bg-yellow-100 text-yellow-800',
                    'Pending': 'bg-red-100 text-red-800'
                  };

                  return (
                    <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{student.admissionNo}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-semibold">{student.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{student.class}-{student.section}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{formatAmount(student.totalFee)}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{formatAmount(student.amountPaid)}</td>
                      <td className={`px-6 py-4 text-sm font-semibold ${balanceDue > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {formatAmount(balanceDue)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[student.status]}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {student.lastPaymentDate || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm flex gap-2">
                        <button
                          onClick={() => handleCollectPayment(student)}
                          className="text-blue-600 hover:bg-blue-50 p-2 rounded transition"
                          title="Collect Fee"
                        >
                          <DollarSign className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedStudent(student); setShowHistoryDrawer(true); }}
                          className="text-green-600 hover:bg-green-50 p-2 rounded transition"
                          title="View History"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:bg-gray-100 p-2 rounded transition" title="Print Receipt">
                          <Printer className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Collect Payment Modal */}
          {showCollectModal && selectedStudent && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Collect Fee Payment</h2>
                  <button onClick={() => setShowCollectModal(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Student Info */}
                  <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-600">Student Name</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedStudent.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Class & Section</p>
                      <p className="text-sm font-semibold text-gray-900">{selectedStudent.class}-{selectedStudent.section}</p>
                    </div>
                  </div>

                  {/* Outstanding Balance */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-xs text-red-600 font-semibold">Outstanding Balance</p>
                    <p className="text-2xl font-bold text-red-600">
                      {formatAmount(selectedStudent.totalFee - selectedStudent.amountPaid)}
                    </p>
                  </div>

                  {/* Fee Breakdown */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Fee Breakdown</h3>
                    <div className="border border-gray-200 rounded-lg overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left font-semibold text-gray-900">Category</th>
                            <th className="px-4 py-2 text-right font-semibold text-gray-900">Amount</th>
                            <th className="px-4 py-2 text-right font-semibold text-gray-900">Paid</th>
                            <th className="px-4 py-2 text-right font-semibold text-gray-900">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feeBreakdown.map((fee, idx) => (
                            <tr key={idx} className="border-t border-gray-200">
                              <td className="px-4 py-2 text-gray-900">{fee.category}</td>
                              <td className="px-4 py-2 text-right text-gray-900">{formatAmount(fee.amount)}</td>
                              <td className="px-4 py-2 text-right text-gray-900">{formatAmount(fee.amount)}</td>
                              <td className="px-4 py-2 text-right text-gray-900">₹0</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Payment Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Payment Amount (₹) *</label>
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                      max={selectedStudent.totalFee - selectedStudent.amountPaid}
                    />
                  </div>

                  {/* Payment Mode */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Payment Mode</label>
                      <select
                        value={paymentMode}
                        onChange={(e) => setPaymentMode(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Cash">Cash</option>
                        <option value="Online">Online</option>
                        <option value="Cheque">Cheque</option>
                        <option value="DD">DD</option>
                        <option value="UPI">UPI</option>
                      </select>
                    </div>

                    {(paymentMode === 'Online' || paymentMode === 'UPI' || paymentMode === 'Cheque') && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Transaction ID</label>
                        <input
                          type="text"
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Enter transaction ID"
                        />
                      </div>
                    )}
                  </div>

                  {/* Payment Date */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Payment Date</label>
                    <input
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Remarks */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Remarks</label>
                    <textarea
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      rows="2"
                      placeholder="Add any additional notes..."
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={handleConfirmPayment}
                      disabled={isLoading}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition font-semibold"
                    >
                      {isLoading ? 'Processing...' : 'Collect Payment'}
                    </button>
                    <button
                      onClick={() => setShowCollectModal(false)}
                      className="flex-1 bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Payment History Drawer */}
          {showHistoryDrawer && selectedStudent && (
            <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
              <div className="bg-white w-full md:w-96 h-full overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Payment History</h2>
                  <button onClick={() => setShowHistoryDrawer(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Student Info */}
                  <div className="text-center pb-4 border-b border-gray-200">
                    <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-3"></div>
                    <h3 className="text-lg font-bold text-gray-900">{selectedStudent.name}</h3>
                    <p className="text-sm text-gray-600">{selectedStudent.class}-{selectedStudent.section}</p>
                  </div>

                  {/* Summary */}
                  <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Paid:</span>
                      <span className="font-semibold text-gray-900">{formatAmount(selectedStudent.amountPaid)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Due:</span>
                      <span className="font-semibold text-red-600">
                        {formatAmount(selectedStudent.totalFee - selectedStudent.amountPaid)}
                      </span>
                    </div>
                  </div>

                  {/* Payment History Table */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Payments</h3>
                    <div className="space-y-2">
                      {selectedStudent.lastPaymentDate && (
                        <div className="flex justify-between p-3 bg-gray-50 rounded-lg text-sm">
                          <div>
                            <p className="font-semibold text-gray-900">{selectedStudent.lastPaymentDate}</p>
                            <p className="text-xs text-gray-600">Cash Payment</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-green-600">{formatAmount(selectedStudent.amountPaid)}</p>
                            <p className="text-xs text-gray-600">Receipt #PE001</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-sm">
                    Download Statement
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default FeeCollection;

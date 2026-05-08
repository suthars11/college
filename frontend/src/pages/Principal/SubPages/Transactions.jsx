import React, { useState } from 'react';
import { Download, Eye, Printer, X } from 'lucide-react';

const Transactions = () => {
  // TODO: fetch from /api/principal/fees/transactions?school_id=
  const transactions = [
    { id: 1, transactionId: 'TXN001', date: '2026-03-18', time: '10:30 AM', studentName: 'Aarav Sharma', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'Cash', status: 'Success', receipt: 'RCP001' },
    { id: 2, transactionId: 'TXN002', date: '2026-03-18', time: '11:45 AM', studentName: 'Avni Gupta', class: '6', section: 'A', category: 'Transport Fee', amount: 800, mode: 'UPI', status: 'Success', receipt: 'RCP002' },
    { id: 3, transactionId: 'TXN003', date: '2026-03-17', time: '02:15 PM', studentName: 'Ashok Kumar', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'Online', status: 'Success', receipt: 'RCP003' },
    { id: 4, transactionId: 'TXN004', date: '2026-03-17', time: '03:20 PM', studentName: 'Anya Malhotra', class: '6', section: 'A', category: 'Development Fee', amount: 2500, mode: 'Cheque', status: 'Success', receipt: 'RCP004' },
    { id: 5, transactionId: 'TXN005', date: '2026-03-16', time: '09:00 AM', studentName: 'Akshay Singh', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'Cash', status: 'Refunded', receipt: 'RCP005' },
    { id: 6, transactionId: 'TXN006', date: '2026-03-16', time: '10:30 AM', studentName: 'Aryan Kapoor', class: '6', section: 'A', category: 'Computer Fee', amount: 400, mode: 'UPI', status: 'Success', receipt: 'RCP006' },
    { id: 7, transactionId: 'TXN007', date: '2026-03-15', time: '01:00 PM', studentName: 'Ananya Verma', class: '6', section: 'A', category: 'Transport Fee', amount: 800, mode: 'Online', status: 'Failed', receipt: 'RCP007' },
    { id: 8, transactionId: 'TXN008', date: '2026-03-15', time: '02:45 PM', studentName: 'Ajay Kumar', class: '6', section: 'A', category: 'Sports Fee', amount: 600, mode: 'Cash', status: 'Success', receipt: 'RCP008' },
    { id: 9, transactionId: 'TXN009', date: '2026-03-14', time: '11:15 AM', studentName: 'Anya Malhotra', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'DD', status: 'Success', receipt: 'RCP009' },
    { id: 10, transactionId: 'TXN010', date: '2026-03-14', time: '03:30 PM', studentName: 'Akshat Joshi', class: '6', section: 'A', category: 'Library Fee', amount: 500, mode: 'Cash', status: 'Success', receipt: 'RCP010' },
    { id: 11, transactionId: 'TXN011', date: '2026-03-13', time: '10:00 AM', studentName: 'Arjun Patel', class: '6', section: 'A', category: 'Exam Fee', amount: 300, mode: 'UPI', status: 'Success', receipt: 'RCP011' },
    { id: 12, transactionId: 'TXN012', date: '2026-03-13', time: '04:00 PM', studentName: 'Alisha Nair', class: '6', section: 'A', category: 'Computer Fee', amount: 400, mode: 'Online', status: 'Failed', receipt: 'RCP012' },
    { id: 13, transactionId: 'TXN013', date: '2026-03-12', time: '09:30 AM', studentName: 'Avni Gupta', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'Cash', status: 'Success', receipt: 'RCP013' },
    { id: 14, transactionId: 'TXN014', date: '2026-03-12', time: '11:45 AM', studentName: 'Aditya Singh', class: '6', section: 'A', category: 'Transport Fee', amount: 800, mode: 'Cheque', status: 'Success', receipt: 'RCP014' },
    { id: 15, transactionId: 'TXN015', date: '2026-03-11', time: '02:30 PM', studentName: 'Aarav Sharma', class: '6', section: 'A', category: 'Development Fee', amount: 2500, mode: 'UPI', status: 'Refunded', receipt: 'RCP015' },
    { id: 16, transactionId: 'TXN016', date: '2026-03-10', time: '10:15 AM', studentName: 'Aryan Kapoor', class: '6', section: 'A', category: 'Sports Fee', amount: 600, mode: 'Online', status: 'Success', receipt: 'RCP016' },
    { id: 17, transactionId: 'TXN017', date: '2026-03-10', time: '01:45 PM', studentName: 'Anjali Chopra', class: '6', section: 'A', category: 'Tuition Fee', amount: 2000, mode: 'Cash', status: 'Success', receipt: 'RCP017' },
    { id: 18, transactionId: 'TXN018', date: '2026-03-09', time: '03:00 PM', studentName: 'Anand Reddy', class: '6', section: 'A', category: 'Computer Fee', amount: 400, mode: 'UPI', status: 'Success', receipt: 'RCP018' },
    { id: 19, transactionId: 'TXN019', date: '2026-03-09', time: '04:20 PM', studentName: 'Avya Saxena', class: '6', section: 'A', category: 'Transport Fee', amount: 800, mode: 'Online', status: 'Failed', receipt: 'RCP019' },
    { id: 20, transactionId: 'TXN020', date: '2026-03-08', time: '10:45 AM', studentName: 'Ashok Kumar', class: '6', section: 'A', category: 'Library Fee', amount: 500, mode: 'Cash', status: 'Success', receipt: 'RCP020' },
  ];

  const [filteredTransactions, setFilteredTransactions] = useState(transactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [modeFilter, setModeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFromFilter, setDateFromFilter] = useState('');
  const [dateToFilter, setDateToFilter] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const amountToWords = (amount) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    if (amount < 10) return `${ones[amount]} only`;
    if (amount < 100) {
      if (amount < 20) return `${teens[amount - 10]} only`;
      return `${tens[Math.floor(amount / 10)]} ${ones[amount % 10]} only`;
    }
    return `Rupees ${amount} only`;
  };

  const handleFilter = () => {
    let filtered = transactions;

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.transactionId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (modeFilter !== 'All') {
      filtered = filtered.filter(t => t.mode === modeFilter);
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    if (dateFromFilter) {
      filtered = filtered.filter(t => new Date(t.date) >= new Date(dateFromFilter));
    }

    if (dateToFilter) {
      filtered = filtered.filter(t => new Date(t.date) <= new Date(dateToFilter));
    }

    if (classFilter) {
      filtered = filtered.filter(t => t.class === classFilter);
    }

    setFilteredTransactions(filtered);
  };

  React.useEffect(() => {
    handleFilter();
  }, [searchTerm, modeFilter, statusFilter, dateFromFilter, dateToFilter, classFilter]);

  const getModeColor = (mode) => {
    const colors = {
      'Cash': 'bg-green-100 text-green-800',
      'Online': 'bg-blue-100 text-blue-800',
      'UPI': 'bg-purple-100 text-purple-800',
      'Cheque': 'bg-orange-100 text-orange-800',
      'DD': 'bg-gray-100 text-gray-800'
    };
    return colors[mode] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Success': 'bg-green-100 text-green-800',
      'Failed': 'bg-red-100 text-red-800',
      'Refunded': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const totalTransactions = filteredTransactions.length;
  const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  const onlinePayments = filteredTransactions.filter(t => ['Online', 'UPI'].includes(t.mode)).length;
  const cashPayments = filteredTransactions.filter(t => t.mode === 'Cash').length;

  const stats = [
    {
      label: 'Total Transactions',
      value: totalTransactions.toString(),
      color: 'text-blue-600'
    },
    {
      label: 'Total Amount Collected',
      value: formatAmount(totalAmount),
      color: 'text-green-600'
    },
    {
      label: 'Online Payments',
      value: onlinePayments.toString(),
      color: 'text-purple-600'
    },
    {
      label: 'Cash Payments',
      value: cashPayments.toString(),
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="md:ml-64">
        <main className="pt-24 px-6 pb-12">
          {/* Page Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Transaction Logs</h1>
              <p className="text-gray-600 mt-2">Complete record of all fee transactions</p>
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

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Modes</option>
                <option value="Cash">Cash</option>
                <option value="Online">Online</option>
                <option value="UPI">UPI</option>
                <option value="Cheque">Cheque</option>
                <option value="DD">DD</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Success">Success</option>
                <option value="Failed">Failed</option>
                <option value="Refunded">Refunded</option>
              </select>
              <input
                type="date"
                value={dateFromFilter}
                onChange={(e) => setDateFromFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="From Date"
              />
              <input
                type="date"
                value={dateToFilter}
                onChange={(e) => setDateToFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="To Date"
              />
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Classes</option>
                <option value="6">Class 6</option>
              </select>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Transaction ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Date & Time</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Student Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Class & Section</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Mode</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(transaction => (
                  <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{transaction.transactionId}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div>
                        <p>{transaction.date}</p>
                        <p className="text-xs text-gray-600">{transaction.time}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{transaction.studentName}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{transaction.class}-{transaction.section}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{transaction.category}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatAmount(transaction.amount)}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getModeColor(transaction.mode)}`}>
                        {transaction.mode}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => { setSelectedTransaction(transaction); setShowReceiptModal(true); }}
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded transition"
                        title="View Receipt"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:bg-gray-100 p-2 rounded transition" title="Print">
                        <Printer className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Receipt Modal */}
          {showReceiptModal && selectedTransaction && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">Fee Receipt</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => window.print()}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                    >
                      <Printer className="w-4 h-4" />
                      Print
                    </button>
                    <button onClick={() => setShowReceiptModal(false)} className="text-gray-500 hover:text-gray-700">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="p-12 max-w-2xl mx-auto" id="receipt-print">
                  {/* School Logo & Name */}
                  <div className="text-center mb-8 pb-8 border-b border-gray-300">
                    <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4"></div>
                    <h1 className="text-3xl font-bold text-gray-900">School Name</h1>
                    <p className="text-gray-600">School Address, City - PIN Code</p>
                    <p className="text-gray-600">Phone: +91-XXXXX-XXXXX</p>
                  </div>

                  {/* Receipt Title */}
                  <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">FEE RECEIPT</h2>

                  {/* Receipt Details */}
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-xs text-gray-600">Receipt Number</p>
                      <p className="text-lg font-bold text-gray-900">{selectedTransaction.receipt}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">Receipt Date</p>
                      <p className="text-lg font-bold text-gray-900">{selectedTransaction.date}</p>
                    </div>
                  </div>

                  {/* Student Details */}
                  <div className="mb-8 pb-8 border-b border-gray-300">
                    <h3 className="font-bold text-gray-900 text-sm mb-4">STUDENT DETAILS</h3>
                    <div className="grid grid-cols-2 gap-8 text-sm">
                      <div>
                        <p className="text-xs text-gray-600">Student Name</p>
                        <p className="font-semibold text-gray-900">{selectedTransaction.studentName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Class & Section</p>
                        <p className="font-semibold text-gray-900">{selectedTransaction.class}-{selectedTransaction.section}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Admission Number</p>
                        <p className="font-semibold text-gray-900">ADM{String(selectedTransaction.id).padStart(3, '0')}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Roll Number</p>
                        <p className="font-semibold text-gray-900">{String(selectedTransaction.id).padStart(2, '0')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Fee Details Table */}
                  <div className="mb-8">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b-2 border-gray-900">
                          <th className="text-left py-2 px-2 font-bold text-gray-900">Sr No</th>
                          <th className="text-left py-2 px-2 font-bold text-gray-900">Description</th>
                          <th className="text-right py-2 px-2 font-bold text-gray-900">Amount (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-300">
                          <td className="py-2 px-2">1</td>
                          <td className="py-2 px-2">{selectedTransaction.category}</td>
                          <td className="text-right py-2 px-2 font-semibold">{formatAmount(selectedTransaction.amount)}</td>
                        </tr>
                        <tr>
                          <td colSpan="2" className="text-right py-3 px-2 font-bold text-gray-900">Total Amount</td>
                          <td className="text-right py-3 px-2 font-bold text-lg text-gray-900">{formatAmount(selectedTransaction.amount)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Payment Info */}
                  <div className="mb-8 pb-8 border-b border-gray-300 text-sm">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <p className="text-xs text-gray-600">Payment Mode</p>
                        <p className="font-semibold text-gray-900">{selectedTransaction.mode}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Transaction ID</p>
                        <p className="font-semibold text-gray-900">{selectedTransaction.transactionId}</p>
                      </div>
                    </div>
                  </div>

                  {/* Amount in Words */}
                  <div className="mb-8 pb-8 border-b border-gray-300">
                    <p className="text-xs text-gray-600">Amount in Words</p>
                    <p className="font-semibold text-gray-900">Rupees {amountToWords(selectedTransaction.amount)}</p>
                  </div>

                  {/* Footer */}
                  <div className="text-center">
                    <p className="text-gray-900 font-semibold mb-8">Thank you for your payment!</p>
                    <div className="mt-12 pt-6 border-t border-gray-300">
                      <p className="text-xs text-gray-600">Authorized Signature</p>
                      <p className="mt-6 text-gray-900">___________________</p>
                    </div>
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

export default Transactions;

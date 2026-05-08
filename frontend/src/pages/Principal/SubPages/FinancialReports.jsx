import React, { useState, useMemo } from 'react';
import { Download, Eye, X } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const FinancialReports = () => {
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [reportType, setReportType] = useState('Full Report');
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showDueStudents, setShowDueStudents] = useState(false);
  const [selectedDueClass, setSelectedDueClass] = useState(null);

  const months = ['January', 'February', 'March', 'April', 'May', 'June'];
  const classes = ['Class 9', 'Class 10'];

  const handleGenerateReport = () => {
    // TODO: fetch from /api/principal/reports/financial?school_id=
    setReportGenerated(true);
  };

  // Revenue trend data (last 6 months)
  const revenueTrendData = [
    { month: 'Sep', revenue: 450000 },
    { month: 'Oct', revenue: 475000 },
    { month: 'Nov', revenue: 520000 },
    { month: 'Dec', revenue: 580000 },
    { month: 'Jan', revenue: 625000 },
    { month: 'Feb', revenue: 680000 },
  ];

  // Fee collection by category
  const feeCollectionData = [
    { category: 'Tuition', collected: 180000 },
    { category: 'Transport', collected: 85000 },
    { category: 'Library', collected: 25000 },
    { category: 'Lab', collected: 45000 },
    { category: 'Sports', collected: 35000 },
    { category: 'Miscellaneous', collected: 40000 },
  ];

  // Revenue vs Expense
  const revenueExpenseData = [
    { month: 'Sep', revenue: 450000, expense: 320000 },
    { month: 'Oct', revenue: 475000, expense: 340000 },
    { month: 'Nov', revenue: 520000, expense: 360000 },
    { month: 'Dec', revenue: 580000, expense: 390000 },
    { month: 'Jan', revenue: 625000, expense: 410000 },
    { month: 'Feb', revenue: 680000, expense: 435000 },
  ];

  // Collection report
  const collectionByCategory = [
    { category: 'Tuition', expected: 200000, collected: 180000, pending: 20000 },
    { category: 'Transport', expected: 100000, collected: 85000, pending: 15000 },
    { category: 'Library', expected: 30000, collected: 25000, pending: 5000 },
    { category: 'Lab', expected: 50000, collected: 45000, pending: 5000 },
    { category: 'Sports', expected: 40000, collected: 35000, pending: 5000 },
    { category: 'Miscellaneous', expected: 50000, collected: 40000, pending: 10000 },
  ];

  // Class-wise collection
  const classWiseCollection = [
    { class: 'Class 9', students: 45, expected: 315000, collected: 285000, due: 30000 },
    { class: 'Class 10', students: 42, expected: 290000, collected: 245000, due: 45000 },
  ];

  // Expense data
  const expenseData = [
    { category: 'Electricity', lastMonth: 15000, thisMonth: 17000, allocated: 20000 },
    { category: 'Transport', lastMonth: 25000, thisMonth: 28000, allocated: 35000 },
    { category: 'Lab', lastMonth: 8000, thisMonth: 9000, allocated: 12000 },
    { category: 'Events', lastMonth: 12000, thisMonth: 15000, allocated: 20000 },
    { category: 'Maintenance', lastMonth: 10000, thisMonth: 12000, allocated: 15000 },
    { category: 'Stationery', lastMonth: 5000, thisMonth: 6000, allocated: 8000 },
  ];

  // Expense breakdown for pie
  const expensePieData = [
    { name: 'Electricity', value: 17000 },
    { name: 'Transport', value: 28000 },
    { name: 'Lab', value: 9000 },
    { name: 'Events', value: 15000 },
    { name: 'Maintenance', value: 12000 },
    { name: 'Stationery', value: 6000 },
  ];

  // Due analysis
  const dueAnalysis = [
    { class: 'Class 9', withDues: 8, totalDue: 45000, days0to30: 3, days31to60: 3, days60plus: 2 },
    { class: 'Class 10', withDues: 12, totalDue: 52000, days0to30: 5, days31to60: 4, days60plus: 3 },
  ];

  // Calculate overview cards
  const totalRevenue = revenueTrendData[revenueTrendData.length - 1].revenue;
  const totalExpense = revenueExpenseData[revenueExpenseData.length - 1].expense;
  const totalPending = collectionByCategory.reduce((sum, cat) => sum + cat.pending, 0);
  const netBalance = totalRevenue - totalExpense;

  const getCollectionColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-100';
    if (percentage >= 75) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getCollectionTextColor = (percentage) => {
    if (percentage >= 90) return 'text-green-700';
    if (percentage >= 75) return 'text-yellow-700';
    return 'text-red-700';
  };

  const pieColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="min-h-screen bg-grey-50">
      <main className="md:ml-64 mt-20 p-6">
        {/* Page Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-grey-900">Financial Reports</h1>
            <p className="text-grey-600 mt-1">School revenue and expense analysis</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <Download size={20} />
            Export PDF
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {months.map((month, idx) => (
                  <option key={idx} value={idx}>{month}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>2024</option>
                <option>2025</option>
                <option>2026</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-grey-900 mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="border border-grey-300 rounded-lg px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Full Report</option>
                <option>Collection Report</option>
                <option>Due Report</option>
                <option>Expense Report</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleGenerateReport}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {reportGenerated && (
          <>
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                <p className="text-grey-600 text-sm">Total Revenue This Month</p>
                <p className="text-3xl font-bold text-green-600 mt-2">₹{(totalRevenue / 100000).toFixed(1)}L</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
                <p className="text-grey-600 text-sm">Total Pending Dues</p>
                <p className="text-3xl font-bold text-red-600 mt-2">₹{(totalPending / 1000).toFixed(0)}K</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-orange-500">
                <p className="text-grey-600 text-sm">Total Expenses This Month</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">₹{(totalExpense / 100000).toFixed(2)}L</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                <p className="text-grey-600 text-sm">Net Balance</p>
                <p className={`text-3xl font-bold mt-2 ${netBalance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  ₹{(netBalance / 100000).toFixed(2)}L
                </p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Revenue Trend */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Revenue Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${(value / 100000).toFixed(2)}L`} />
                    <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Fee Collection by Category */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Collection by Fee Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={feeCollectionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                    <Bar dataKey="collected" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Revenue vs Expense */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Revenue vs Expense</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueExpenseData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${(value / 100000).toFixed(2)}L`} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#3b82f6" />
                    <Bar dataKey="expense" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Collection Report Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 overflow-x-auto">
              <h2 className="text-xl font-bold text-grey-900 mb-4">Collection Report by Category</h2>
              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Fee Category</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Expected</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Collected</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Pending</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Collection %</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {collectionByCategory.map((row, idx) => {
                    const percentage = Math.round((row.collected / row.expected) * 100);
                    return (
                      <tr key={idx} className="border-b border-grey-200 hover:bg-grey-50">
                        <td className="px-4 py-3 font-semibold text-grey-900">{row.category}</td>
                        <td className="px-4 py-3 text-center text-grey-700">₹{(row.expected / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3 text-center text-green-600 font-semibold">₹{(row.collected / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3 text-center text-red-600 font-semibold">₹{(row.pending / 1000).toFixed(0)}K</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className={`flex-1 h-2 rounded-full ${getCollectionColor(percentage)}`}></div>
                            <span className={`font-bold ${getCollectionTextColor(percentage)}`}>{percentage}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            percentage >= 90 ? 'bg-green-100 text-green-700' :
                            percentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {percentage >= 90 ? 'Good' : percentage >= 75 ? 'Fair' : 'Poor'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-blue-50 border-t-2 border-blue-300 font-semibold">
                    <td className="px-4 py-3 text-grey-900">TOTAL</td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      ₹{(collectionByCategory.reduce((sum, row) => sum + row.expected, 0) / 1000).toFixed(0)}K
                    </td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      ₹{(collectionByCategory.reduce((sum, row) => sum + row.collected, 0) / 1000).toFixed(0)}K
                    </td>
                    <td className="px-4 py-3 text-center text-grey-900">
                      ₹{(collectionByCategory.reduce((sum, row) => sum + row.pending, 0) / 1000).toFixed(0)}K
                    </td>
                    <td className="px-4 py-3 text-center">
                      {Math.round((collectionByCategory.reduce((sum, row) => sum + row.collected, 0) / 
                        collectionByCategory.reduce((sum, row) => sum + row.expected, 0)) * 100)}%
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Class-wise Collection Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 overflow-x-auto">
              <h2 className="text-xl font-bold text-grey-900 mb-4">Class-wise Collection</h2>
              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Class</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Students</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Expected</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Collected</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Due</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Collection %</th>
                  </tr>
                </thead>
                <tbody>
                  {classWiseCollection.map((row, idx) => {
                    const percentage = Math.round((row.collected / row.expected) * 100);
                    return (
                      <tr key={idx} className="border-b border-grey-200 hover:bg-grey-50">
                        <td className="px-4 py-3 font-semibold text-grey-900">{row.class}</td>
                        <td className="px-4 py-3 text-center text-grey-700">{row.students}</td>
                        <td className="px-4 py-3 text-center text-grey-700">₹{(row.expected / 100000).toFixed(2)}L</td>
                        <td className="px-4 py-3 text-center text-green-600 font-semibold">₹{(row.collected / 100000).toFixed(2)}L</td>
                        <td className="px-4 py-3 text-center text-red-600 font-semibold">₹{(row.due / 1000).toFixed(0)}K</td>
                        <td className={`px-4 py-3 text-center font-bold ${getCollectionTextColor(percentage)}`}>
                          {percentage}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Expense Summary Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 overflow-x-auto">
              <h2 className="text-xl font-bold text-grey-900 mb-4">Expense Summary</h2>
              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Expense Category</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Last Month</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">This Month</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Change</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Budget Allocated</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Budget Used %</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseData.map((row, idx) => {
                    const change = row.thisMonth - row.lastMonth;
                    const budgetUsed = Math.round((row.thisMonth / row.allocated) * 100);
                    return (
                      <tr key={idx} className="border-b border-grey-200 hover:bg-grey-50">
                        <td className="px-4 py-3 font-semibold text-grey-900">{row.category}</td>
                        <td className="px-4 py-3 text-center text-grey-700">₹{row.lastMonth.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center text-grey-700">₹{row.thisMonth.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`font-semibold ${change >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {change >= 0 ? '↑' : '↓'} ₹{Math.abs(change).toLocaleString()}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center text-grey-700">₹{row.allocated.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full bg-grey-200">
                              <div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.min(budgetUsed, 100)}%` }}></div>
                            </div>
                            <span className="font-bold text-grey-900">{budgetUsed}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Expense Distribution Pie Chart */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-grey-900 mb-4">Expense Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={expensePieData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ₹${(value / 1000).toFixed(0)}K`} outerRadius={80} fill="#8884d8" dataKey="value">
                      {expensePieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Due Analysis Table */}
            <div className="bg-white rounded-lg shadow-sm p-6 overflow-x-auto">
              <h2 className="text-xl font-bold text-grey-900 mb-4">Due Analysis</h2>
              <table className="w-full min-w-max text-sm">
                <thead className="bg-grey-100 border-b border-grey-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-grey-900">Class</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Students with Dues</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Total Due Amount</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">0-30 Days Due</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">31-60 Days Due</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">60+ Days Due</th>
                    <th className="px-4 py-3 text-center font-semibold text-grey-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dueAnalysis.map((row, idx) => (
                    <tr key={idx} className="border-b border-grey-200 hover:bg-grey-50">
                      <td className="px-4 py-3 font-semibold text-grey-900">{row.class}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                          {row.withDues} students
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-red-600">₹{(row.totalDue / 1000).toFixed(0)}K</td>
                      <td className="px-4 py-3 text-center text-yellow-600 font-semibold">{row.days0to30}</td>
                      <td className="px-4 py-3 text-center text-orange-600 font-semibold">{row.days31to60}</td>
                      <td className="px-4 py-3 text-center text-red-600 font-semibold">{row.days60plus}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => {
                            setSelectedDueClass(row);
                            setShowDueStudents(true);
                          }}
                          className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center justify-center gap-1"
                        >
                          <Eye size={16} /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!reportGenerated && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-grey-600 text-lg">Select filters and click "Generate Report" to view financial data</p>
          </div>
        )}

        {/* Due Students Modal */}
        {showDueStudents && selectedDueClass && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-grey-900">Due Students - {selectedDueClass.class}</h2>
                <button
                  onClick={() => {
                    setShowDueStudents(false);
                    setSelectedDueClass(null);
                  }}
                  className="p-2 hover:bg-grey-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="border border-red-200 rounded-lg p-3 bg-red-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-grey-900">Student Name {i}</p>
                        <p className="text-sm text-grey-600">Roll No: {100 + i}</p>
                      </div>
                      <span className="text-red-600 font-bold">₹{5000 + (i * 2000)}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-grey-600">0-30 days</p>
                        <p className="font-semibold">{i % 2 === 0 ? '✓' : '-'}</p>
                      </div>
                      <div>
                        <p className="text-grey-600">31-60 days</p>
                        <p className="font-semibold">{i % 3 === 0 ? '✓' : '-'}</p>
                      </div>
                      <div>
                        <p className="text-grey-600">60+ days</p>
                        <p className="font-semibold text-red-600">{i % 4 === 0 ? '✓' : '-'}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default FinancialReports;

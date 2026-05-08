import React from 'react';

// Structured Financial Data for Accountant Reports 
const FINANCIAL_DATA = {
    summary: {
        totalRevenue: 8540000,
        totalExpenses: 5210000,
        profit: 3330000,
        outstandingFees: 2325000,
        payrollTotal: 1250000
    },
    // Monthly trend for analysis [cite: 308, 311]
    profitTrend: [
        { month: 'Apr', revenue: 850000, profit: 450000 },
        { month: 'May', revenue: 920000, profit: 500000 },
        { month: 'Jun', revenue: 780000, profit: 330000 },
        { month: 'Jul', revenue: 1100000, profit: 690000 },
        { month: 'Aug', revenue: 880000, profit: 450000 },
        { month: 'Sep', revenue: 950000, profit: 510000 },
    ],
    // Payroll Summary data [cite: 310]
    payrollSummary: [
        { dept: 'Teachers', amount: 850000, count: 45 },
        { dept: 'Admin', amount: 250000, count: 12 },
        { dept: 'Support', amount: 150000, count: 10 }
    ],
    // Fee Due Report data [cite: 308, 309]
    topDues: [
        { class: 'Grade 10-A', amount: 450000, status: 'Critical' },
        { class: 'Grade 9-B', amount: 320000, status: 'High' },
        { class: 'Grade 12-C', amount: 280000, status: 'Medium' }
    ]
};

const AccountantDashboard = () => {
    // Helper for Indian Currency formatting
    const formatCurrency = (val) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);

    // Calculate max value for graph scaling
    const maxVal = Math.max(...FINANCIAL_DATA.profitTrend.map(d => d.revenue));

    return (
        <div className="p-6 bg-slate-50 min-h-screen space-y-6">
            <header className="flex justify-between items-center mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Accountant Financial Oversight</h1>
                    <p className="text-slate-500 text-sm">Comprehensive school financial analysis and reports</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">Export Reports</button>
                </div>
            </header>

            {/* Key Metrics [cite: 308, 310, 311] */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase">Net Profit (FY)</p>
                    <h3 className="text-xl font-bold text-emerald-600">{formatCurrency(FINANCIAL_DATA.summary.profit)}</h3>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase">Pending Dues</p>
                    <h3 className="text-xl font-bold text-red-600">{formatCurrency(FINANCIAL_DATA.summary.outstandingFees)}</h3>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase">Monthly Payroll</p>
                    <h3 className="text-xl font-bold text-blue-600">{formatCurrency(FINANCIAL_DATA.summary.payrollTotal)}</h3>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase">Expense vs Revenue</p>
                    <h3 className="text-xl font-bold text-slate-800">61%</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Financial Year Profit Trend Analysis [cite: 308, 311] */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-6">Financial Year Profit Trend</h3>
                    <div className="flex items-end justify-between h-64 gap-3 px-2">
                        {FINANCIAL_DATA.profitTrend.map((data, i) => {
                            const profitHeight = (data.profit / maxVal) * 100;
                            const revenueHeight = (data.revenue / maxVal) * 100;

                            return (
                                <div key={i} className="flex-1 flex flex-col items-center group h-full justify-end">
                                    <div className="w-full relative flex flex-col items-center justify-end h-full">
                                        {/* Tooltip */}
                                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                                            Rev: {formatCurrency(data.revenue)} <br />
                                            <span className="text-emerald-400">Profit: {formatCurrency(data.profit)}</span>
                                        </div>
                                        {/* Revenue Bar */}
                                        <div
                                            style={{ height: `${revenueHeight}%` }}
                                            className="w-full bg-slate-100 rounded-t-sm absolute bottom-0 -z-10"
                                        />
                                        {/* Profit Bar */}
                                        <div
                                            style={{ height: `${profitHeight}%` }}
                                            className="w-full bg-emerald-500 rounded-t-sm group-hover:bg-emerald-600 transition-all cursor-pointer"
                                        />
                                    </div>
                                    <span className="text-[10px] mt-3 font-bold text-slate-400 uppercase">{data.month}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Payroll Summary Report [cite: 310] */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4">Payroll Summary (By Department)</h3>
                    <div className="space-y-4">
                        {FINANCIAL_DATA.payrollSummary.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div>
                                    <p className="font-bold text-slate-700">{item.dept}</p>
                                    <p className="text-xs text-slate-500">{item.count} Employees</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-slate-800">{formatCurrency(item.amount)}</p>
                                    <button className="text-[10px] text-blue-600 hover:underline">View Salary Slips</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Student Fee Due Report [cite: 308, 309] */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800">Class-wise Fee Due Report</h3>
                    <button className="text-xs text-blue-600 font-bold hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors">Bulk SMS Reminder</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b text-slate-400 text-xs uppercase">
                                <th className="pb-3">Class/Section</th>
                                <th className="pb-3">Outstanding Amount</th>
                                <th className="pb-3">Risk Level</th>
                                <th className="pb-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {FINANCIAL_DATA.topDues.map((due, i) => (
                                <tr key={i} className="border-b last:border-none group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 font-medium text-slate-700">{due.class}</td>
                                    <td className="py-4 font-bold text-slate-900">{formatCurrency(due.amount)}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${due.status === 'Critical' ? 'bg-red-100 text-red-600' :
                                                due.status === 'High' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                                            }`}>
                                            {due.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-right">
                                        <button className="text-blue-600 font-bold text-xs hover:underline">Contact Parent</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AccountantDashboard;
import { useState, useEffect } from 'react';
import { Wallet, ReceiptText, CalendarRange, AlertCircle, Check, Clock, X } from 'lucide-react';

export default function ParentFeeStatus() {
  const [feeData, setFeeData] = useState(null);
  const [instalments, setInstalments] = useState([]);

  // Dummy fee breakdown data
  const feeBreakdown = [
    { category: 'Tuition Fee', total: 24000, paid: 24000, status: 'Paid' },
    { category: 'Transport Fee', total: 9600, paid: 6000, status: 'Partial' },
    { category: 'Library Fee', total: 500, paid: 500, status: 'Paid' },
    { category: 'Lab Fee', total: 1000, paid: 0, status: 'Pending' },
    { category: 'Sports Fee', total: 600, paid: 600, status: 'Paid' },
    { category: 'Exam Fee', total: 300, paid: 300, status: 'Paid' },
    { category: 'Development Fee', total: 2500, paid: 0, status: 'Pending' },
    { category: 'Computer Fee', total: 4800, paid: 800, status: 'Partial' },
  ];

  // Dummy instalment data
  const instalmentsData = [
    { month: 'April 2025', amount: 4500, dueDate: 'Apr 30', paymentDate: 'Apr 5', status: 'Paid' },
    { month: 'May 2025', amount: 4500, dueDate: 'May 31', paymentDate: 'May 3', status: 'Paid' },
    { month: 'June 2025', amount: 4500, dueDate: 'Jun 30', paymentDate: 'Jun 7', status: 'Paid' },
    { month: 'July 2025', amount: 4500, dueDate: 'Jul 31', paymentDate: 'Jul 4', status: 'Paid' },
    { month: 'August 2025', amount: 4500, dueDate: 'Aug 31', paymentDate: 'Aug 6', status: 'Paid' },
    { month: 'September 2025', amount: 4500, dueDate: 'Sep 30', paymentDate: 'Sep 3', status: 'Paid' },
    { month: 'October 2025', amount: 4500, dueDate: 'Oct 31', paymentDate: 'Oct 5', status: 'Paid' },
    { month: 'November 2025', amount: 4500, dueDate: 'Nov 30', paymentDate: 'Nov 8', status: 'Paid' },
    { month: 'December 2025', amount: 4500, dueDate: 'Dec 31', paymentDate: 'Dec 4', status: 'Paid' },
    { month: 'January 2026', amount: 4500, dueDate: 'Jan 31', paymentDate: 'Jan 6', status: 'Paid' },
    { month: 'February 2026', amount: 4500, dueDate: 'Feb 28', paymentDate: null, status: 'Overdue', penalty: 150, penaltyDays: 30 },
    { month: 'March 2026', amount: 4500, dueDate: 'Mar 31', paymentDate: null, status: 'Due Soon' },
  ];

  useEffect(() => {
    // TODO: fetch from /api/parent/fees/status?school_id=&student_id= on page load
    const totalFee = feeBreakdown.reduce((sum, fee) => sum + fee.total, 0);
    const totalPaid = feeBreakdown.reduce((sum, fee) => sum + fee.paid, 0);
    const balanceDue = totalFee - totalPaid;
    const percentage = Math.round((totalPaid / totalFee) * 100);

    setFeeData({
      totalFee,
      totalPaid,
      balanceDue,
      percentage,
      session: '2025-26'
    });

    // TODO: fetch from /api/parent/fees/instalments?school_id=&student_id= for instalment data
    setInstalments(instalmentsData);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Paid': return 'bg-emerald-50 text-emerald-600';
      case 'Partial': return 'bg-amber-50 text-amber-600';
      case 'Pending': return 'bg-rose-50 text-rose-600';
      case 'Due Soon': return 'bg-amber-50 text-amber-600';
      case 'Overdue': return 'bg-rose-50 text-rose-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Paid': return <Check className="w-4 h-4" />;
      case 'Due Soon': return <Clock className="w-4 h-4" />;
      case 'Overdue': return <X className="w-4 h-4" />;
      default: return null;
    }
  };

  const getProgressLineColor = (status) => {
    if (status === 'Paid') return 'bg-blue-600';
    if (status === 'Overdue' || status === 'Due Soon') return 'bg-amber-500';
    return 'bg-slate-200';
  };

  const getCircleColor = (status) => {
    if (status === 'Paid') return 'bg-blue-600 border-blue-600';
    if (status === 'Due Soon') return 'bg-amber-500 border-amber-500';
    if (status === 'Overdue') return 'bg-rose-500 border-rose-500';
    return 'bg-slate-200 border-slate-200';
  };

  if (!feeData) return <div className="p-8">Loading...</div>;

  const hasOverdue = instalments.some(inst => inst.status === 'Overdue');

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <Wallet className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800">Fee Status</h1>
              <p className="text-slate-400 mt-2">Track your payment status and instalments</p>
            </div>
          </div>
          <div className="badge-secure px-4 py-2 rounded-full border border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">256-Bit Secure</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Card 1 - Total Fee */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-3">Total Academic Fee</p>
          <h3 className="text-4xl font-black text-blue-600 mb-4">₹{feeData.totalFee.toLocaleString()}</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Session {feeData.session}</span>
          </div>
        </div>

        {/* Card 2 - Total Paid */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-3">Total Paid</p>
          <h3 className="text-4xl font-black text-emerald-500 mb-4">₹{feeData.totalPaid.toLocaleString()}</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{feeData.percentage}% Collected</span>
          </div>
        </div>

        {/* Card 3 - Balance Due */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-3">Balance Pending</p>
          <h3 className="text-4xl font-black text-slate-800 mb-4">₹{feeData.balanceDue.toLocaleString()}</h3>
          
          {/* Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${feeData.percentage}%` }}
            ></div>
          </div>

          <button className="w-full bg-blue-600 text-white font-bold rounded-2xl py-3 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            Pay Now
          </button>
        </div>
      </div>

      {/* Fee Breakdown Table */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all mb-10">
        <div className="flex items-center justify-between p-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <ReceiptText className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-800">Fee Breakdown</h2>
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full">Academic Year 2025-26</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Fee Category</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount Paid</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Balance</th>
                <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {feeBreakdown.map((fee, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-800">{fee.category}</td>
                  <td className="px-6 py-4 text-right text-slate-600">₹{fee.total.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right text-slate-600">₹{fee.paid.toLocaleString()}</td>
                  <td className={`px-6 py-4 text-right font-bold ${fee.total - fee.paid > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    ₹{(fee.total - fee.paid).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(fee.status)}`}>
                      {fee.status}
                    </span>
                  </td>
                </tr>
              ))}
              {/* Grand Total Row */}
              <tr className="bg-slate-50 border-t-2 border-slate-200">
                <td className="px-6 py-4 font-black text-slate-800">Total</td>
                <td className="px-6 py-4 text-right font-black text-slate-800">₹{feeData.totalFee.toLocaleString()}</td>
                <td className="px-6 py-4 text-right font-black text-emerald-600">₹{feeData.totalPaid.toLocaleString()}</td>
                <td className="px-6 py-4 text-right font-black text-slate-800">₹{feeData.balanceDue.toLocaleString()}</td>
                <td className="px-6 py-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Instalment Plan */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all mb-10">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <CalendarRange className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-800">Instalment Plan</h2>
          </div>
          <p className="text-slate-400 text-sm">Monthly payment schedule for 2025-26</p>
        </div>

        <div className="p-8">
          <div className="space-y-6">
            {instalments.map((inst, idx) => (
              <div key={idx}>
                <div className="flex gap-6 items-start">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    {/* Vertical line */}
                    {idx < instalments.length - 1 && (
                      <div className={`w-1 h-16 ${getProgressLineColor(inst.status)} mb-2`}></div>
                    )}
                    
                    {/* Circle indicator */}
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${getCircleColor(inst.status)} text-white`}>
                      {getStatusIcon(inst.status)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-black text-slate-800">Instalment {idx + 1} — {inst.month}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Amount</p>
                            <p className="font-black text-slate-800">₹{inst.amount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Due Date</p>
                            <p className="font-semibold text-slate-600">{inst.dueDate}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Payment Date</p>
                            <p className={`font-semibold ${inst.paymentDate ? 'text-emerald-600' : 'text-slate-400'}`}>
                              {inst.paymentDate || 'Not Paid'}
                            </p>
                          </div>
                          <div className="flex items-end">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(inst.status)}`}>
                              {inst.status}
                            </span>
                          </div>
                        </div>

                        {/* Penalty for overdue */}
                        {inst.status === 'Overdue' && inst.penalty && (
                          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mt-4">
                            <p className="text-sm font-bold text-rose-700">
                              ⚠ Late fee penalty applied: ₹{inst.penalty} (₹5 per day × {inst.penaltyDays} days)
                            </p>
                          </div>
                        )}

                        {/* Pay Now button for Due Soon or Overdue */}
                        {(inst.status === 'Due Soon' || inst.status === 'Overdue') && (
                          <button className="mt-4 px-4 py-2 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all text-sm">
                            Pay Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Reminder Banner */}
      {hasOverdue && (
        <div className="bg-rose-50 border border-rose-200 rounded-[2rem] p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-black text-rose-700 mb-2">Payment Overdue</h3>
            <p className="text-rose-600 mb-4">
              February instalment is overdue by 30 days. Late fee of ₹150 has been added.
            </p>
            <button className="bg-rose-600 text-white font-bold rounded-2xl px-6 py-3 hover:bg-rose-700 transition-all">
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

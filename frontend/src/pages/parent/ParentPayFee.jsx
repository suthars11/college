import { useState } from 'react';
import { CreditCard, AlertCircle, Tag, ShieldCheck, History, Download, CheckCircle, X, Lock, Printer } from 'lucide-react';

export default function ParentPayFee() {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const paymentOptions = [
    { id: 'overdue', label: 'Pay Overdue Instalment', description: 'February 2026 — ₹4,650 (with penalty)', amount: 4650 },
    { id: 'current', label: 'Pay Current Instalment', description: 'March 2026 — ₹4,500', amount: 4500 },
    { id: 'both', label: 'Pay Both', description: 'February + March — ₹9,150', amount: 9150 },
  ];

  const paymentModes = [
    { id: 'online', name: 'Online (Debit/Credit Card)', icon: '💳' },
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'school', name: 'Pay at School (Offline)', icon: '🏫' },
  ];

  const dummyReceipts = [
    { id: 'RCP-001', date: 'Apr 5, 2025', description: 'Tuition Fee', amount: 4500, mode: 'Online', status: 'Success' },
    { id: 'RCP-002', date: 'May 3, 2025', description: 'Tuition Fee', amount: 4500, mode: 'UPI', status: 'Success' },
    { id: 'RCP-003', date: 'Jun 7, 2025', description: 'Tuition Fee', amount: 4500, mode: 'Online', status: 'Success' },
    { id: 'RCP-004', date: 'Jul 4, 2025', description: 'Tuition Fee', amount: 4500, mode: 'Cash', status: 'Success' },
    { id: 'RCP-005', date: 'Aug 6, 2025', description: 'Tuition Fee', amount: 4500, mode: 'Online', status: 'Success' },
    { id: 'RCP-006', date: 'Sep 3, 2025', description: 'Tuition Fee', amount: 4500, mode: 'UPI', status: 'Success' },
    { id: 'RCP-007', date: 'Oct 5, 2025', description: 'Transport Fee', amount: 800, mode: 'Cash', status: 'Success' },
    { id: 'RCP-008', date: 'Nov 8, 2025', description: 'Tuition Fee', amount: 4500, mode: 'Online', status: 'Success' },
    { id: 'RCP-009', date: 'Dec 4, 2025', description: 'Tuition Fee', amount: 4500, mode: 'UPI', status: 'Success' },
    { id: 'RCP-010', date: 'Jan 6, 2026', description: 'Tuition Fee', amount: 4500, mode: 'Online', status: 'Success' },
  ];

  const getPaymentAmount = () => {
    if (selectedPayment === 'custom') {
      return parseInt(customAmount) || 0;
    }
    const option = paymentOptions.find(o => o.id === selectedPayment);
    return option ? option.amount : 0;
  };

  const getModeColor = (mode) => {
    switch(mode) {
      case 'Online': return 'bg-blue-50 text-blue-600';
      case 'UPI': return 'bg-purple-50 text-purple-600';
      case 'Cash': return 'bg-emerald-50 text-emerald-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  const handleConfirmPayment = async () => {
    setIsLoading(true);
    // TODO: POST /api/parent/fees/pay?school_id=&student_id= on Confirm Payment
    setTimeout(() => {
      setIsLoading(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  const handleDownloadReceipt = (receipt) => {
    setSelectedReceipt(receipt);
    setShowReceiptModal(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {paymentSuccess ? (
        // Payment Success Screen
        <div className="bg-emerald-50 rounded-[2rem] p-10 text-center">
          <CheckCircle className="w-20 h-20 text-emerald-600 mx-auto mb-6 animate-bounce" />
          <h1 className="text-4xl font-black text-emerald-700 mb-2">Payment Successful!</h1>
          <p className="text-5xl font-black text-emerald-600 mb-6">₹{getPaymentAmount().toLocaleString()}</p>
          
          <div className="bg-white rounded-[2rem] border border-slate-100 p-6 max-w-md mx-auto mb-8">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Transaction ID</p>
            <p className="font-mono text-slate-600 font-semibold">TXN-2026-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-blue-600 text-white font-bold rounded-2xl px-8 py-3 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
              Download Receipt
            </button>
            <button 
              onClick={() => setPaymentSuccess(false)}
              className="border-2 border-blue-600 text-blue-600 font-bold rounded-2xl px-8 py-3 hover:bg-blue-50 transition-all"
            >
              Back to Fee Status
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 p-4 rounded-2xl">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-3xl font-black text-slate-800">Pay Fee</h1>
                  <p className="text-slate-400 mt-2">Secure online and offline fee payment</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">256-Bit Secure Payment</span>
              </div>
            </div>
          </div>

          {/* Late Fee & Offers Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {/* Overdue Penalty Card */}
            <div className="bg-gradient-to-br from-rose-50 to-rose-100/60 border border-rose-200 rounded-[2rem] p-6 shadow-sm min-h-[320px] flex flex-col">
              <div className="flex items-start gap-4 min-h-[72px]">
                <div className="w-11 h-11 rounded-xl bg-white border border-rose-200 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-rose-700 leading-tight">Late Fee Penalty</h2>
                  <p className="text-rose-600 text-sm mt-1">February instalment overdue by 30 days</p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-rose-100 bg-white overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-rose-100 text-sm">
                  <span className="text-slate-600">Base Due</span>
                  <span className="font-black text-slate-800">₹4,500</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between border-b border-rose-100 text-sm">
                  <span className="text-slate-600">Late Penalty</span>
                  <span className="font-black text-rose-600">₹150 (₹5/day × 30)</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-sm bg-rose-50/70">
                  <span className="font-bold text-slate-800">Total Payable</span>
                  <span className="font-black text-rose-700">₹4,650</span>
                </div>
              </div>

              <button className="w-full mt-auto bg-rose-600 text-white font-bold rounded-2xl py-3.5 hover:bg-rose-700 transition-all shadow-lg shadow-rose-200/60">
                Pay ₹4,650 Now
              </button>
            </div>

            {/* Early Payment Offer Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-[2rem] p-6 shadow-sm min-h-[320px] flex flex-col">
              <div className="flex items-start justify-between gap-3 min-h-[72px]">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white border border-emerald-200 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-emerald-700 leading-tight">Early Payment Offer</h2>
                    <p className="text-emerald-600 text-sm mt-1">Pay March instalment before Mar 25 and get ₹50 discount!</p>
                  </div>
                </div>
                <span className="px-3 py-1.5 bg-emerald-600 text-white font-black text-[10px] rounded-full whitespace-nowrap">SAVE ₹50</span>
              </div>

              <div className="mt-4 rounded-2xl border border-emerald-100 bg-white overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-emerald-100 text-sm">
                  <span className="text-slate-600">Current Instalment</span>
                  <span className="font-black text-slate-800">₹4,500</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between border-b border-emerald-100 text-sm">
                  <span className="text-slate-600">Offer Discount</span>
                  <span className="font-black text-emerald-600">-₹50</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-sm bg-emerald-50/70">
                  <span className="font-bold text-slate-800">Amount Payable</span>
                  <span className="font-black text-emerald-700">₹4,450</span>
                </div>
              </div>

              <div className="mt-4 bg-white rounded-xl px-4 py-3 border border-emerald-100">
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">3 days left to avail offer</p>
              </div>

              <button className="w-full mt-auto bg-emerald-600 text-white font-bold rounded-2xl py-3.5 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200/60">
                Pay ₹4,450 Now
              </button>
            </div>
          </div>

          {/* Pay Fee Form */}
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-8 mb-10">
            <div className="flex items-center gap-3 mb-8">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <div>
                <h2 className="text-xl font-bold text-slate-800">Make a Payment</h2>
                <p className="text-slate-400 text-sm">Select what you want to pay</p>
              </div>
            </div>

            {/* Step 1: Select Payment */}
            <div className="mb-10">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Step 1 — What to Pay</p>
              <div className="space-y-3">
                {paymentOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      setSelectedPayment(option.id);
                      setCustomAmount('');
                    }}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                      selectedPayment === option.id
                        ? 'bg-blue-50 border-blue-600'
                        : 'border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-slate-800">{option.label}</p>
                        <p className="text-sm text-slate-400">{option.description}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        selectedPayment === option.id ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                      }`}>
                        {selectedPayment === option.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                    </div>
                  </button>
                ))}

                {/* Custom Amount */}
                <button
                  onClick={() => setSelectedPayment('custom')}
                  className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                    selectedPayment === 'custom'
                      ? 'bg-blue-50 border-blue-600'
                      : 'border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-800">Custom Amount</p>
                    <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                      selectedPayment === 'custom' ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                    }`}>
                      {selectedPayment === 'custom' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                  </div>
                  {selectedPayment === 'custom' && (
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Enter amount (₹1 - ₹20,000)"
                      min="1"
                      max="20000"
                      className="w-full mt-3 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Step 2: Select Mode */}
            {selectedPayment && (
              <div className="mb-10">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Step 2 — Payment Mode</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {paymentModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setSelectedMode(mode.id)}
                      className={`p-4 rounded-2xl border-2 transition-all font-semibold ${
                        selectedMode === mode.id
                          ? 'bg-blue-50 border-blue-600 text-blue-600'
                          : 'border-slate-200 text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      <span className="text-2xl block mb-2">{mode.icon}</span>
                      {mode.name}
                    </button>
                  ))}
                </div>

                {/* Payment Gateway Box */}
                {selectedMode && (
                  <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-200 mb-8">
                    {selectedMode === 'online' && (
                      <div>
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                          <Lock className="w-4 h-4" /> 🔒 Secure Payment Gateway
                        </h3>
                        <p className="text-slate-600 mb-6 text-sm">You will be redirected to payment page</p>
                        <div className="space-y-4">
                          <input type="text" placeholder="Card Number" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600" />
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="MM/YY" className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600" />
                            <input type="text" placeholder="CVV" className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600" />
                          </div>
                        </div>
                      </div>
                    )}
                    {selectedMode === 'upi' && (
                      <div>
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                          <Lock className="w-4 h-4" /> 🔒 Enter UPI Details
                        </h3>
                        <input type="email" placeholder="name@upi" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600" />
                      </div>
                    )}
                    {selectedMode === 'netbanking' && (
                      <div>
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                          <Lock className="w-4 h-4" /> 🔒 Select Bank
                        </h3>
                        <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600">
                          <option>Select your bank...</option>
                          <option>State Bank of India (SBI)</option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>Axis Bank</option>
                          <option>Other</option>
                        </select>
                      </div>
                    )}
                    {selectedMode === 'school' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                        <p className="text-sm text-slate-700">
                          <strong>Visit the school accounts office</strong> with this reference number: <span className="font-mono font-black text-blue-600">REF-2026-0342</span>
                        </p>
                        <p className="text-sm text-slate-600 mt-2">Office Hours: Mon-Sat 8AM - 2PM</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Confirm Payment Button */}
                {selectedMode && (
                  <button
                    onClick={handleConfirmPayment}
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white font-black text-lg rounded-2xl py-5 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isLoading && <span className="animate-spin">⏳</span>}
                    Pay ₹{getPaymentAmount().toLocaleString()}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Payment Receipts */}
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between p-8 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-800">Payment Receipts</h2>
              </div>
              <button className="bg-blue-50 text-blue-600 font-bold rounded-2xl px-6 py-2 hover:bg-blue-100 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Receipt No</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</th>
                    <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Mode</th>
                    <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dummyReceipts.map((receipt) => (
                    <tr key={receipt.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-600 text-sm">{receipt.id}</td>
                      <td className="px-6 py-4 text-slate-600">{receipt.date}</td>
                      <td className="px-6 py-4 text-slate-800">{receipt.description}</td>
                      <td className="px-6 py-4 text-right font-black text-slate-800">₹{receipt.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getModeColor(receipt.mode)}`}>
                          {receipt.mode}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600">
                          {receipt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDownloadReceipt(receipt)}
                          className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 border border-indigo-200 rounded-lg px-3 py-1 hover:bg-indigo-50 transition-all"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Receipt Modal */}
      {showReceiptModal && selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Receipt Content - Print Hidden */}
            <div className="print:bg-white">
              <div className="p-8 space-y-6">
                {/* Header */}
                <div className="text-center border-b border-slate-200 pb-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-black text-2xl">
                    DPS
                  </div>
                  <h1 className="text-2xl font-black text-slate-800">Delhi Public School</h1>
                  <p className="text-slate-400 text-sm mt-1">New Delhi, India</p>
                  <h2 className="text-blue-600 font-black text-sm uppercase tracking-widest mt-4">Official Fee Receipt</h2>
                </div>

                {/* Receipt Details */}
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Receipt No</p>
                    <p className="font-mono font-bold">{selectedReceipt.id}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Student Name</p>
                    <p className="font-semibold">Rahul Sharma</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Class & Section</p>
                    <p className="font-semibold">Class 6 - A</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Admission No</p>
                    <p className="font-semibold">ADM-2023-0456</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Payment Date</p>
                    <p className="font-semibold">{selectedReceipt.date}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Academic Year</p>
                    <p className="font-semibold">2025-26</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Payment Mode</p>
                    <p className="font-semibold">{selectedReceipt.mode}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 mb-1">Transaction ID</p>
                    <p className="font-mono text-xs">TXN-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
                  </div>
                </div>

                {/* Fee Table */}
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="px-4 py-2 text-left text-xs font-black">Sr No</th>
                        <th className="px-4 py-2 text-left text-xs font-black">Description</th>
                        <th className="px-4 py-2 text-right text-xs font-black">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-slate-100">
                        <td className="px-4 py-3 text-sm">1</td>
                        <td className="px-4 py-3 text-sm">{selectedReceipt.description}</td>
                        <td className="px-4 py-3 text-right font-bold">₹{selectedReceipt.amount.toLocaleString()}</td>
                      </tr>
                      <tr className="border-t-2 border-blue-600 bg-blue-50">
                        <td colSpan="2" className="px-4 py-3 font-black text-slate-800">Total</td>
                        <td className="px-4 py-3 text-right font-black text-blue-600">₹{selectedReceipt.amount.toLocaleString()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Amount in Words */}
                <p className="text-sm italic text-slate-600">
                  Rupees {getAmountInWords(selectedReceipt.amount)}
                </p>

                {/* Footer */}
                <div className="text-center border-t border-slate-200 pt-6 space-y-4">
                  <p className="text-sm text-slate-600">Thank you for your payment</p>
                  <p className="text-xs text-slate-400">This is a computer generated receipt</p>
                  
                  <div className="flex items-center justify-center gap-12 mt-6">
                    <div className="text-center">
                      <div className="w-16 h-16 border-2 border-dashed border-slate-300 rounded-full mx-auto mb-2"></div>
                      <p className="text-xs text-slate-400">School Stamp</p>
                    </div>
                    <div className="text-center">
                      <p className="h-8 border-t border-slate-400"></p>
                      <p className="text-xs text-slate-400 mt-1">Signature</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-slate-200 p-6 flex gap-4 print:hidden">
                <button
                  onClick={handlePrint}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-bold rounded-2xl py-3 hover:bg-blue-700 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  Print Receipt
                </button>
                <button
                  onClick={() => setShowReceiptModal(false)}
                  className="flex-1 border-2 border-slate-200 text-slate-600 font-bold rounded-2xl py-3 hover:bg-slate-50 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper function to convert amount to words
function getAmountInWords(amount) {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (amount === 0) return 'Zero Only';
  if (amount < 10) return ones[amount] + ' Only';
  if (amount < 20) return teens[amount - 10] + ' Only';
  if (amount < 100) {
    const ten = Math.floor(amount / 10);
    const one = amount % 10;
    return tens[ten] + (one ? ' ' + ones[one] : '') + ' Only';
  }
  if (amount < 1000) {
    const hundred = Math.floor(amount / 100);
    const rest = amount % 100;
    return ones[hundred] + ' Hundred' + (rest ? ' ' + getAmountInWords(rest).replace(' Only', '') : ' Only');
  }
  if (amount < 100000) {
    const thousand = Math.floor(amount / 1000);
    const rest = amount % 1000;
    return (ones[Math.floor(thousand / 10)] ? tens[Math.floor(thousand / 10)] + ' ' : '') + ones[thousand % 10] + ' Thousand' + (rest ? ' ' + getAmountInWords(rest).replace(' Only', '') : ' Only');
  }
  return amount + ' Only';
}

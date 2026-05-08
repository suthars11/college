import React, { useState } from 'react';
import {
    Download,
    Receipt,
    Send,
    Undo2,
    Settings,
    AlertCircle,
    FileText,
    CreditCard,
    IndianRupee,
    History,
    Zap,
    CheckCircle2,
    Search,
    ArrowUpRight,
    ArrowRightLeft
} from 'lucide-react';
import { exportToCSV } from '../../features/accountant/exportUtils';

const Fees = () => {
    const [activeTab, setActiveTab] = useState('payment');
    const [formData, setFormData] = useState({
        studentId: '',
        amount: '',
        penalty: '',
        type: 'Cash',
        reference: '',
        gstEnabled: false
    });

    const [refunds, setRefunds] = useState([
        { id: 1, name: 'Rahul Varma', roll: 'S042', date: '2026-03-24', reason: 'Duplicate Payment', amount: 4500, status: 'pending' }
    ]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handlePayment = () => {
        if (!formData.studentId || !formData.amount) {
            alert("Please enter Student ID and Base Amount");
            return;
        }
        const base = parseFloat(formData.amount || 0);
        const penalty = parseFloat(formData.penalty || 0);
        const totalBeforeGst = base + penalty;
        const gstAmount = formData.gstEnabled ? (totalBeforeGst * 0.18) : 0;
        const finalTotal = totalBeforeGst + gstAmount;

        alert(`RECEIPT GENERATED\nTotal Paid: ₹${finalTotal.toFixed(2)}`);
        setFormData({ studentId: '', amount: '', penalty: '', type: 'Cash', reference: '', gstEnabled: false });
    };

    const processRefund = (id, action) => {
        setRefunds(prev => prev.filter(item => item.id !== id));
        alert(`Request ${id} ${action === 'approve' ? 'Approved' : 'Rejected'}`);
    };

    const handleExport = () => {
        const data = [{ Date: '2026-03-29', Student: 'STU001', Amount: 15000, Status: 'Success' }];
        exportToCSV(data, 'Daily_Fee_Logs');
    };
    const handleAdvanceAdjustment = () => {
        if (!formData.studentId || !formData.amount) {
            alert("Please fill in all fields");
            return;
        }

        alert(`Success: ₹${formData.amount} has been deducted from ${formData.studentId}'s advance balance.`);

        setFormData({ ...formData, amount: '', studentId: '' });
    };

    return (
        <div className="max-w-7xl mx-auto p-6 min-h-screen text-slate-900 font-sans">

            {/* --- TOP NAVIGATION & STATS --- */}
            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start mb-10 gap-6 text-center sm:text-left">                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Fee Management</h1>
                    <p className="text-slate-500 font-medium">Session 2025-26 • Accountant Portal</p>
                </div>

                <div className="flex gap-4">
                    <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Today's Collection</p>
                        <p className="text-xl font-black text-emerald-600">₹84,200.00</p>
                    </div>
                    <button onClick={handleExport} className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                        <Download size={18} /> Export
                    </button>
                </div>
            </div>

            {/* --- TAB SYSTEM --- */}
            <div className="flex gap-1 bg-slate-100 p-1.5 rounded-2xl w-full sm:w-fit mb-8 border border-slate-200 overflow-x-auto whitespace-nowrap custom-scrollbar pb-3 sm:pb-1.5">
    {[
        { id: 'payment', label: 'Payment', icon: <CreditCard size={16} /> },
        { id: 'advance', label: 'Adjust Advance', icon: <ArrowRightLeft size={16} /> },
        { id: 'latefee', label: 'Penalty', icon: <AlertCircle size={16} /> },
        { id: 'refund', label: 'Refunds', icon: <History size={16} /> },
        { id: 'tools', label: 'Bulk Tools', icon: <Zap size={16} /> }
    ].map((tab) => (
        <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all shrink-0 ${activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
        >
            {tab.icon} {tab.label}
        </button>
    ))}
</div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* --- MAIN INTERFACE --- */}
                <div className="lg:col-span-8 space-y-6">

                    {/* 1. PAYMENT FORM */}
                    {activeTab === 'payment' && (
                        <div className="bg-slate-50/50 rounded-[2.5rem] border border-slate-100 p-8 md:p-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-xl font-black">Process New Payment</h2>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${formData.gstEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}>
                                        <input type="checkbox" name="gstEnabled" checked={formData.gstEnabled} onChange={handleInputChange} className="hidden" />
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.gstEnabled ? 'left-6' : 'left-1'}`} />
                                    </div>
                                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Apply GST (18%)</span>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student ID</label>
                                    <div className="relative">
                                        <input name="studentId" value={formData.studentId} onChange={handleInputChange} type="text" className="w-full pl-4 pr-10 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-bold transition-all" placeholder="STU001" />
                                        <Search className="absolute right-4 top-4 text-slate-300" size={20} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Base Amount</label>
                                    <div className="relative">
                                        <input name="amount" value={formData.amount} onChange={handleInputChange} type="number" className="w-full pl-10 pr-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-black text-blue-600 transition-all" placeholder="0.00" />
                                        <span className="absolute left-4 top-4 font-bold text-slate-400">₹</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payment Method</label>
                                    <select name="type" value={formData.type} onChange={handleInputChange} className="w-full px-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-bold appearance-none cursor-pointer">
                                        <option value="Cash">Cash Payment</option>
                                        <option value="UPI">Online / UPI</option>
                                        <option value="Advance">Wallet / Advance</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Reference Number</label>
                                    <input name="reference" value={formData.reference} onChange={handleInputChange} type="text" className="w-full px-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 outline-none font-medium" placeholder="Bank/TXN ID" />
                                </div>
                            </div>

                            <button onClick={handlePayment} className="w-full mt-10 bg-blue-600 text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-700 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-[0.98]">
                                <Receipt size={22} /> Complete Transaction
                            </button>
                        </div>
                    )}
                    {activeTab === 'advance' && (
                        <div className="p-8 animate-in zoom-in-95 duration-300">
                            <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-[2.5rem]">
                                <h3 className="text-xl font-black text-indigo-900 mb-6">Deduct from Student Wallet</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Inputs for Student ID and the Amount to subtract from their pre-paid balance */}
                                    <input
                                        name="studentId"
                                        onChange={handleInputChange}
                                        className="p-4 rounded-2xl border-2 border-indigo-100 outline-none focus:border-indigo-500"
                                        placeholder="Enter Student ID"
                                    />
                                    <input
                                        name="amount"
                                        onChange={handleInputChange}
                                        className="p-4 rounded-2xl border-2 border-indigo-100 outline-none focus:border-indigo-500"
                                        placeholder="Amount to Adjust (₹)"
                                    />
                                </div>
                                <button onClick={handleAdvanceAdjustment} className="w-full mt-6 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all">
                                    Confirm Advance Liquidation
                                </button>
                            </div>
                        </div>
                    )}
                    {/* 2. LATE FEE SETUP */}
                    {activeTab === 'latefee' && (
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 animate-in zoom-in-95 duration-300">
                            <h2 className="text-xl font-black mb-6">Penalty Configuration</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 bg-orange-50 border border-orange-100 rounded-3xl">
                                    <h3 className="font-black text-orange-900 mb-1">Auto-Penalty Rule</h3>
                                    <p className="text-sm text-orange-700 mb-4 font-medium leading-relaxed">System adds ₹100/day after the 10th of every month automatically.</p>
                                    <button className="w-full py-3 bg-white border border-orange-200 text-orange-700 rounded-xl font-black text-xs hover:bg-orange-100 transition-colors">Edit Auto-Rule</button>
                                </div>
                                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl space-y-4">
                                    <h3 className="font-black text-slate-900">Manual Fine</h3>
                                    <div className="flex gap-2">
                                        <input type="number" name="penalty" value={formData.penalty} onChange={handleInputChange} placeholder="₹ Amount" className="flex-1 p-3 bg-white border border-slate-200 rounded-xl outline-blue-500 font-bold" />
                                        <button onClick={() => alert("Penalty Logged")} className="p-3 bg-slate-900 text-white rounded-xl hover:bg-black transition-all">
                                            <ArrowUpRight size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3. REFUNDS */}
                    {activeTab === 'refund' && (
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 animate-in fade-in duration-300">
                            <h2 className="text-xl font-black mb-6">Pending Refund Requests</h2>
                            <div className="space-y-4">
                                {refunds.length > 0 ? refunds.map(r => (
                                    <div key={r.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all gap-4">                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 font-black shadow-sm">{r.name[0]}</div>
                                            <div>
                                                <p className="font-black text-slate-800">{r.name} <span className="text-xs text-slate-400 font-bold ml-2">{r.roll}</span></p>
                                                <p className="text-xs font-medium text-slate-500 mt-0.5">{r.reason} • {r.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <p className="text-xl font-black text-red-600 tracking-tight">₹{r.amount}</p>
                                            <div className="flex gap-2">
                                                <button onClick={() => processRefund(r.id, 'approve')} className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle2 size={18} /></button>
                                                <button onClick={() => processRefund(r.id, 'reject')} className="p-2.5 bg-red-100 text-red-700 rounded-xl hover:bg-red-600 hover:text-white transition-all"><Undo2 size={18} /></button>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-10 text-slate-400 font-bold">No active refund requests found.</div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* 4. BULK TOOLS */}
                    {activeTab === 'tools' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-300">
                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-[2.5rem] text-white">
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6"><FileText /></div>
                                <h3 className="text-xl font-black mb-2">Bulk Receipt Batch</h3>
                                <p className="text-blue-100 text-sm mb-8 opacity-80 leading-relaxed">Auto-generate and email PDF receipts to 42 students who paid online today.</p>
                                <button onClick={() => alert("Batch Started")} className="w-full py-4 bg-white text-blue-700 rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform">Start Batch Processing</button>
                            </div>
                            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
                                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-6"><Send /></div>
                                <h3 className="text-xl font-black mb-2">Fee Reminder SMS</h3>
                                <p className="text-slate-400 text-sm mb-8 opacity-80 leading-relaxed">Send personalized fee due alerts via integrated SMS API to all defaulters.</p>
                                <button onClick={() => alert("SMS Sent")} className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform">Broadcast SMS to All</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* --- SIDEBAR SUMMARY --- */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-300">
                        <div className="flex justify-between items-start mb-10">
                            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                                <IndianRupee size={24} className="text-emerald-400" />
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Status</p>
                                <p className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Live System</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Live Collection Tracker</h4>
                                <p className="text-5xl font-black tracking-tighter italic">₹84,200</p>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-white/10">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400 font-bold">Online Payments</span>
                                    <span className="font-black">₹71,800</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400 font-bold">Cash in Hand</span>
                                    <span className="font-black">₹12,400</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 p-6 rounded-[2rem]">
                        <div className="flex items-center gap-3 mb-3 text-blue-700">
                            <Settings size={18} />
                            <h4 className="text-xs font-black uppercase tracking-widest">Accounting Tips</h4>
                        </div>
                        <p className="text-xs font-medium text-blue-600 leading-relaxed italic">
                            "Remember to export the daily log before 5:00 PM to sync with the central bank server."
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Fees;
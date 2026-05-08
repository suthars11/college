import React, { useState } from 'react';
import {
    Clock, LogOut, Download, TrendingUp, Calendar,
    Bell, Send, UserMinus, History,
    PieChart, MessageSquare, Receipt, Printer, X
} from 'lucide-react';

const HRM = () => {
    const [isClockedIn, setIsClockedIn] = useState(true);
    const [leaveData, setLeaveData] = useState({ type: 'Casual Leave (CL)', start: '', end: '', reason: '' });
    const [complaint, setComplaint] = useState("");

    const [leaveHistory, setLeaveHistory] = useState([
        { id: 1, type: 'Sick Leave (SL)', start: '2024-03-10', end: '2024-03-11', status: 'Approved' },
        { id: 2, type: 'Earned Leave (EL)', start: '2024-02-15', end: '2024-02-20', status: 'Rejected' },
        { id: 3, type: 'Casual Leave (CL)', start: '2024-01-05', end: '2024-01-05', status: 'Approved' },
        { id: 4, type: 'Comp-Off', start: '2023-12-20', end: '2023-12-21', status: 'Approved' },
        { id: 5, type: 'Sick Leave (SL)', start: '2023-11-12', end: '2023-11-13', status: 'Approved' },
        { id: 6, type: 'Earned Leave (EL)', start: '2023-10-01', end: '2023-10-07', status: 'Approved' },
        { id: 7, type: 'Casual Leave (CL)', start: '2023-09-15', end: '2023-09-15', status: 'Rejected' },
        { id: 8, type: 'Sick Leave (SL)', start: '2023-08-20', end: '2023-08-21', status: 'Approved' },
    ]);

    const payoutHistory = [
        { month: 'March 2026', amount: '₹45,000', date: '01/04/2026', status: 'Processed' },
        { month: 'February 2026', amount: '₹45,000', date: '01/03/2026', status: 'Paid' },
        { month: 'January 2026', amount: '₹42,500', date: '01/02/2026', status: 'Paid' },
        { month: 'December 2025', amount: '₹42,500', date: '01/01/2026', status: 'Paid' },
        { month: 'November 2025', amount: '₹42,500', date: '01/12/2025', status: 'Paid' },
        { month: 'October 2025', amount: '₹40,000', date: '01/11/2025', status: 'Paid' },
        { month: 'September 2025', amount: '₹40,000', date: '01/10/2025', status: 'Paid' },
        { month: 'August 2025', amount: '₹40,000', date: '01/09/2025', status: 'Paid' },
    ].sort((a, b) => {
        const parseDate = (dateStr) => {
            const [day, month, year] = dateStr.split('/');
            return new Date(year, month - 1, day);
        };
        return parseDate(b.date) - parseDate(a.date); 
    });

    // 2. Expanded Dummy Data
    const notifications = [
        { id: 1, text: "System Update: March Salary slips are now available.", date: "2026-03-27", time: "10:30 AM" },
        { id: 2, text: "Holiday Notice: Office remains closed on April 14th.", date: "2026-03-26", time: "02:15 PM" },
        { id: 3, text: "Policy Update: Updated Leave policy is in effect from April.", date: "2026-03-25", time: "09:00 AM" },
        { id: 3, text: "Policy Update: Updated Leave policy is in effect from April.", date: "2026-03-25", time: "10:00 AM" },
        { id: 4, text: "Performance Review: Q1 reviews scheduled for next week.", date: "2026-03-24", time: "11:45 AM" },
        { id: 5, text: "IT Alert: Scheduled maintenance on Saturday midnight.", date: "2026-03-23", time: "05:30 PM" },
        { id: 6, text: "Event: Monthly Townhall at 4 PM today.", date: "2026-03-22", time: "01:00 PM" },
        { id: 7, text: "Reminder: Update your emergency contact details.", date: "2026-03-21", time: "10:00 AM" },
        { id: 8, text: "Safety: Fire drill scheduled for Wednesday morning.", date: "2026-03-20", time: "08:20 AM" }
    ].sort((a, b) => {
        const dateTimeA = new Date(`${a.date} ${a.time}`);
        const dateTimeB = new Date(`${b.date} ${b.time}`);
        return dateTimeB - dateTimeA; 
    });

    const handleLeaveSubmit = (e) => {
        e.preventDefault();
        if (window.confirm("Submit this leave application?")) {
            const newEntry = { id: Date.now(), ...leaveData, status: 'Pending' };
            setLeaveHistory([newEntry, ...leaveHistory]);
            setLeaveData({ type: 'Casual Leave (CL)', start: '', end: '', reason: '' });
            alert("Application submitted!");
        }
    };

    const handleComplaintSubmit = (e) => {
        e.preventDefault();
        alert("Complaint registered. Ticket ID: #" + Math.floor(Math.random() * 10000));
        setComplaint("");
    };

    const scrollBarClass = "overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent pr-2";

    return (
        <div className="p-4 lg:p-6 space-y-6 animate-in fade-in duration-500 max-w-[1600px] mx-auto bg-[#f8fafc]">

            {/* TOP ROW: ATTENDANCE & STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isClockedIn ? 'bg-blue-50 text-[#2563eb]' : 'bg-slate-100 text-slate-400'}`}>
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase">Self Attendance</p>
                        <p className="text-base font-bold text-slate-800">{isClockedIn ? "09:15 AM" : "--:--"}</p>
                    </div>
                </div>

                <button onClick={() => setIsClockedIn(!isClockedIn)}
                    className={`p-5 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${isClockedIn ? 'bg-orange-500 shadow-orange-100 hover:bg-orange-600' : 'bg-emerald-500 shadow-emerald-100 hover:bg-emerald-600'}`}>
                    <LogOut size={18} />
                    {isClockedIn ? "Mark Clock Out" : "Mark Clock In"}
                </button>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase">Performance</p>
                        <p className="text-base font-bold text-slate-800">94.2% (Excellent)</p>
                    </div>
                </div>

                <button onClick={() => window.print()} className="bg-[#2563eb] p-5 rounded-2xl font-bold text-white hover:bg-blue-700 shadow-lg shadow-blue-100 flex items-center justify-center gap-2">
                    <Printer size={18} /> Print Summary
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                <div className="lg:col-span-4 space-y-6">
                    <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                            <Receipt size={20} className="text-[#2563eb]" />
                            <h3>Salary & Payouts</h3>
                        </div>
                        <div className={`max-h-[350px] ${scrollBarClass} space-y-3`}>
                            {payoutHistory.map((pay, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <div>
                                        <p className="text-sm font-bold text-slate-700">{pay.month}</p>
                                        <p className="text-[10px] text-slate-400">{pay.date}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-sm font-black text-slate-800">{pay.amount}</p>
                                        <button className="text-[#2563eb] hover:bg-blue-100 p-1.5 rounded-lg">
                                            <Download size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
                            <Bell size={20} className="text-orange-500" />
                            <h3>Admin Notifications</h3>
                        </div>
                        <div className={`max-h-[300px] ${scrollBarClass} space-y-3`}>
                            {notifications.map((note) => (
                                <div key={note.id} className="p-3 bg-blue-50/50 rounded-xl border-l-4 border-[#2563eb] transition-all hover:bg-blue-50">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider">
                                            {note.date}
                                        </span>
                                        <span className="text-[9px] text-slate-400 font-medium">
                                            {note.time}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-blue-900 font-medium leading-relaxed">
                                        {note.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <form onSubmit={handleComplaintSubmit} className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                            <div className="flex items-center gap-2 font-bold text-slate-700 text-sm">
                                <MessageSquare size={16} /> <h4>Register Complaint</h4>
                            </div>
                            <textarea
                                required
                                value={complaint}
                                onChange={(e) => setComplaint(e.target.value)}
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs h-20 outline-none focus:ring-2 focus:ring-blue-100 resize-none"
                                placeholder="Describe your issue..."
                            />
                            <button className="w-full py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-black">Submit Ticket</button>
                        </form>
                    </section>
                </div>

                <div className="lg:col-span-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-2 mb-6 font-bold text-slate-800">
                                <PieChart size={20} className="text-[#2563eb]" />
                                <h3>Leave Balance</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {[{ l: 'Casual', v: '12/15', c: 'text-blue-600' }, { l: 'Sick', v: '08/10', c: 'text-orange-600' }, { l: 'Earned', v: '20/25', c: 'text-emerald-600' }, { l: 'LWP', v: '0', c: 'text-slate-600' }].map((b, i) => (
                                    <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{b.l}</p>
                                        <p className={`text-xl font-black ${b.c}`}>{b.v}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
                                <Calendar size={20} className="text-[#2563eb]" />
                                <h3>Apply Leave</h3>
                            </div>
                            <form onSubmit={handleLeaveSubmit} className="space-y-3">
                                <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                                    value={leaveData.type} onChange={e => setLeaveData({ ...leaveData, type: e.target.value })}>
                                    <option>Casual Leave (CL)</option>
                                    <option>Sick Leave (SL)</option>
                                    <option>Earned Leave (EL)</option>
                                    <option>Leave Without Pay (LWP)</option>
                                </select>
                                <div className="grid grid-cols-2 gap-2">
                                    <input type="date" required className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-100"
                                        value={leaveData.start} onChange={e => setLeaveData({ ...leaveData, start: e.target.value })} />
                                    <input type="date" required className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-100"
                                        value={leaveData.end} onChange={e => setLeaveData({ ...leaveData, end: e.target.value })} />
                                </div>
                                <textarea required placeholder="Reason..." className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs h-20 outline-none focus:ring-2 focus:ring-blue-100 resize-none"
                                    value={leaveData.reason} onChange={e => setLeaveData({ ...leaveData, reason: e.target.value })} />
                                <button type="submit" className="w-full bg-[#2563eb] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md">
                                    <Send size={16} /> Submit
                                </button>
                            </form>
                        </section>
                    </div>

                    <section className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-slate-50 font-bold text-slate-800 flex items-center gap-2 bg-white sticky top-0 z-10">
                            <History size={20} className="text-slate-400" />
                            <h3>Recent Leave Activity</h3>
                        </div>
                        <div className={`max-h-[400px] ${scrollBarClass}`}>
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Type</th>
                                        <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase">Dates</th>
                                        <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {leaveHistory.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-slate-700 text-xs">{item.type}</td>
                                            <td className="px-6 py-4 text-[11px] text-slate-500 whitespace-nowrap">{item.start} — {item.end}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tight ${item.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                                                        item.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4 text-center sm:text-left">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-red-500 shrink-0">
                                <UserMinus size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-red-900 text-sm">Resignation</h3>
                                <p className="text-[11px] text-red-700/70 font-medium">Initiate formal exit process and notice period.</p>
                            </div>
                        </div>
                        <button onClick={() => window.confirm("Are you sure?")} className="w-full sm:w-auto px-8 py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100">
                            Apply Now
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default HRM;
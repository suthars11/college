import React, { useMemo, useState } from 'react';
import {
    CircleDollarSign,
    Hourglass,
    BarChart3,
    AlertCircle,
    Clock,
    XCircle,
    CalendarDays,
    ArrowUpRight
} from 'lucide-react';
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    Legend
} from 'recharts';

const DUMMY_TRANSACTIONS = [
    { id: 1045, student: "Rahul Sharma", class: "10-B", mode: "Online", amount: 12500, status: "Success", timestamp: new Date('2026-03-28T14:20:00') },
    { id: 1044, student: "Sneha Gupta", class: "12-A", mode: "Cash", amount: 25000, status: "Success", timestamp: new Date('2026-03-28T13:15:00') },
    { id: 1043, student: "Arjun Mehra", class: "9-C", mode: "Online", amount: 8200, status: "Failed", timestamp: new Date('2026-03-28T12:05:00') },
    { id: 1042, student: "Priya Das", class: "7-A", mode: "Online", amount: 15000, status: "Success", timestamp: new Date('2026-03-28T10:30:00') },
    { id: 1041, student: "Vikram Singh", class: "11-B", mode: "Online", amount: 11000, status: "Failed", timestamp: new Date('2026-03-27T16:45:00') },
    { id: 1040, student: "Ananya Ray", class: "5-B", mode: "Cash", amount: 6500, status: "Success", timestamp: new Date('2026-03-27T14:20:00') },
    { id: 1039, student: "Rohan Varma", class: "8-D", mode: "Online", amount: 9800, status: "Failed", timestamp: new Date('2026-03-27T11:10:00') },
    { id: 1038, student: "Ishita Paul", class: "10-A", mode: "Online", amount: 12500, status: "Success", timestamp: new Date('2026-03-27T09:00:00') },
];

const MONTHLY_DATA = [
    { month: 'Oct', collection: 420000, target: 400000 },
    { month: 'Nov', collection: 380000, target: 410000 },
    { month: 'Dec', collection: 510000, target: 450000 },
    { month: 'Jan', collection: 620000, target: 500000 },
    { month: 'Feb', collection: 480000, target: 520000 },
    { month: 'Mar', collection: 550000, target: 550000 },
];
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-slate-100 ring-1 ring-black/5">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{label}</p>
                <div className="space-y-1">
                    <div className="flex justify-between gap-8 items-center">
                        <span className="text-xs font-bold text-slate-600">Collection</span>
                        <span className="text-sm font-black text-blue-600">₹{(payload[0].value / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="flex justify-between gap-8 items-center">
                        <span className="text-xs font-bold text-slate-600">Target</span>
                        <span className="text-sm font-black text-indigo-400">₹{(payload[1].value / 1000).toFixed(1)}k</span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const AccountantDashboard = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    // 1. FIXED: Sorting transactions by Date (Newest first)
    const sortedTransactions = useMemo(() =>
        [...DUMMY_TRANSACTIONS].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()),
        []);

    // 2. FIXED: Displaying Date + Time for activity logs
    const formatDateTime = (date) => {
        const datePart = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        const timePart = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `${datePart}, ${timePart}`;
    };

    const stats = [
        { label: "1. Today's Collection", val: "₹52,500", icon: <CircleDollarSign size={20} />, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "2. Monthly Summary", val: "₹5.5L", icon: <BarChart3 size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "3. Instalment Tracking", val: "42 Active", icon: <CalendarDays size={20} />, color: "text-indigo-600", bg: "bg-indigo-50" },
        { label: "4. Pending Dues", val: "₹2,15,000", icon: <Hourglass size={20} />, color: "text-amber-600", bg: "bg-amber-50" },
        { label: "5. Failed Transactions", val: "03", icon: <XCircle size={20} />, color: "text-red-600", bg: "bg-red-50" },
    ];

    return (
        <div className="p-6 bg-slate-50 min-h-screen font-sans">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Accountant Financial Panel</h1>
                    <p className="text-slate-500 text-sm font-medium">Real-time revenue & collection monitoring </p>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors">
                    <ArrowUpRight size={16} /> Export Transaction Logs
                </button>
            </div>

            {/* Core Operational Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className={`w-10 h-10 flex items-center justify-center ${stat.bg} ${stat.color} rounded-xl mb-3`}>
                            {stat.icon}
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className={`text-lg font-black ${stat.color}`}>{stat.val ?? "Not found"}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Monthly Collection Summary with Fixed Bar + Line Graph */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                        <div>
                            <h3 className="text-xl font-black text-slate-800 tracking-tight">Financial Performance</h3>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Revenue vs. Projections</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-gradient-to-t from-blue-700 to-blue-400 rounded-full shadow-sm" />
                                <span className="text-[10px] font-black text-slate-500 uppercase">Collection</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-1 bg-indigo-400 rounded-full" />
                                <span className="text-[10px] font-black text-slate-500 uppercase">Target</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-[350px] w-full">
                        {(!MONTHLY_DATA || MONTHLY_DATA.length === 0) && (
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
                                <BarChart3 size={40} className="text-slate-300 mb-2" />
                                <p className="text-sm font-bold text-slate-500">No Financial Records Found</p>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Data will appear once transactions begin</p>
                            </div>
                        )}
                        <ResponsiveContainer width="100%" height="100%">
                            
                            <ComposedChart data={MONTHLY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    {/* Soft Gradient for the Bars */}
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.9} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4} />
                                    </linearGradient>
                                    <linearGradient id="inactiveGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#cbd5e1" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#f1f5f9" stopOpacity={0.5} />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />

                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 800 }}
                                    dy={15}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                                    tickFormatter={(value) => `₹${value / 1000}k`}
                                />

                                <Tooltip
                                    content={<CustomTooltip />}
                                    cursor={{ fill: '#f8fafc', radius: 10 }}
                                />

                                {/* Main Bar Data */}
                                <Bar
                                    dataKey="collection"
                                    radius={[10, 10, 0, 0]}
                                    barSize={40}
                                    animationDuration={1500}
                                >
                                    {MONTHLY_DATA.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={index === MONTHLY_DATA.length - 1 ? 'url(#barGradient)' : 'url(#inactiveGradient)'}
                                            className="transition-all duration-300 hover:opacity-80"
                                        />
                                    ))}
                                </Bar>

                                {/* Smooth Target Line */}
                                <Line
                                    type="monotone"
                                    dataKey="target"
                                    stroke="#818cf8"
                                    strokeWidth={4}
                                    dot={{ r: 6, fill: '#fff', strokeWidth: 3, stroke: '#818cf8' }}
                                    activeDot={{ r: 8, strokeWidth: 0, fill: '#4338ca' }}
                                    shadow="0 10px 15px rgba(0,0,0,0.2)"
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity Feed - Sorted by Date */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="text-md font-bold text-slate-800 flex items-center gap-2">
                            <Clock size={18} className="text-slate-400" /> Recent Activity
                        </h3>
                        <span className="text-[10px] bg-red-50 text-red-600 px-2 py-1 rounded-lg font-black uppercase">Live Logs</span>
                    </div>

                    <div className="flex-1 overflow-y-auto max-h-[480px] p-4 space-y-3 custom-scrollbar">
                        {/* Check if there are transactions */}
                        {sortedTransactions.length > 0 ? (
                            sortedTransactions.map((tx) => (
                                <div key={tx.id} className={`group p-4 rounded-2xl border transition-all duration-200 ${tx.status === 'Failed' ? 'border-red-100 bg-red-50/20' : 'border-slate-50 hover:border-blue-100 hover:bg-blue-50/30'}`}>
                                    <div className="flex justify-between items-start">
                                        <div className="flex gap-3">
                                            <div className={`mt-1 w-2 h-2 rounded-full ${tx.status === 'Success' ? 'bg-emerald-500' : 'bg-red-500 animate-pulse'}`} />
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{tx.student}</p>
                                                <p className="text-[11px] text-slate-400 font-medium">#{tx.id} • {tx.mode} </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-sm font-black ${tx.status === 'Success' ? 'text-slate-700' : 'text-red-500'}`}>
                                                ₹{tx.amount.toLocaleString()}
                                            </p>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">
                                                {formatDateTime(tx.timestamp)}
                                            </p>
                                        </div>
                                    </div>
                                    {tx.status === 'Failed' && (
                                        <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-red-600">
                                            <AlertCircle size={10} /> Failed Transaction Alert
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            /* Empty State UI */
                            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                                <div className="bg-slate-100 p-4 rounded-full mb-4">
                                    <Hourglass className="text-slate-400" size={32} />
                                </div>
                                <h4 className="text-sm font-bold text-slate-800">No Transactions Found</h4>
                                <p className="text-xs text-slate-400 max-w-[180px] mt-1">
                                    There are no financial logs recorded for this period yet.
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="p-4 bg-slate-50/50 rounded-b-3xl mt-auto">
                        <button
                            onClick={() => setIsModalOpen(true)} // Open the modal
                            className="w-full py-2 text-xs font-bold text-blue-600 hover:underline"
                        >
                            View All Transactions →
                        </button>                    </div>
                </div>
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
            `}</style>
            {/* Full Transaction Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h2 className="text-xl font-black text-slate-800">Transaction History</h2>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">All successful and failed payments</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                            >
                                <XCircle size={24} className="text-slate-400" />
                            </button>
                        </div>

                        {/* Modal Content - Table */}
                        <div className="overflow-auto p-6 flex-1">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                                        <th className="pb-4">Transaction ID</th>
                                        <th className="pb-4">Student Name</th>
                                        <th className="pb-4">Class</th>
                                        <th className="pb-4">Amount</th>
                                        <th className="pb-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {sortedTransactions.map((tx) => (
                                        <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                            <td className="py-4 font-mono font-bold text-slate-500">#{tx.id}</td>
                                            <td className="py-4 font-bold text-slate-800">{tx.student}</td>
                                            <td className="py-4 font-bold text-slate-500">{tx.class}</td>
                                            <td className="py-4 font-black text-blue-600">₹{tx.amount.toLocaleString()}</td>
                                            <td className="py-4">
                                                <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${tx.status === 'Success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                                                    }`}>
                                                    {tx.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                            <p className="text-[10px] text-slate-400 font-bold uppercase">End of Records</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountantDashboard;
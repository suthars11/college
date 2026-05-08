import React, { useState } from 'react';

const StudentDuesList = () => {
    const [students, setStudents] = useState([
        { id: 'STU001', name: 'Aarav Kumar', class: 'X-A', total: 50000, paid: 35000, dues: 15000, status: 'Active', lateFee: 0 },
        { id: 'STU002', name: 'Ishaan Sharma', class: 'X-B', total: 50000, paid: 50000, dues: 0, status: 'Active', lateFee: 0 },
        { id: 'STU003', name: 'Saanvi Patel', class: 'IX-C', total: 45000, paid: 10000, dues: 35000, status: 'Inactive', lateFee: 500 },
        { id: 'STU004', name: 'Anjali Singh', class: 'XI-B', total: 60000, paid: 20000, dues: 40000, status: 'Inactive', lateFee: 1200 },
        { id: 'STU005', name: 'Rohan Verma', class: 'XII-A', total: 55000, paid: 45000, dues: 10000, status: 'Active', lateFee: 0 },
        { id: 'STU006', name: 'Aditya Reddy', class: 'X-A', total: 50000, paid: 0, dues: 50000, status: 'Inactive', lateFee: 1500 },
        { id: 'STU007', name: 'Meera Joshi', class: 'VIII-B', total: 40000, paid: 38000, dues: 2000, status: 'Active', lateFee: 0 },
        { id: 'STU008', name: 'Kabir Malhotra', class: 'XI-C', total: 60000, paid: 30000, dues: 30000, status: 'Inactive', lateFee: 800 },
        { id: 'STU009', name: 'Zoya Khan', class: 'IX-A', total: 45000, paid: 45000, dues: 0, status: 'Active', lateFee: 0 },
        { id: 'STU010', name: 'Neha Iyer', class: 'XII-A', total: 55000, paid: 40000, dues: 15000, status: 'Active', lateFee: 0 },
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Fee Pending List</h1>
                    <p className="text-slate-500 text-sm">Manage student dues and send automated reminders</p>
                </div>
                <button className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-100 transition">
                    Send Bulk SMS Reminders
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="p-5 font-semibold">Student</th>
                            <th className="p-5 font-semibold">Fee Structure</th>
                            <th className="p-5 font-semibold">Paid Amount</th>
                            <th className="p-5 font-semibold">Remaining Dues</th>
                            <th className="p-5 font-semibold">Status</th>
                            <th className="p-5 font-semibold">Late Fee</th>
                            <th className="p-5 font-semibold text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {students.length > 0 ? (
                            students.map((s) => (
                                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="p-5">
                                        <div className="font-bold text-slate-800">{s.name}</div>
                                        <div className="text-xs text-slate-400">{s.id} • Class {s.class}</div>
                                    </td>
                                    <td className="p-5 text-slate-600 font-medium">₹{s.total}</td>
                                    <td className="p-5 text-emerald-600 font-medium">₹{s.paid}</td>
                                    <td className="p-5">
                                        <span className="text-lg font-bold text-red-500">₹{s.dues}</span>
                                    </td>
                                    <td className="p-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${s.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                                            }`}>
                                            {s.status}
                                        </span>
                                    </td>
                                    <td className="p-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${s.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                                            }`}>
                                            ₹{s.lateFee}
                                        </span>
                                    </td>
                                    <td className="p-5 text-center">
                                        <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition">
                                            Send Alert
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (<tr>
                            <td colSpan={7} className="p-20 text-center">
                                <div className="flex flex-col items-center justify-center">
                                    <div className="bg-slate-50 p-4 rounded-full mb-4">
                                        {/* Using an icon from lucide-react if you have it */}
                                        <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-slate-800 font-bold">No Students Found</h3>
                                    <p className="text-slate-400 text-xs mt-1">Try adjusting your search or filters to find what you're looking for.</p>
                                </div>
                            </td>
                        </tr>)}
                       
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentDuesList;
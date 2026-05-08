import React, { useState, useMemo } from 'react';
import {
    Download,
    FileText,
    Calendar,
    Clock,
    Filter,
    ChevronRight,
    ArrowUpRight,
    Briefcase,
    Building,
    X,
    Printer // Added missing import
} from 'lucide-react';

// Mock data based on the Accountant's payroll/HRM support 
const INITIAL_STAFF_DATA = [
    { id: 'T001', name: 'Dr. Sameer Deshpande', role: 'Sr. Teacher', base: 55000, ot: 12, bonus: 2000, advance: 0, date: '2026-03-01' },
    { id: 'S005', name: 'Mahesh Patil', role: 'Office Admin', base: 28000, ot: 25, bonus: 0, advance: 500, date: '2026-03-01' },
    { id: 'T002', name: 'Anjali Rao', role: 'Primary Teacher', base: 42000, ot: 0, bonus: 1000, advance: 0, date: '2026-02-15' },
    { id: 'T003', name: 'Rajesh Khanna', role: 'Secondary Teacher', base: 48000, ot: 5, bonus: 500, advance: 0, date: '2026-03-01' },
    { id: 'T004', name: 'Sunita Williams', role: 'Primary Teacher', base: 41000, ot: 8, bonus: 0, advance: 1000, date: '2026-03-01' },
    { id: 'T005', name: 'Amit Shah', role: 'Sr. Teacher', base: 56000, ot: 0, bonus: 2500, advance: 0, date: '2026-03-01' },
    { id: 'S010', name: 'Abhishek Upmanyu', role: 'Maintenance', base: 19000, ot: 25, bonus: 0, advance: 0, date: '2026-03-01' },
];

const Payroll = () => {
    const [selectedMonth, setSelectedMonth] = useState("03");
    const [selectedYear, setSelectedYear] = useState("2026");
    const [staffData, setStaffData] = useState(INITIAL_STAFF_DATA);
    const [viewingSlip, setViewingSlip] = useState(null);

    const processPayroll = (staff) => {
        if (!staff) return {};
        const pfEsiRate = 0.12;
        const otRate = 300;
        const otAmount = (staff.ot || 0) * otRate; // Specifically calculated for slip
        const pf = (staff.base * pfEsiRate);       // Specifically calculated for slip

        const deductions = pf + (staff.advance || 0);
        const earnings = otAmount + (staff.bonus || 0);
        const net = staff.base + earnings - deductions;

        // BUG FIX: Included 'otAmount' and 'pf' in the return object
        return { net, deductions, earnings, otAmount, pf };
    };

    const transferDate = useMemo(() => {
        const date = new Date(parseInt(selectedYear), parseInt(selectedMonth), 5);
        return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    }, [selectedMonth, selectedYear]);

    const filteredStaff = useMemo(() => {
        return staffData.filter(s => {
            const date = new Date(s.date);
            return (date.getMonth() + 1).toString().padStart(2, '0') === selectedMonth &&
                date.getFullYear().toString() === selectedYear;
        });
    }, [selectedMonth, selectedYear, staffData]);

    const handleExportLogs = () => {
        const csvRows = [
            ["Staff ID", "Name", "Role", "Base Salary", "OT Hours", "Deductions", "Earnings", "Net Payable"],
            ...filteredStaff.map(s => {
                const { net, deductions, earnings } = processPayroll(s);
                return [s.id, s.name, s.role, s.base, s.ot, deductions, earnings, net];
            })
        ];
        downloadCSV(csvRows, `Payroll_Full_Logs_${selectedMonth}_${selectedYear}`);
    };
    

    const handleBankReport = () => {
        const csvRows = [
            ["Account Name", "Employee ID", "Bank Account", "Branch Code", "Disbursement Amount"],
            ...filteredStaff.map(s => {
                const { net } = processPayroll(s);
                return [s.name, s.id, "XXXXXXXXXXXX", "SBIN0001", Math.round(net)];
            })
        ];
        downloadCSV(csvRows, `Bank_Transfer_Report_${selectedMonth}_${selectedYear}`);
    };

    const handleAdvanceAdjust = (id) => {
        const amount = prompt("Enter Adjustment Amount (e.g., 500 or -500):");
        if (amount && !isNaN(amount)) {
            setStaffData(prev => prev.map(s => s.id === id ? { ...s, advance: s.advance + parseFloat(amount) } : s));
        }
    };

    const downloadCSV = (rows, filename) => {
        const content = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
        const link = document.createElement("a");
        link.setAttribute("href", encodeURI(content));
        link.setAttribute("download", `${filename}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="p-8 bg-slate-50 min-h-screen font-sans">
            <div className="flex flex-col lg:flex-row justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-8 gap-4">
                {/* Title Section */}
                <div className="text-center lg:text-left">
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Salary & Payroll Support</h1>
                    <p className="text-slate-500 text-sm font-medium">Accounting Control & Transaction Monitoring</p>
                </div>

                {/* Buttons Section */}
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                    <button onClick={handleBankReport} className="w-full sm:w-auto bg-emerald-600 text-white px-5 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
                        <Building size={18} /> Bank Transfer Report
                    </button>

                    <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200 w-full sm:w-auto justify-center">
                        <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="bg-transparent text-xs font-bold px-3 py-2 outline-none cursor-pointer">
                            <option value="01">January</option>
                            <option value="02">February</option>
                            {/* ... other options */}
                        </select>
                        <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="bg-transparent text-xs font-bold px-3 py-2 border-l border-slate-300 outline-none cursor-pointer">
                            <option value="2025">2025</option>
                            <option value="2026">2026</option>
                        </select>
                    </div>

                    <button onClick={handleExportLogs} className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                        <ArrowUpRight size={18} /> Export Logs
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                        <tr>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Staff Information</th>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Base Salary</th>
                            <th className="p-6 text-[10px] font-black text-blue-500 uppercase tracking-widest text-center bg-blue-50/30">OT (Hours)</th>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Earnings (Bonus/OT)</th>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Deductions (PF/Adv)</th>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Net Payable</th>
                            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filteredStaff.map((s) => {
                            const { net, deductions, earnings } = processPayroll(s);
                            return (
                                <tr key={s.id} className="hover:bg-blue-50/30 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500 text-xs">{s.name.charAt(0)}</div>
                                            <div>
                                                <div className="font-black text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{s.name}</div>
                                                <div className="text-xs text-slate-400 font-bold uppercase">{s.id} • {s.role}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6 text-center text-slate-600 font-bold">₹{s.base.toLocaleString()}</td>
                                    <td className="p-6 text-center bg-blue-50/20">
                                        <div className="flex items-center justify-center gap-1 font-black text-blue-600"><Clock size={14} /><span>{s.ot} hrs</span></div>
                                    </td>
                                    <td className="p-6 text-center text-emerald-600 font-bold">+₹{earnings.toLocaleString()}</td>
                                    <td className="p-6 text-center text-red-500 font-bold">
                                        -₹{deductions.toLocaleString()}
                                        {s.advance > 0 && <div className="text-[9px] text-red-400">Incl. ₹{s.advance} Advance</div>}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="text-lg font-black text-slate-800 tracking-tight">₹{Math.round(net).toLocaleString()}</div>
                                        <div className="text-[10px] text-emerald-500 font-black uppercase tracking-tighter">Ready for Release</div>
                                    </td>
                                    <td className="p-6 text-center space-x-2">
                                        <button onClick={() => handleAdvanceAdjust(s.id)} title="Adjustment" className="p-2 bg-slate-50 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all border border-transparent"><Briefcase size={18} /></button>
                                        <button
                                            onClick={() => setViewingSlip(s)}
                                            title="View Slip"
                                            className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all border border-transparent"
                                        >
                                            <FileText size={18} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                </div>
                <div className="p-4 bg-slate-50/50 border-t border-slate-50">
                    <p className="text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">Documentation Ref: Payroll Summary Report & Bank Transfer Generation</p>
                </div>
                {viewingSlip && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20">
                            {/* Modal Header */}
                            <div className="p-6 flex justify-between items-center border-b border-slate-100 bg-slate-50/50">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-600 rounded-xl text-white">
                                        <Building size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-slate-800 leading-none">Employee Pay Slip</h3>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ref: {selectedMonth}/{selectedYear}/{viewingSlip.id}</p>
                                    </div>
                                </div>
                                <button onClick={() => setViewingSlip(null)} className="p-2 hover:bg-white rounded-full text-slate-400 transition-all">
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Modal Body */}
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-10">
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-800">{viewingSlip.name}</h2>
                                        <p className="text-sm text-blue-600 font-bold">{viewingSlip.role}</p>
                                        <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-wider">Dept: Educational Support</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transfer Date</p>
                                        <p className="text-sm font-black text-slate-800">{transferDate}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">                                    {/* Earnings Column */}
                                    <div className="space-y-4">
                                        <h4 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] border-b border-emerald-100 pb-2">Earnings (+)</h4>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">Basic Salary</span>
                                            <span className="font-bold text-slate-800">₹{viewingSlip.base.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">OT ({viewingSlip.ot}h)</span>
                                            <span className="font-bold text-slate-800">₹{processPayroll(viewingSlip).otAmount.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">Bonus</span>
                                            <span className="font-bold text-slate-800">₹{viewingSlip.bonus.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Deductions Column */}
                                    <div className="space-y-4">
                                        <h4 className="text-[11px] font-black text-red-500 uppercase tracking-[0.2em] border-b border-red-100 pb-2">Deductions (-)</h4>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">PF & ESI (12%)</span>
                                            <span className="font-bold text-slate-800">₹{processPayroll(viewingSlip).pf.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500 font-medium">Advance Adj.</span>
                                            <span className="font-bold text-slate-800">₹{viewingSlip.advance.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Net Payable Footer */}
                                <div className="mt-10 p-6 bg-slate-900 rounded-[2rem] text-white flex justify-between items-center shadow-xl shadow-slate-200">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Net Payable Amount</p>
                                        <h3 className="text-3xl font-black tracking-tight">₹{Math.round(processPayroll(viewingSlip).net).toLocaleString()}</h3>
                                    </div>
                                    <div className="h-12 w-px bg-slate-700 mx-4 hidden sm:block"></div>
                                    <div className="hidden sm:block text-right">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Payment Mode</p>
                                        <p className="text-sm font-black text-emerald-400 italic underline decoration-2 underline-offset-4">Bank Transfer</p>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Actions */}
                            <div className="p-6 bg-slate-50 flex gap-3">
                                <button
                                    onClick={() => window.print()}
                                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all"
                                >
                                    <Printer size={18} /> Print Record
                                </button>
                                <button
                                    onClick={() => setViewingSlip(null)}
                                    className="flex-1 py-4 bg-blue-600 rounded-2xl text-white font-black text-sm hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                                >
                                    Close View
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payroll;
import React, { useState, useMemo } from 'react';
import {
    PlusCircle, Users, Receipt, Repeat,
    TrendingDown, ArrowUpRight, Search, Phone,
    Upload, Trash2, X, Eye, FileText,
    Building2, Coffee, Truck, PenTool, Calendar
} from 'lucide-react';

const RecurringSetup = ({ history }) => {
    const recurringItems = history.filter(item => item.recurring);
    return (
        <div className="bg-white p-6 rounded-2xl border max-h-[40vh] overflow-scroll border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-4 text-sm">
                <Repeat size={16} className="text-blue-600" /> Recurring Expense Setup
            </h4>
            <div className="space-y-3">
                {recurringItems.length > 0 ? (
                    // Using a Set or unique ID filter to avoid display duplicates if they exist in history
                    Array.from(new Map(recurringItems.map(item => [item.vendor, item])).values()).map(item => (
                        <div key={item.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <span className="text-xs font-bold text-slate-700">{item.vendor}</span>
                            <span className="text-xs font-bold text-blue-600">₹{item.amount.toLocaleString()}</span>
                        </div>
                    ))
                ) : (
                    <p className="text-[10px] text-slate-400 italic">No recurring expenses found.</p>
                )}
            </div>
        </div>
    );
};

const MonthlySummary = ({ history, totalExpenses }) => {
    const categoryTotals = history.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
        return acc;
    }, {});

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 text-sm">Monthly Expense Summary</h4>
            {Object.entries(categoryTotals).map(([cat, total]) => {
                const catPercentage = totalExpenses > 0 ? (total / totalExpenses) * 100 : 0;
                return (
                    <div key={cat} className="mb-3">
                        <div className="flex justify-between text-[10px] font-bold mb-1 uppercase text-slate-500">
                            <span>{cat}</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div
                                className="bg-blue-500 h-full transition-all duration-500"
                                style={{ width: `${catPercentage}%` }}
                            ></div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const RevenueComparison = ({ revenue, expenses }) => {
    const percentage = revenue > 0 ? ((expenses / revenue) * 100).toFixed(1) : 0;
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 text-sm text-center">Expense vs Revenue</h4>
            <div className="flex justify-between items-center px-2">
                <div className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Expenses</p>
                    <p className="text-sm font-bold text-red-500">{percentage}%</p>
                </div>
                <div className="h-8 w-[1px] bg-slate-100"></div>
                <div className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Revenue</p>
                    <p className="text-sm font-bold text-emerald-500">100%</p>
                </div>
            </div>
            <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-red-400 h-full transition-all duration-500" style={{ width: `${Math.min(percentage, 100)}%` }}></div>
            </div>
        </div>
    );
};

const Expenses = () => {
    const categories = [
        "Electricity", "Transport", "Lab Maintenance",
        "Events", "Stationary", "Catering", "Software Subscriptions"
    ];

    const [vendors] = useState([
        { id: 1, name: "City Power Corp", contact: "+91 98765 43210", category: "Electricity", icon: <Building2 size={14} /> },
        { id: 2, name: "Royal Travels", contact: "+91 88888 77777", category: "Transport", icon: <Truck size={14} /> },
        { id: 3, name: "Local Mart", contact: "+91 77777 66666", category: "Stationary", icon: <PenTool size={14} /> },
        { id: 4, name: "Green Leaf Catering", contact: "+91 99000 11223", category: "Catering", icon: <Coffee size={14} /> },
        { id: 5, name: "TechFlow Solutions", contact: "+91 91234 56789", category: "Lab Maintenance", icon: <Building2 size={14} /> }
    ]);

    const [expenseHistory, setExpenseHistory] = useState([
        { id: 101, category: "Electricity", vendor: "City Power Corp", amount: 45000, date: "2026-03-20", recurring: true, invoice: "INV-MAR-001.pdf" },
        { id: 102, category: "Stationary", vendor: "Local Mart", amount: 12000, date: "2026-03-22", recurring: false, invoice: "RCP-8821.pdf" },
        { id: 103, category: "Catering", vendor: "Green Leaf Catering", amount: 8500, date: "2026-03-24", recurring: false, invoice: "CATER_99.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 104, category: "Transport", vendor: "Royal Travels", amount: 15600, date: "2026-03-25", recurring: true, invoice: "TRIP_LOG_MAR.pdf" },
        { id: 105, category: "Lab Maintenance", vendor: "TechFlow Solutions", amount: 22000, date: "2026-03-27", recurring: false, invoice: "MAINT_440.pdf" }
    ]);

    const [formData, setFormData] = useState({
        category: "Electricity",
        vendor: "",
        amount: "",
        isRecurring: false,
        invoiceFile: null
    });

    const [vendorSearch, setVendorSearch] = useState("");
    const [selectedReceipt, setSelectedReceipt] = useState(null);

    const totalRevenue = 1450000;
    const totalExpenses = useMemo(() =>
        expenseHistory.reduce((acc, curr) => acc + Number(curr.amount), 0),
        [expenseHistory]);

    const filteredVendors = vendors.filter(v =>
        v.name.toLowerCase().includes(vendorSearch.toLowerCase()) ||
        v.category.toLowerCase().includes(vendorSearch.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.amount || !formData.vendor) return alert("Please select a vendor and enter an amount!");

        const newEntry = {
            id: Date.now(),
            category: formData.category,
            vendor: formData.vendor,
            amount: Number(formData.amount),
            recurring: formData.isRecurring,
            date: new Date().toISOString().split('T')[0],
            invoice: formData.invoiceFile ? formData.invoiceFile.name : "System_Generated_Receipt.pdf"
        };

        setExpenseHistory([newEntry, ...expenseHistory]);
        setFormData({ category: "Electricity", vendor: "", amount: "", isRecurring: false, invoiceFile: null });
        alert("Expense recorded successfully!");
    };

    const deleteExpense = (id) => {
        if (window.confirm("Are you sure you want to delete this expense history?")) {
            setExpenseHistory(expenseHistory.filter(exp => exp.id !== id));
        }
    };

    return (
        <div className="space-y-8 pb-10 animate-in fade-in duration-500 relative bg-slate-50/50 p-4 rounded-3xl">

            {/* Modal Overlay */}
            {selectedReceipt && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                <FileText className="text-blue-600" size={20} /> Document Preview
                            </h3>
                            <button onClick={() => setSelectedReceipt(null)} className="p-2 hover:bg-slate-100 rounded-full">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>
                        <div className="p-8 text-center space-y-4">
                            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-100">
                                <FileText size={40} />
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm">Invoice Reference</p>
                                <p className="font-bold text-slate-800">{selectedReceipt.invoice}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl text-left border border-slate-100">
                                <div className="flex justify-between text-xs mb-2 text-slate-400 font-bold uppercase">
                                    <span>Vendor</span>
                                    <span>Transaction</span>
                                </div>
                                <div className="flex justify-between text-sm font-bold text-slate-700">
                                    <span>{selectedReceipt.vendor}</span>
                                    <span className="text-red-600">₹{Number(selectedReceipt.amount).toLocaleString()}</span>
                                </div>
                            </div>
                            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition">
                                Download PDF Copy
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Receipt size={20} /></div>
                        <span className="text-emerald-500 text-xs font-bold flex items-center bg-emerald-50 px-2 py-1 rounded-full">
                            <ArrowUpRight size={14} /> +12.5%
                        </span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Monthly Revenue</p>
                    <h3 className="text-2xl font-bold text-slate-800">₹{totalRevenue.toLocaleString()}</h3>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg"><TrendingDown size={20} /></div>
                        <span className="text-red-500 text-xs font-bold flex items-center bg-red-50 px-2 py-1 rounded-full">High Spend</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Total Expenses</p>
                    <h3 className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</h3>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-lg flex flex-col justify-center border border-slate-800">
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Net Balance</p>
                    <h3 className="text-3xl font-bold text-emerald-400">₹{(totalRevenue - totalExpenses).toLocaleString()}</h3>
                    <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400" style={{ width: '75%' }}></div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-600 rounded-lg text-white">
                                <PlusCircle size={20} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">Record New Expense</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 transition"
                                >
                                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase">Select Vendor</label>
                                <select
                                    value={formData.vendor}
                                    onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="">Search or Select Vendor</option>
                                    {vendors.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase">Amount (INR)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                    <input
                                        type="number"
                                        value={formData.amount}
                                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                        placeholder="0.00"
                                        className="w-full p-3 pl-8 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            <div className="flex items-end">
                                <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-xl w-full hover:bg-slate-100 transition">
                                    <input
                                        type="checkbox"
                                        checked={formData.isRecurring}
                                        onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                                        className="w-4 h-4 text-blue-600 rounded border-slate-300"
                                    />
                                    <span className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                                        <Repeat size={16} className="text-blue-500" /> Recurring Monthly
                                    </span>
                                </label>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase">Attachment</label>
                                <div className="relative border-2 border-dashed border-slate-200 p-8 rounded-2xl text-center bg-slate-50 hover:bg-blue-50/50 hover:border-blue-200 transition cursor-pointer group">
                                    <input
                                        type="file"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={(e) => setFormData({ ...formData, invoiceFile: e.target.files[0] })}
                                    />
                                    <Upload className="text-slate-400 group-hover:text-blue-600 mx-auto transition-colors" size={28} />
                                    <span className="text-sm font-medium text-slate-500 block mt-2">
                                        {formData.invoiceFile ? (
                                            <span className="text-blue-600 font-bold">{formData.invoiceFile.name}</span>
                                        ) : "Drag and drop or click to upload invoice"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-8 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                            Confirm and Save Expense
                        </button>
                    </form>

                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm max-h-[90vh] overflow-scroll flex flex-col">
                        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
                            <button className="text-blue-600 text-xs font-bold hover:underline">Export CSV</button>
                        </div>
                        <div className="overflow-auto custom-scrollbar">
                            <table className="w-full text-left">
                                <thead className="sticky top-0 bg-white z-10">
                                    <tr className="text-slate-400 text-[10px] font-bold uppercase tracking-widest bg-slate-50/50">
                                        <th className="px-6 py-4">Date & ID</th>
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Vendor Details</th>
                                        <th className="px-6 py-4 text-right">Amount</th>
                                        <th className="px-6 py-4 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {expenseHistory.map((exp) => (
                                        <tr key={exp.id} className="hover:bg-slate-50/80 transition group">
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-bold text-slate-700">{exp.date}</p>
                                                <p className="text-[10px] text-slate-400 font-mono">#EXP-{exp.id.toString().slice(-4)}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">
                                                    {exp.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-bold text-slate-700">{exp.vendor}</p>
                                                {exp.recurring && (
                                                    <span className="text-[10px] text-blue-500 flex items-center gap-1 font-medium">
                                                        <Repeat size={10} /> Auto-renewing
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-red-600">
                                                ₹{Number(exp.amount).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => setSelectedReceipt(exp)}
                                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                        title="View Invoice"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteExpense(exp.id)}
                                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                            <Users size={18} className="text-blue-600" /> Vendor Directory
                        </h4>
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <input
                                type="text"
                                placeholder="Search vendors..."
                                value={vendorSearch}
                                onChange={(e) => setVendorSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredVendors.map(v => (
                                <div key={v.id} className="group p-3 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 transition">
                                    <div className="flex items-start justify-between">
                                        <div className="flex gap-3">
                                            <div className="mt-1 p-2 bg-white rounded-lg shadow-sm text-slate-400 group-hover:text-blue-600 transition-colors">
                                                {v.icon}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-700">{v.name}</p>
                                                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tight">{v.category}</p>
                                                <p className="text-[10px] text-slate-400 font-mono mt-1">{v.contact}</p>
                                            </div>
                                        </div>
                                        <a href={`tel:${v.contact}`} className="p-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-100 transition shadow-sm">
                                            <Phone size={12} />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <RevenueComparison revenue={totalRevenue} expenses={totalExpenses} />
                    <MonthlySummary history={expenseHistory} totalExpenses={totalExpenses} />
                    <RecurringSetup history={expenseHistory} />

                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl">
                        <h4 className="font-bold flex items-center gap-2 mb-2">
                            <Calendar size={18} /> Upcoming Recurring
                        </h4>
                        <p className="text-xs text-blue-100 mb-4">You have 2 recurring payments due soon.</p>
                        <div className="space-y-3">
                            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md border border-white/10">
                                <p className="text-[10px] font-bold uppercase opacity-60">Due Tomorrow</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold">City Power Corp</span>
                                    <span className="text-xs font-mono">₹45,000</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Expenses;
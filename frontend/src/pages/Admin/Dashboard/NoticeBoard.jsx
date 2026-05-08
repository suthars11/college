import React, { useState } from 'react';
import {
    Megaphone, Plus, Search, Filter,
    Trash2, Eye, Users, Clock, X, Send, Inbox
} from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

export default function DepartmentNoticeBoard() {
    // 1. State Management
    const [notices, setNotices] = useState([
        {
            id: 1,
            title: "Q3 Budget Allocation",
            category: "Finance",
            target: "Department Admin", // Notice sent TO you
            author: "Accountant",        // Notice sent BY them
            date: "2026-04-01",
            priority: "High"
        },
        {
            id: 2,
            title: "New Curriculum Guidelines",
            category: "Academic",
            target: "Department Admin",
            author: "Super Admin",
            date: "2026-04-02",
            priority: "Critical"
        }
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState("inbox"); // "inbox" or "sent"
    const [searchQuery, setSearchQuery] = useState("");

    // Create Notice State
    const [newNotice, setNewNotice] = useState({
        title: "",
        category: "General",
        target: "Teacher", // Who you are sending TO
        author: "Department Admin", // You
        priority: "Normal"
    });

    // 2. Handlers
    const handleCreateNotice = (e) => {
        e.preventDefault();
        const notice = {
            ...newNotice,
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
        };
        setNotices([notice, ...notices]);
        setIsModalOpen(false);
        toast.success(`Notice sent to ${notice.target}!`);
        // Reset form
        setNewNotice({ ...newNotice, title: "", target: "Teacher" });
    };

    const deleteNotice = (id) => {
        setNotices(notices.filter(n => n.id !== id));
        toast.error("Notice removed");
    };

    // 3. Logic: Filter notices based on Inbox (Received) vs Sent
    const filteredNotices = notices.filter(n => {
        const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase());

        if (viewMode === "inbox") {
            // Show notices sent TO Dept Admin BY others
            return matchesSearch && n.target === "Department Admin";
        } else {
            // Show notices sent BY Dept Admin
            return matchesSearch && n.author === "Department Admin";
        }
    });

    return (
        <div className="p-6 bg-slate-50 min-h-screen">
            <Toaster position="top-right" />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dept. Admin Workspace</h1>
                    <div className="flex gap-4 mt-2">
                        <button
                            onClick={() => setViewMode("inbox")}
                            className={`flex items-center gap-2 text-sm font-medium ${viewMode === 'inbox' ? 'text-blue-600' : 'text-slate-400'}`}
                        >
                            <Inbox className="w-4 h-4" /> Received Notices
                        </button>
                        <button
                            onClick={() => setViewMode("sent")}
                            className={`flex items-center gap-2 text-sm font-medium ${viewMode === 'sent' ? 'text-blue-600' : 'text-slate-400'}`}
                        >
                            <Send className="w-4 h-4" /> My Sent Notices
                        </button>
                    </div>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-100"
                >
                    <Plus className="w-5 h-5" /> Create Announcement
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search by title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-indigo-500 transition-all"
                />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {filteredNotices.length > 0 ? filteredNotices.map((notice) => (
                    <div key={notice.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-2 rounded-lg ${notice.priority === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                <Megaphone className="w-6 h-6" />
                            </div>
                            <div className="text-right">
                                <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                                    {viewMode === 'inbox' ? 'From' : 'Sent To'}
                                </span>
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                                    {viewMode === 'inbox' ? notice.author : notice.target}
                                </span>
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-800 mb-2">{notice.title}</h3>

                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" /> {notice.date}
                            </div>
                            <div className="px-2 py-0.5 bg-slate-50 rounded text-xs">
                                {notice.category}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-50 flex justify-end gap-2">
                            <button className="p-2 text-slate-400 hover:text-indigo-600"><Eye className="w-4 h-4" /></button>
                            <button className="p-2 text-slate-400 hover:text-red-600" onClick={() => deleteNotice(notice.id)}><Trash2 className="w-4 h-4" /></button>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-slate-200">
                        <p className="text-slate-400">No notices found in your {viewMode}.</p>
                    </div>
                )}
            </div>

            {/* Create Notice Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-800">Send New Notice</h2>
                            <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-slate-400" /></button>
                        </div>
                        <form onSubmit={handleCreateNotice} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Send Notice To:</label>
                                <select
                                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
                                    value={newNotice.target}
                                    onChange={e => setNewNotice({ ...newNotice, target: e.target.value })}
                                >
                                    <option>Teacher</option>
                                    <option>Accountant</option>
                                    <option>Super Admin</option>
                                    <option>Principal</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Title</label>
                                <input
                                    required type="text"
                                    placeholder="e.g., Department Meeting"
                                    className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    onChange={e => setNewNotice({ ...newNotice, title: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                                    <select
                                        className="w-full p-2.5 border border-slate-200 rounded-lg"
                                        onChange={e => setNewNotice({ ...newNotice, category: e.target.value })}
                                    >
                                        <option>General</option>
                                        <option>Academic</option>
                                        <option>Urgent</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Priority</label>
                                    <select
                                        className="w-full p-2.5 border border-slate-200 rounded-lg"
                                        onChange={e => setNewNotice({ ...newNotice, priority: e.target.value })}
                                    >
                                        <option>Normal</option>
                                        <option>High</option>
                                        <option>Critical</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                                <Send className="w-4 h-4" /> Dispatch Notice
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
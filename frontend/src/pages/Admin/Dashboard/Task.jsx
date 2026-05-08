import React, { useState, useEffect, useRef } from 'react';
import {
    Search,
    Plus,
    Filter,
    Calendar,
    Users,
    Ticket,
    Bell,
    CheckCircle2,
    Clock,
    AlertCircle,
    UserPlus,
    DoorOpen,
    IndianRupee,
    LayoutGrid,
    List,
    X,
    Edit3,
    Trash2,
    MessageCircle,
    Send,
    ChevronDown,
    Flag,
    MoreVertical,
    ChevronRight,
    Upload
} from 'lucide-react';

const TaskPage = () => {
    const [activeTab, setActiveTab] = useState('kanban');
    const [searchQuery, setSearchQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [tasks, setTasks] = useState([
        { id: 1, title: "Approve 12 new public admissions", status: "todo", category: "admission", priority: "high", due: "2026-04-05", assignee: "Self", description: "12 forms received via public portal." },
        { id: 2, title: "Review Class 9 leave requests (7 pending)", status: "progress", category: "leave", priority: "medium", due: "2026-04-04", assignee: "Self", description: "Urgent medical leaves." },
        { id: 3, title: "Resolve escalated complaint - Parent of Priya Patel", status: "review", category: "ticket", priority: "high", due: "2026-04-03", assignee: "Self", description: "Behaviour issue with teacher." },
        { id: 4, title: "Generate staff ID cards for 5 new teachers", status: "done", category: "staff", priority: "low", due: "2026-04-01", assignee: "Self", description: "Bulk print ready." },
        { id: 5, title: "Prepare PTM schedule for Class 7 & 8", status: "todo", category: "event", priority: "medium", due: "2026-04-10", assignee: "Self", description: "Parent slots booking open." },
        { id: 6, title: "Clear pending fees for 14 students", status: "progress", category: "fee", priority: "high", due: "2026-04-06", assignee: "Self", description: "Bulk SMS reminder sent." },
    ]);

    const [studentTasks, setStudentTasks] = useState([
        { id: 101, name: "Aarav Patil", class: "10 - A", task: "Issue Transfer Certificate", priority: "high", due: "Tomorrow" },
        { id: 102, name: "Meera Kulkarni", class: "8 - B", task: "Update medical records", priority: "medium", due: "Apr 8" },
        { id: 103, name: "Vihaan Deshmukh", class: "12 - C", task: "Confirm admission & generate roll no", priority: "high", due: "Today" },
    ]);

    const [tickets, setTickets] = useState([
        { id: 201, title: "Bus route change request", from: "Parent - Rakesh Jain", priority: "high", time: "2h ago" },
        { id: 202, title: "Teacher behaviour complaint", from: "Student - Class 9", priority: "medium", time: "Yesterday" },
        { id: 203, title: "Fee receipt not received", from: "Parent - Sneha Rao", priority: "low", time: "3d ago" },
    ]);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [newTask, setNewTask] = useState({ title: '', category: 'admission', priority: 'medium', due: '' });
    const [newComment, setNewComment] = useState('');

    // Fake comments for modal
    const [comments, setComments] = useState([
        { id: 1, user: "Principal", text: "Please approve by EOD.", time: "10:12 AM" },
        { id: 2, user: "Accountant", text: "Fee clearance pending for 3 students.", time: "Yesterday" },
    ]);

    // Filter tasks
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
        return matchesSearch && matchesPriority;
    });
    const [isOpen, setIsOpen] = useState(false);
    const [taskData, setTaskData] = useState({
        title: '',
        description: '',
        className: '',
        section: '',
        deadline: '',
        subject: ''
    });

    const handleAssignment = (e) => {
        e.preventDefault();
        // Logic to save to DB and trigger notifications 
        console.log("Task Assigned:", taskData);
        alert(`Task assigned to ${taskData.className}-${taskData.section}. Notifications sent to parents.`);
        setIsOpen(false);
    };

    const todoTasks = filteredTasks.filter(t => t.status === 'todo');
    const progressTasks = filteredTasks.filter(t => t.status === 'progress');
    const reviewTasks = filteredTasks.filter(t => t.status === 'review');
    const doneTasks = filteredTasks.filter(t => t.status === 'done');

    // Create new task
    const createNewTask = () => {
        if (!newTask.title) return;
        const task = {
            id: Date.now(),
            title: newTask.title,
            status: 'todo',
            category: newTask.category,
            priority: newTask.priority,
            due: newTask.due || '2026-04-15',
            assignee: 'Self',
            description: 'New task created by Department Admin.'
        };
        setTasks([task, ...tasks]);
        setShowCreateModal(false);
        setNewTask({ title: '', category: 'admission', priority: 'medium', due: '' });
    };

    // Open task detail modal
    const openTaskDetail = (task) => {
        setSelectedTask(task);
        setShowTaskModal(true);
    };

    // Update task status from modal
    const updateTaskStatus = (newStatus) => {
        setTasks(tasks.map(t => t.id === selectedTask.id ? { ...t, status: newStatus } : t));
        setSelectedTask({ ...selectedTask, status: newStatus });
    };

    // Delete task
    const deleteTask = () => {
        if (window.confirm("Delete this task permanently?")) {
            setTasks(tasks.filter(t => t.id !== selectedTask.id));
            setShowTaskModal(false);
        }
    };

    // Add comment (fake)
    const addComment = () => {
        if (!newComment.trim()) return;
        setComments([...comments, {
            id: Date.now(),
            user: "You (Dept Admin)",
            text: newComment,
            time: "Just now"
        }]);
        setNewComment('');
    };

    // HTML5 Drag & Drop Handlers
    const onDragStart = (e, taskId) => {
        e.dataTransfer.setData("taskId", taskId);
    };

    const onDrop = (e, newStatus) => {
        e.preventDefault();
        const taskId = parseInt(e.dataTransfer.getData("taskId"));
        setTasks(tasks.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        ));
    };

    const onDragOver = (e) => {
        e.preventDefault();
    };

    // Animation helper class
    const cardAnimation = "transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl active:scale-95";

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6 md:p-8">                {/* HEADER */}
            {/* HEADER */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">

                {/* LEFT */}
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center text-3xl shadow-inner">📋</div>
                    <div>
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tighter text-slate-900">
                            Task Center
                        </h1>
                        <p className="text-slate-500 flex items-center gap-2 text-sm sm:text-base">
                            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            Department Admin • Branch 1
                        </p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">

                    {/* Search */}
                    <div className="relative w-full sm:w-full lg:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-3xl py-3 pl-10 pr-4 text-sm shadow-sm focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Filter */}
                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="bg-white border border-slate-200 rounded-3xl px-4 py-3 text-sm"
                    >
                        <option value="all">All</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>

                    {/* Button */}
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-3xl text-sm"
                    >
                        <Plus className="w-4 h-4" />
                        New
                    </button>
                </div>
            </div>

            {/* TABS */}
            <div className="flex text-sm overflow-x-auto no-scrollbar bg-white rounded-3xl p-1 shadow-inner mb-10">
                <button
                    onClick={() => setActiveTab('kanban')}
                    className={`px-8 py-4 font-semibold rounded-3xl flex items-center gap-3 transition-all ${activeTab === 'kanban' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-100'}`}
                >
                    <LayoutGrid className="w-5 h-5" />
                    Kanban
                </button>
                <button
                    onClick={() => setActiveTab('list')}
                    className={`px-8 py-4 font-semibold rounded-3xl flex items-center gap-3 transition-all ${activeTab === 'list' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-100'}`}
                >
                    <List className="w-5 h-5" />
                    List
                </button>
                <button
                    onClick={() => setActiveTab('student')}
                    className={`px-8 py-4 font-semibold rounded-3xl flex items-center gap-3 transition-all ${activeTab === 'student' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-100'}`}
                >
                    <Users className="w-5 h-5" />
                    Student
                </button>
                <button
                    onClick={() => setActiveTab('tickets')}
                    className={`px-8 py-4 font-semibold rounded-3xl flex items-center gap-3 transition-all ${activeTab === 'tickets' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-100'}`}
                >
                    <Ticket className="w-5 h-5" />
                    Tickets
                </button>
            </div>

            {/* KANBAN VIEW */}
            {activeTab === 'kanban' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* TO DO */}
                    <div onDrop={(e) => onDrop(e, 'todo')} onDragOver={onDragOver} className="bg-white rounded-3xl p-6 shadow-sm min-h-[620px]">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                                <span className="font-bold text-sm text-slate-800">To Do</span>
                            </div>
                            <span className="bg-blue-100 text-blue-700 px-5 py-1 rounded-3xl text-sm font-semibold">{todoTasks.length}</span>
                        </div>
                        <div className="space-y-4">
                            {todoTasks.map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, task.id)}
                                    onClick={() => openTaskDetail(task)}
                                    className={`bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-6 rounded-3xl cursor-grab active:cursor-grabbing ${cardAnimation}`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="font-semibold text-lg leading-tight">{task.title}</div>
                                        <Flag className={`w-5 h-5 ${task.priority === 'high' ? 'text-red-500' : task.priority === 'medium' ? 'text-amber-500' : 'text-emerald-500'}`} />
                                    </div>
                                    <div className="flex gap-2 mt-6">
                                        <span className="text-xs uppercase font-medium px-4 py-2 bg-white shadow-sm rounded-3xl">{task.category}</span>
                                        <span className="text-xs text-slate-400 ml-auto">{task.due}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* IN PROGRESS */}
                    <div onDrop={(e) => onDrop(e, 'progress')} onDragOver={onDragOver} className="bg-white rounded-3xl p-6 shadow-sm min-h-[620px]">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                                <span className="font-bold text-xl text-slate-800">In Progress</span>
                            </div>
                            <span className="bg-amber-100 text-amber-700 px-5 py-1 rounded-3xl text-sm font-semibold">{progressTasks.length}</span>
                        </div>
                        <div className="space-y-4">
                            {progressTasks.map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, task.id)}
                                    onClick={() => openTaskDetail(task)}
                                    className={`bg-gradient-to-br from-amber-50 to-white border border-amber-100 p-6 rounded-3xl cursor-grab active:cursor-grabbing ${cardAnimation}`}
                                >
                                    <div className="font-semibold text-lg leading-tight">{task.title}</div>
                                    <div className="flex gap-2 mt-6">
                                        <span className="text-xs uppercase font-medium px-4 py-2 bg-white shadow-sm rounded-3xl">{task.category}</span>
                                        <span className="text-xs text-slate-400 ml-auto">{task.due}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* REVIEW */}
                    <div onDrop={(e) => onDrop(e, 'review')} onDragOver={onDragOver} className="bg-white rounded-3xl p-6 shadow-sm min-h-[620px]">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                                <span className="font-bold text-xl text-slate-800">Review</span>
                            </div>
                            <span className="bg-purple-100 text-purple-700 px-5 py-1 rounded-3xl text-sm font-semibold">{reviewTasks.length}</span>
                        </div>
                        <div className="space-y-4">
                            {reviewTasks.map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, task.id)}
                                    onClick={() => openTaskDetail(task)}
                                    className={`bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-6 rounded-3xl cursor-grab active:cursor-grabbing ${cardAnimation}`}
                                >
                                    <div className="font-semibold text-lg leading-tight">{task.title}</div>
                                    <div className="flex gap-2 mt-6">
                                        <span className="text-xs uppercase font-medium px-4 py-2 bg-white shadow-sm rounded-3xl">{task.category}</span>
                                        <span className="text-xs text-slate-400 ml-auto">{task.due}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* DONE */}
                    <div onDrop={(e) => onDrop(e, 'done')} onDragOver={onDragOver} className="bg-white rounded-3xl p-6 shadow-sm min-h-[620px]">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                                <span className="font-bold text-xl text-slate-800">Done</span>
                            </div>
                            <span className="bg-emerald-100 text-emerald-700 px-5 py-1 rounded-3xl text-sm font-semibold">{doneTasks.length}</span>
                        </div>
                        <div className="space-y-4">
                            {doneTasks.map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, task.id)}
                                    onClick={() => openTaskDetail(task)}
                                    className={`bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-6 rounded-3xl cursor-grab active:cursor-grabbing ${cardAnimation} opacity-80`}
                                >
                                    <div className="font-semibold text-lg line-through">{task.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* LIST, STUDENT & TICKETS VIEWS - same as before but with animations */}
            {activeTab === 'list' && (
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden animate-in">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                            <thead>
                                <tr className="border-b bg-slate-50">
                                    <th className="text-left py-7 px-8 font-semibold text-slate-500">Task</th>
                                    <th className="text-left py-7 px-8 font-semibold text-slate-500">Category</th>
                                    <th className="text-left py-7 px-8 font-semibold text-slate-500">Priority</th>
                                    <th className="text-left py-7 px-8 font-semibold text-slate-500">Due Date</th>
                                    <th className="w-32"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTasks.map(task => (
                                    <tr key={task.id} className="border-b hover:bg-slate-50 transition-all cursor-pointer" onClick={() => openTaskDetail(task)}>
                                        <td className="py-7 px-8 font-medium">{task.title}</td>
                                        <td className="py-7 px-8"><span className="capitalize text-xs px-6 py-2 bg-slate-100 rounded-3xl">{task.category}</span></td>
                                        <td className="py-7 px-8">
                                            <span className={`px-6 py-2 text-xs font-medium rounded-3xl ${task.priority === 'high' ? 'bg-red-100 text-red-600' : task.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                                {task.priority}
                                            </span>
                                        </td>
                                        <td className="py-7 px-8 text-slate-500">{task.due}</td>
                                        <td className="py-7 px-8">
                                            <button onClick={(e) => { e.stopPropagation(); deleteTask(); }} className="text-red-400 hover:text-red-600">
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* STUDENT & TICKETS views remain similar but enhanced with animation classes */}
            {/* (Kept short for brevity - same logic as previous version with cardAnimation class applied) */}

            {/* CREATE MODAL - beautiful */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center z-[9999]">
                    <div className="bg-white w-full max-w-lg mx-4 rounded-3xl p-10 shadow-2xl scale-95 animate-[modalPop_0.3s_ease_forwards]">
                        <h2 className="text-3xl font-bold mb-8">Create New Task</h2>
                        {/* ... same form as before with better styling */}
                        <input
                            type="text"
                            placeholder="What needs to be done?"
                            value={newTask.title}
                            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            className="w-full border border-slate-200 rounded-3xl px-6 py-5 mb-6 text-lg focus:outline-none focus:border-blue-500"
                        />
                        {/* Category & Priority selects - same as before but rounded-3xl */}
                        <div className="flex gap-4 mt-8">
                            <button onClick={() => setShowCreateModal(false)} className="flex-1 py-6 text-lg border border-slate-300 rounded-3xl font-medium">Cancel</button>
                            <button onClick={createNewTask} className="flex-1 py-6 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl font-medium">Create Task</button>
                        </div>
                    </div>
                </div>
            )}

            {/* TASK DETAIL MODAL - premium */}
            {showTaskModal && selectedTask && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-xl flex items-center justify-center z-[9999]">
                    <div className="bg-white w-full max-w-2xl mx-4 rounded-3xl p-10 shadow-2xl">
                        <div className="flex justify-between items-start">
                            <h2 className="text-3xl font-bold leading-tight">{selectedTask.title}</h2>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setShowTaskModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-7 h-7" /></button>
                            </div>
                        </div>

                        {/* Status selector */}
                        <div className="mt-8 flex gap-3">
                            {['todo', 'progress', 'review', 'done'].map(status => (
                                <button
                                    key={status}
                                    onClick={() => updateTaskStatus(status)}
                                    className={`flex-1 py-3 rounded-3xl text-sm font-semibold capitalize transition-all ${selectedTask.status === status ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 hover:bg-slate-200'}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>

                        {/* Comments section */}
                        <div className="mt-10">
                            <h4 className="font-semibold flex items-center gap-2 mb-4"><MessageCircle className="w-5 h-5" /> Comments</h4>
                            <div className="max-h-80 overflow-auto space-y-6 pr-4">
                                {comments.map(c => (
                                    <div key={c.id} className="flex gap-4">
                                        <div className="text-xs font-medium bg-slate-200 px-4 py-2 rounded-3xl self-start">{c.user}</div>
                                        <div className="flex-1">
                                            <p className="text-slate-700">{c.text}</p>
                                            <p className="text-xs text-slate-400 mt-1">{c.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Add comment */}
                            <div className="mt-8 flex gap-3">
                                <input
                                    type="text"
                                    placeholder="Add a comment..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    className="flex-1 border border-slate-200 rounded-3xl px-6 py-4 focus:outline-none"
                                />
                                <button onClick={addComment} className="bg-blue-600 text-white px-8 rounded-3xl"><Send className="w-5 h-5" /></button>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-12">
                            <button onClick={deleteTask} className="flex items-center gap-2 text-red-500 hover:text-red-700"><Trash2 className="w-5 h-5" /> Delete Task</button>
                            <button onClick={() => setShowTaskModal(false)} className="bg-slate-900 text-white px-12 py-4 rounded-3xl">Close</button>
                        </div>
                    </div>
                </div>
            )}
            {activeTab === 'student' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-in">
                    {studentTasks.map(st => (
                        <div key={st.id} className={`bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm ${cardAnimation}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-bold">
                                    {st.name.charAt(0)}
                                </div>
                                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${st.priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                                    }`}>
                                    {st.priority}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">{st.name}</h3>
                            <p className="text-slate-500 text-sm mb-4">Class: {st.class}</p>
                            <div className="bg-slate-50 p-4 rounded-2xl mb-4">
                                <p className="text-slate-700 font-medium flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-blue-500" /> {st.task}
                                </p>
                            </div>
                            <div className="flex justify-between items-center text-sm text-slate-400">
                                <span>Due: {st.due}</span>
                                <button className="text-blue-600 font-semibold hover:underline flex items-center">
                                    Take Action <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="w-full max-w-2xl mx-auto">
                        {/* The Clickable Trigger Area */}
                        {!isOpen ? (
                            <div
                                onClick={() => setIsOpen(true)}
                                className="border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center p-8 text-slate-400 hover:border-blue-300 hover:text-blue-400 transition-all cursor-pointer bg-white"
                            >
                                <UserPlus className="w-10 h-10 mb-2" />
                                <span className="font-semibold text-lg">Assign Student Task</span>
                                <p className="text-sm opacity-60">Homework, Class Projects, or Assignments</p>
                            </div>
                        ) : (
                            /* The Workable Form Interface */
                            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold text-slate-700">New Task Assignment</h3>
                                    <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-red-500">✕</button>
                                </div>

                                <form onSubmit={handleAssignment} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="Task Title (e.g., Algebra Quiz)"
                                            className="col-span-2 p-3 rounded-xl border border-slate-200 focus:outline-blue-400"
                                            onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                                            required
                                        />
                                        <select
                                            className="p-3 rounded-xl border border-slate-200"
                                            onChange={(e) => setTaskData({ ...taskData, className: e.target.value })}
                                        >
                                            <option>Select Class</option>
                                            <option>Grade 10</option>
                                            <option>Grade 11</option>
                                        </select>
                                        <select
                                            className="p-3 rounded-xl border border-slate-200"
                                            onChange={(e) => setTaskData({ ...taskData, subject: e.target.value })}
                                        >
                                            <option>Subject</option>
                                            <option>Mathematics</option>
                                            <option>Physics</option>
                                        </select>
                                    </div>

                                    <textarea
                                        placeholder="Instructions for students..."
                                        className="w-full p-3 h-32 rounded-xl border border-slate-200 focus:outline-blue-400"
                                        onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                                    />

                                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
                                        <Calendar className="text-blue-500" size={20} />
                                        <label className="text-sm font-medium text-slate-600">Deadline:</label>
                                        <input
                                            type="datetime-local"
                                            className="bg-transparent focus:outline-none text-slate-600"
                                            onChange={(e) => setTaskData({ ...taskData, deadline: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="flex items-center justify-between pt-4">
                                        <div className="flex gap-2">
                                            <button type="button" className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                                                <Upload size={20} />
                                            </button>
                                            <span className="text-xs text-slate-400 flex items-center">Attach Study Material </span>
                                        </div>
                                        <button
                                            type="submit"
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 transition-colors"
                                        >
                                            <Send size={18} />
                                            Publish Task
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            )}


            {/* TICKETS VIEW */}
            {activeTab === 'tickets' && (
                <div className="space-y-4 animate-in">
                    {tickets.map(ticket => (
                        <div key={ticket.id} className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 ${cardAnimation}`}>
                            <div className={`w-3 h-12 rounded-full ${ticket.priority === 'high' ? 'bg-red-500' : ticket.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                                }`}></div>

                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Ticket #{ticket.id}</span>
                                    <span className="text-slate-300 text-xs">•</span>
                                    <span className="text-xs text-slate-400">{ticket.time}</span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900">{ticket.title}</h3>
                                <p className="text-slate-500 flex items-center gap-1 text-sm">
                                    <Users className="w-4 h-4" /> {ticket.from}
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className={`px-4 py-2 rounded-2xl text-xs font-bold uppercase ${ticket.status === 'open' ? 'bg-blue-50 text-blue-600' :
                                    ticket.status === 'pending' ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                    {ticket.status}
                                </div>
                                <button className="p-3 hover:bg-slate-50 rounded-2xl transition-colors">
                                    <MessageCircle className="w-5 h-5 text-slate-400" />
                                </button>
                                <button className="p-3 hover:bg-slate-50 rounded-2xl transition-colors">
                                    <MoreVertical className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <style>{`
                @keyframes modalPop {
                    0% { opacity: 0; transform: scale(0.95) translateY(20px); }
                    100% { opacity: 1; transform: scale(1) translateY(0); }
                }
                .animate-in { animation: fadeInUp 0.4s ease forwards; }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

        </div>

    );
};

export default TaskPage;
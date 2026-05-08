import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
  Plus, X, Edit2, Trash2, BookOpen, Users,
  CheckCircle, Search, Filter, Download,
  School, GraduationCap, UserPlus,
  TrendingUp, Award, BookMarked, FileText,
  ChevronLeft, ChevronRight, Clock,
  User, Play, Pause, Calendar,
  ChevronDown, AlertCircle, Check,
  ArrowRight, ArrowLeft, Layers,
  Info, Sparkles, MoreVertical
} from 'lucide-react';

/**
 * ANIMATION VARIANTS
 */
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

const modalContent = {
  initial: { scale: 0.9, opacity: 0, y: 20 },
  animate: { scale: 1, opacity: 1, y: 0 },
  exit: { scale: 0.9, opacity: 0, y: 20 }
};

const AddClasses = () => {
  // ---------------------------------------------------------------- border-slate-200
  // STATE MANAGEMENT
  // ----------------------------------------------------------------
  const [classes, setClasses] = useState(() => {
    const saved = localStorage.getItem('classes');
    return saved ? JSON.parse(saved) : [];
  });

  const [availableTeachers, setAvailableTeachers] = useState(() => {
    const saved = localStorage.getItem('teachers');
    return saved ? JSON.parse(saved) : [];
  });

  const [availableSubjects, setAvailableSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedClass, setSelectedClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState([]);

  const itemsPerPage = 6;

  const [formData, setFormData] = useState({
    className: '',
    section: '',
    classTeacher: '',
    room: '',
    capacity: '',
    timings: '08:00 AM - 10:00 AM',
    academicYear: '2024-25',
    subjectName: '', // Added for step-by-step
    customClassName: '',
    customSection: '',
    customTeacher: '',
    colorScheme: 'blue'
  });

  const sections = ['A', 'B', 'C', 'D', 'E', 'F'];
  const colorSchemes = [
    { id: 'blue', bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-600' },
    { id: 'purple', bg: 'bg-purple-500', light: 'bg-purple-50', text: 'text-purple-600' },
    { id: 'emerald', bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-600' },
    { id: 'rose', bg: 'bg-rose-500', light: 'bg-rose-50', text: 'text-rose-600' },
    { id: 'amber', bg: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-600' },
  ];

  // ----------------------------------------------------------------
  // EFFECTS
  // ----------------------------------------------------------------

  // Real-time Clock and Auto-cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // Auto-filter finished lectures if logic dictates
      setClasses(prev => {
        const updated = prev.filter(cls => !isTimeOver(cls.timings));
        if (updated.length !== prev.length) {
          addNotification("Lecture ended and removed from schedule", "info");
          return updated;
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Persistance
  useEffect(() => {
    localStorage.setItem('classes', JSON.stringify(classes));
  }, [classes]);

  // Sync external data
  useEffect(() => {
    const savedTeachers = localStorage.getItem('teachers');
    const savedSubjects = localStorage.getItem('subjects');
    if (savedTeachers) setAvailableTeachers(JSON.parse(savedTeachers));
    if (savedSubjects) setAvailableSubjects(JSON.parse(savedSubjects));
  }, []);

  // ----------------------------------------------------------------
  // UTILITIES & LOGIC
  // ----------------------------------------------------------------

  const addNotification = (message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const isTimeOver = useCallback((timingString) => {
    if (!timingString || !timingString.includes(' - ')) return false;
    try {
      const endTimeStr = timingString.split(' - ')[1];
      const [time, modifier] = endTimeStr.split(' ');
      let [hours, minutes] = time.split(':');
      hours = parseInt(hours);
      if (modifier === 'PM' && hours < 12) hours += 12;
      if (modifier === 'AM' && hours === 12) hours = 0;
      const endTime = new Date();
      endTime.setHours(hours, parseInt(minutes), 0, 0);
      return new Date() > endTime;
    } catch (e) {
      return false;
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateStep = (step) => {
    if (step === 1) {
      return (formData.className || formData.customClassName) && (formData.section || formData.customSection);
    }
    if (step === 2) {
      return formData.room && formData.capacity;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    } else {
      addNotification("Please fill all required fields", "error");
    }
  };

  const prevStep = () => setActiveStep(prev => prev - 1);

  const handleAddClass = (e) => {
    if (e) e.preventDefault();

    let finalClassName = formData.className === 'other' ? formData.customClassName : formData.className;
    let finalSection = formData.section === 'other' ? formData.customSection : formData.section;
    let finalTeacher = formData.classTeacher === 'other' ? formData.customTeacher : formData.classTeacher;

    const newClass = {
      id: Date.now(),
      className: finalClassName,
      section: finalSection,
      classTeacher: finalTeacher || 'Not Assigned',
      room: formData.room,
      capacity: parseInt(formData.capacity) || 40,
      timings: formData.timings,
      academicYear: formData.academicYear,
      students: 0,
      subjects: formData.subjectName ? 1 : 0,
      status: 'active',
      progress: 0,
      createdAt: new Date().toISOString(),
      colorScheme: formData.colorScheme,
      subjectList: formData.subjectName ? [formData.subjectName] : []
    };

    setClasses([newClass, ...classes]);
    setShowAddModal(false);
    setActiveStep(1);
    addNotification(`Lecture ${finalClassName} added successfully!`);
    resetForm();
  };

  const handleEditClass = (e) => {
    e.preventDefault();
    const updatedClasses = classes.map(c =>
      c.id === selectedClass.id
        ? {
          ...c,
          className: formData.className === 'other' ? formData.customClassName : formData.className,
          section: formData.section === 'other' ? formData.customSection : formData.section,
          classTeacher: formData.classTeacher === 'other' ? formData.customTeacher : formData.classTeacher,
          room: formData.room,
          capacity: parseInt(formData.capacity) || c.capacity,
          timings: formData.timings,
        }
        : c
    );
    setClasses(updatedClasses);
    setShowEditModal(false);
    addNotification("Lecture updated successfully");
  };

  const resetForm = () => {
    setFormData({
      className: '', section: '', classTeacher: '', room: '',
      capacity: '', timings: '08:00 AM - 10:00 AM', academicYear: '2024-25',
      customClassName: '', customSection: '', customTeacher: '',
      subjectName: '', colorScheme: 'blue'
    });
  };

  const handleStatusToggle = (id) => {
    setClasses(classes.map(c =>
      c.id === id ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' } : c
    ));
    addNotification("Status updated");
  };

  // ----------------------------------------------------------------
  // FILTERING & PAGINATION LOGIC
  // ----------------------------------------------------------------

  const filteredClasses = useMemo(() => {
    return classes.filter(c => {
      const searchStr = searchTerm.toLowerCase();
      const matchesSearch =
        c.className?.toLowerCase().includes(searchStr) ||
        c.classTeacher?.toLowerCase().includes(searchStr) ||
        c.room?.includes(searchTerm);

      const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
      const matchesClass = filterClass === 'all' || c.className === filterClass;

      return matchesSearch && matchesStatus && matchesClass;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'name-asc') return a.className.localeCompare(b.className);
      if (sortBy === 'students-high') return (b.students || 0) - (a.students || 0);
      return 0;
    });
  }, [classes, searchTerm, filterStatus, filterClass, sortBy]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredClasses.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredClasses.length / itemsPerPage);

  const stats = useMemo(() => ({
    total: classes.length,
    active: classes.filter(c => c.status === 'active').length,
    students: classes.reduce((acc, c) => acc + (c.students || 0), 0),
    teachers: availableTeachers.length,
    occupancy: classes.length > 0
      ? Math.round((classes.reduce((acc, c) => acc + (c.students || 0), 0) / classes.reduce((acc, c) => acc + (c.capacity || 0), 0)) * 100)
      : 0
  }), [classes, availableTeachers]);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  // ----------------------------------------------------------------
  // RENDER HELPERS
  // ----------------------------------------------------------------

  const StepIndicator = ({ current, total }) => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {[...Array(total)].map((_, i) => (
        <React.Fragment key={i}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ${current > i + 1 ? 'bg-green-500 text-white' :
              current === i + 1 ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-gray-200 text-gray-500'
            }`}>
            {current > i + 1 ? <Check size={16} /> : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`w-12 h-1 ${current > i + 1 ? 'bg-green-500' : 'bg-gray-200'} transition-all duration-500`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 font-sans text-slate-900">

      {/* NOTIFICATIONS TRAY */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 border ${n.type === 'error' ? 'bg-red-50 border-red-100 text-red-700' : 'bg-white border-slate-100 text-slate-700'
                }`}
            >
              {n.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} className="text-green-500" />}
              <span className="text-sm font-medium">{n.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-blue-200 shadow-lg">
              <School className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Lecture <span className="text-blue-600">Scheduler</span>
            </h1>
          </div>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <Calendar size={14} />
            Academic Management Dashboard • {formData.academicYear}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="hidden lg:flex items-center gap-3 px-5 py-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20" />
              <Clock className="w-5 h-5 text-blue-600 relative z-10" />
            </div>
            <span className="font-mono text-lg font-bold text-slate-700">
              {formatTime(currentTime)}
            </span>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { resetForm(); setShowAddModal(true); }}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all hover:bg-blue-600"
          >
            <Plus className="w-5 h-5" />
            Add New Lecture
          </motion.button>
        </div>
      </header>

      {/* STATS GRID */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10"
      >
        {[
          { label: 'Total Lectures', value: stats.total, icon: School, color: 'blue' },
          { label: 'Live Now', value: stats.active, icon: Play, color: 'emerald' },
          { label: 'Students Enrolled', value: stats.students, icon: Users, color: 'purple' },
          { label: 'Faculty Count', value: stats.teachers, icon: UserPlus, color: 'amber' },
          { label: 'Occupancy Rate', value: `${stats.occupancy}%`, icon: TrendingUp, color: 'rose' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-black text-slate-800">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
                <stat.icon size={22} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* FILTERS BAR */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm mb-8 flex flex-col lg:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by class name, teacher, or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 bg-slate-50 border-none rounded-2xl font-semibold text-slate-600 focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-slate-50 border-none rounded-2xl font-semibold text-slate-600 focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="name-asc">Alphabetical</option>
            <option value="students-high">Top Students</option>
          </select>

          <div className="h-10 w-px bg-slate-200 mx-2 hidden sm:block" />

          <button className="p-3 bg-slate-50 rounded-2xl text-slate-500 hover:bg-slate-100 transition-colors">
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* LECTURES GRID */}
      <LayoutGroup>
        <AnimatePresence mode='popLayout'>
          {currentItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {currentItems.map((classItem) => (
                <motion.div
                  layout
                  key={classItem.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-${classItem.colorScheme || 'blue'}-50 text-${classItem.colorScheme || 'blue'}-600`}>
                          <GraduationCap size={28} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 leading-tight">
                            {classItem.className}
                          </h3>
                          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                            Section {classItem.section} • Room {classItem.room}
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${classItem.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                        }`}>
                        {classItem.status}
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
                        <div className="flex items-center gap-3 text-slate-500">
                          <User size={16} />
                          <span className="text-sm font-bold">Faculty</span>
                        </div>
                        <span className="text-sm font-black text-slate-700">{classItem.classTeacher}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 border border-slate-100 rounded-2xl text-center">
                          <Users size={16} className="mx-auto mb-1 text-blue-500" />
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Students</p>
                          <p className="text-sm font-black text-slate-800">{classItem.students}/{classItem.capacity}</p>
                        </div>
                        <div className="p-3 border border-slate-100 rounded-2xl text-center">
                          <Clock size={16} className="mx-auto mb-1 text-orange-500" />
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Timing</p>
                          <p className="text-sm font-black text-slate-800 truncate px-1">{classItem.timings.split('-')[0]}</p>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-400">Course Progress</span>
                        <span className="text-xs font-black text-slate-900">{classItem.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${classItem.progress}%` }}
                          className={`h-full bg-${classItem.colorScheme || 'blue'}-500 rounded-full`}
                        />
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                          +{classItem.subjects || 0}
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => { setSelectedClass(classItem); setShowEditModal(true); setFormData({ ...classItem }); }}
                          className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleStatusToggle(classItem.id)}
                          className={`p-2.5 rounded-xl transition-all ${classItem.status === 'active' ? 'text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'}`}
                        >
                          {classItem.status === 'active' ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                        </button>
                        <button
                          onClick={() => { setSelectedClass(classItem); setShowDeleteModal(true); }}
                          className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-slate-200"
            >
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-blue-100 rounded-full scale-150 animate-pulse" />
                <School size={64} className="text-blue-600 relative z-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">No Lectures Scheduled</h2>
              <p className="text-slate-500 font-medium mb-8 max-w-sm mx-auto">Start by adding your first lecture to manage students and academic progress effectively.</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-200 transition-all"
              >
                <Plus size={20} />
                Create First Lecture
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-between bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm">
          <p className="text-sm font-bold text-slate-400 ml-4">
            Showing <span className="text-slate-900">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredClasses.length)}</span> of {filteredClasses.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-2.5 rounded-xl hover:bg-slate-50 disabled:opacity-30 transition-all"
            >
              <ChevronLeft />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-xl font-black text-sm transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
                  }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-2.5 rounded-xl hover:bg-slate-50 disabled:opacity-30 transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* MULTI-STEP ADD MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            variants={modalOverlay}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              variants={modalContent}
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="relative px-8 py-10 bg-slate-900 text-white overflow-hidden">
                <div className="absolute top-0 right-0 p-12 bg-blue-600 rounded-full blur-[80px] opacity-20 -mr-20 -mt-20" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-3xl font-black">Create Lecture</h2>
                    <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                      <X size={24} />
                    </button>
                  </div>
                  <p className="text-slate-400 font-medium italic">Step {activeStep} of 3: {activeStep === 1 ? 'Basic Identification' : activeStep === 2 ? 'Logistics & Capacity' : 'Confirmation'}</p>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-8">
                <StepIndicator current={activeStep} total={3} />

                <div className="min-h-[350px]">
                  <AnimatePresence mode="wait">
                    {activeStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Lecture Name</label>
                            <div className="relative">
                              <select
                                name="className"
                                value={formData.className}
                                onChange={handleInputChange}
                                className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 appearance-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="">Select Grade / Class</option>
                                <option value="Nursery">Nursery</option>
                                <option value="LKG">LKG (Lower KG)</option>
                                <option value="UKG">UKG (Upper KG)</option>
                                <option value="1">Class 1</option>
                                <option value="2">Class 2</option>
                                <option value="3">Class 3</option>
                                <option value="4">Class 4</option>
                                <option value="5">Class 5</option>
                                <option value="6">Class 6</option>
                                <option value="7">Class 7</option>
                                <option value="8">Class 8</option>
                                <option value="9">Class 9</option>
                                <option value="10">Class 10</option>
                                <option value="11">Class 11</option>
                                <option value="12">Class 12</option>
                                <option value="other">Custom / Other...</option>
                              </select>
                              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                            </div>
                            {formData.className === 'other' && (
                              <motion.input
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                type="text"
                                name="customClassName"
                                placeholder="Enter specific name..."
                                value={formData.customClassName}
                                onChange={handleInputChange}
                                className="w-full px-5 py-3 mt-2 bg-blue-50 border-2 border-blue-100 rounded-2xl font-bold text-blue-700 placeholder:text-blue-300 focus:outline-none"
                              />
                            )}
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Section</label>
                            <div className="flex gap-2">
                              {sections.map(s => (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setFormData({ ...formData, section: s })}
                                  className={`flex-1 py-4 rounded-2xl font-black transition-all ${formData.section === s ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                    }`}
                                >
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Teacher</label>
                          <div className="relative">
                            <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <select
                              name="classTeacher"
                              value={formData.classTeacher}
                              onChange={handleInputChange}
                              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 appearance-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select Instructor</option>
                              {availableTeachers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                              <option value="other">Manual Entry...</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Room No.</label>
                            <input
                              type="text"
                              name="room"
                              placeholder="e.g. 402-B"
                              value={formData.room}
                              onChange={handleInputChange}
                              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Student Capacity</label>
                            <input
                              type="number"
                              name="capacity"
                              placeholder="Max Seats"
                              value={formData.capacity}
                              onChange={handleInputChange}
                              className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Timing Slot</label>
                          <div className="flex items-center gap-3">
                            <Clock className="text-blue-600" />
                            <input
                              type="text"
                              name="timings"
                              placeholder="09:00 AM - 11:00 AM"
                              value={formData.timings}
                              onChange={handleInputChange}
                              className="flex-1 px-5 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Initial Subject</label>
                          <div className="relative">
                            <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                              type="text"
                              name="subjectName"
                              placeholder="e.g. Data Structures"
                              value={formData.subjectName}
                              onChange={handleInputChange}
                              className="w-full pl-12 pr-5 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-6"
                      >
                        <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 flex items-center gap-6">
                          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
                            <Sparkles size={40} />
                          </div>
                          <div>
                            <h4 className="text-xl font-black text-blue-900">Looks Great!</h4>
                            <p className="text-blue-700 font-medium">Please review the lecture details before finalizing the schedule.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { label: 'Lecture', val: formData.className === 'other' ? formData.customClassName : formData.className, icon: GraduationCap },
                            { label: 'Instructor', val: formData.classTeacher || 'TBD', icon: User },
                            { label: 'Location', val: `Room ${formData.room}`, icon: School },
                            { label: 'Capacity', val: `${formData.capacity} Seats`, icon: Users },
                          ].map((item, i) => (
                            <div key={i} className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                              <item.icon size={18} className="text-slate-400" />
                              <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase">{item.label}</p>
                                <p className="text-sm font-black text-slate-700">{item.val || '---'}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select Theme</label>
                          <div className="flex gap-3">
                            {colorSchemes.map(theme => (
                              <button
                                key={theme.id}
                                onClick={() => setFormData({ ...formData, colorScheme: theme.id })}
                                className={`w-10 h-10 rounded-full transition-all ${theme.bg} ${formData.colorScheme === theme.id ? 'ring-4 ring-offset-2 ring-slate-900 scale-110' : 'opacity-40 hover:opacity-100'
                                  }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Modal Footer Buttons */}
                <div className="flex items-center justify-between mt-10 pt-8 border-t border-slate-100">
                  <button
                    onClick={activeStep === 1 ? () => setShowAddModal(false) : prevStep}
                    className="flex items-center gap-2 px-6 py-3 font-bold text-slate-400 hover:text-slate-900 transition-colors"
                  >
                    {activeStep === 1 ? 'Cancel' : <><ArrowLeft size={18} /> Previous</>}
                  </button>

                  {activeStep < 3 ? (
                    <button
                      onClick={nextStep}
                      className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold shadow-xl hover:bg-blue-600 transition-all"
                    >
                      Next Step <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={handleAddClass}
                      className="flex items-center gap-2 bg-blue-600 text-white px-10 py-3 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all"
                    >
                      Confirm & Create <CheckCircle size={18} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DELETE MODAL */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            variants={modalOverlay}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              variants={modalContent}
              className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Trash2 size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Are you sure?</h3>
              <p className="text-slate-500 font-medium mb-8">This will permanently remove the <span className="font-bold text-slate-900">{selectedClass?.className}</span> lecture and all associated data.</p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setClasses(classes.filter(c => c.id !== selectedClass.id));
                    setShowDeleteModal(false);
                    addNotification("Lecture deleted", "error");
                  }}
                  className="w-full py-4 bg-red-500 text-white rounded-2xl font-black shadow-lg shadow-red-100 hover:bg-red-600 transition-all"
                >
                  Yes, Delete it
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AddClasses;
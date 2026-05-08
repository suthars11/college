import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Trash2, Mail, CheckCircle, Search,
  ChevronLeft, ChevronRight, User, BookMarked,
  UserPlus, School, AlertCircle
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllTeachers, createTeacher, assignTeacher, deleteTeacher,
  selectTeachers, selectAdminLoading, selectAdminError
} from '../../../features/admin/adminSlice.js';
import toast from 'react-hot-toast';

// ── Separate modal components ──────────────────────────────────────────────
import AddTeacherModal from '../../../components/admin/modals/AddTeacher.jsx';
import DeleteTeacherModal from '../../../components/admin/modals/DeleteTeacher.jsx';
import AssignTeacherModal from '../../../components/admin/modals/AssignTeacher.jsx';

const AddTeachers = () => {
  const dispatch = useDispatch();

  const teachers = useSelector(selectTeachers);
  const loading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);

  const [availableSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });
  const [availableClasses] = useState(() => {
    const saved = localStorage.getItem('classes');
    return saved ? JSON.parse(saved) : [];
  });

  // modal visibility
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // add-modal state
  const [mailSending, setMailSending] = useState(false);
  const [mailSent, setMailSent] = useState(false);

  // assign-modal state
  const [assignSaving, setAssignSaving] = useState(false);

  // table controls
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const itemsPerPage = 10;

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleAddSubmit = (formData) => {
    setMailSending(true);
    dispatch(createTeacher(formData))
      .unwrap()
      .then((res) => {
        setMailSent(true);
        toast.success(res.message || 'Teacher added successfully');
        setTimeout(() => {
          setMailSent(false);
          setShowAddModal(false);
        }, 2000);
      })
      .catch((err) => toast.error(err?.message || 'Failed to add teacher'))
      .finally(() => setMailSending(false));
  };

  const handleOpenAssign = (teacher) => {
    setSelectedTeacher(teacher);
    setShowAssignModal(true);
  };

  const handleSaveAssign = ({ assignedClass, subjects }) => {
    setAssignSaving(true);
    dispatch(assignTeacher({ id: selectedTeacher._id, assignedClass, subjects }))
      .unwrap()
      .then(() => {
        toast.success('Assignment saved successfully');
        setShowAssignModal(false);
        setSelectedTeacher(null);
      })
      .catch((err) => toast.error(err?.message || 'Could not save assignment'))
      .finally(() => setAssignSaving(false));
  };

  const handleOpenDelete = (teacher) => {
    setSelectedTeacher(teacher);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteTeacher(selectedTeacher._id))
      .unwrap()
      .then(() => {
        toast.success(`${selectedTeacher.name} has been deleted`);
        setShowDeleteModal(false);
        setSelectedTeacher(null);
      })
      .catch((err) => toast.error(err?.message || 'Delete failed'));
  };

  // ── Filtering / Pagination ────────────────────────────────────────────────
  const filtered = teachers
    .filter(t => {
      const q = searchTerm.toLowerCase();
      return (
        (t.name || '').toLowerCase().includes(q) ||
        (t.email || '').toLowerCase().includes(q) ||
        (t.teacherId || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'name-asc') return (a.name || '').localeCompare(b.name || '');
      if (sortBy === 'name-desc') return (b.name || '').localeCompare(a.name || '');
      return 0;
    });

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const stats = {
    total: teachers.length,
    active: teachers.filter(t => t.status === 'active').length,
    assigned: teachers.filter(t => t.assignedClass).length,
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="h-7 w-px bg-violet-200 rounded-full" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-100 rounded-xl flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-violet-600" />
            </div>
            <h1 className="text-xl font-bold text-violet-700 tracking-tight">Add Teachers</h1>
          </div>
        </div>

        {/* ── Add button ── */}
        <button
          onClick={() => setShowAddModal(true)}
          className="group relative flex items-center gap-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 active:scale-95 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-violet-200 transition-all overflow-hidden"
        >
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none" />
          <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
          Add New Teacher
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Teachers', value: stats.total, icon: <UserPlus className="w-5 h-5 text-violet-600" />, bg: 'bg-violet-50', ring: 'ring-violet-100' },
          { label: 'Active Teachers', value: stats.active, icon: <CheckCircle className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50', ring: 'ring-emerald-100' },
          { label: 'Classes Assigned', value: stats.assigned, icon: <School className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50', ring: 'ring-purple-100' },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-0.5">{s.value}</p>
              </div>
              <div className={`w-11 h-11 ${s.bg} ring-1 ${s.ring} rounded-2xl flex items-center justify-center`}>
                {s.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Error banner */}
      {error?.getAllTeachers && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error.getAllTeachers}
          <button onClick={() => dispatch(getAllTeachers())} className="ml-auto underline text-xs font-medium">Retry</button>
        </div>
      )}

      {/* Search + Sort */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 border border-violet-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
            />
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-4 py-2.5 border border-violet-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {loading?.getAllTeachers ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading teachers...</p>
        </div>
      ) : currentItems.length > 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                  {['ID', 'Name', 'Gender', 'Joining Date', 'Email', 'Qualification', 'Experience', 'Actions'].map(col => (
                    <th key={col} className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currentItems.map((teacher, idx) => (
                  <motion.tr
                    key={teacher._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="hover:bg-violet-50/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-sm font-mono font-bold text-violet-600">{teacher.teacherId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-violet-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{teacher.name}</p>
                          <p className="text-xs text-gray-400">{teacher.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{teacher.gender}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{teacher.joiningDate || '—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-gray-400" />
                        {teacher.email}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {teacher.qualification
                        ? <span className="px-2.5 py-1 bg-violet-50 text-violet-700 rounded-lg text-xs font-semibold border border-violet-100">{teacher.qualification}</span>
                        : <span className="text-gray-400 text-sm">—</span>
                      }
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {teacher.experience ? `${teacher.experience} yrs` : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {/* Assign button */}
                        <button
                          onClick={() => handleOpenAssign(teacher)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 active:scale-95 text-white rounded-lg text-xs font-semibold transition-all shadow-sm shadow-violet-200"
                        >
                          <BookMarked className="w-3 h-3 transition-transform group-hover:-rotate-6" />
                          Assign
                        </button>

                        {/* Delete button */}
                        <button
                          onClick={() => handleOpenDelete(teacher)}
                          className="group flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 active:scale-95 text-white rounded-lg text-xs font-semibold transition-all shadow-sm shadow-red-200"
                        >
                          <Trash2 className="w-3 h-3 transition-transform group-hover:scale-110" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserPlus className="w-10 h-10 text-violet-300" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">No teachers found</h3>
          <p className="text-gray-400 text-sm mb-5">Click "Add New Teacher" to get started</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 active:scale-95 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-violet-200 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Your First Teacher
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-700">{indexOfFirst + 1}–{Math.min(indexOfLast, filtered.length)}</span> of <span className="font-semibold text-gray-700">{filtered.length}</span> teachers
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let page = totalPages <= 5 ? i + 1
                : currentPage <= 3 ? i + 1
                  : currentPage >= totalPages - 2 ? totalPages - 4 + i
                    : currentPage - 2 + i;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${currentPage === page
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-200'
                    : 'border border-gray-200 hover:bg-gray-50 text-gray-600'
                    }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showAddModal && (
        <AddTeacherModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddSubmit}
          loading={mailSending}
          success={mailSent}
        />
      )}

      {showAssignModal && selectedTeacher && (
        <AssignTeacherModal
          teacher={selectedTeacher}
          onClose={() => { setShowAssignModal(false); setSelectedTeacher(null); }}
          onSave={handleSaveAssign}
          assignSaving={assignSaving}
          availableSubjects={availableSubjects}
          availableClasses={availableClasses}
        />
      )}

      {showDeleteModal && selectedTeacher && (
        <DeleteTeacherModal
          teacher={selectedTeacher}
          onClose={() => { setShowDeleteModal(false); setSelectedTeacher(null); }}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default AddTeachers;
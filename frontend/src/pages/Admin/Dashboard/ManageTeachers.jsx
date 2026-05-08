import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Edit2, Trash2, ChevronLeft, ChevronRight, User,
  BookOpen, School, Search, CheckCircle, UserPlus, BookMarked, AlertCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { getAllTeachers, assignTeacher, deleteTeacher, selectTeachers, selectAdminLoading, selectAdminError } from '../../../features/admin/adminSlice';

const ManageTeachers = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const teachers = useSelector(selectTeachers);
  const loading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);
  console.log(teachers)
  const [availableSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });
  const [availableClasses] = useState(() => {
    const saved = localStorage.getItem('classes');
    return saved ? JSON.parse(saved) : [];
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [editClass, setEditClass] = useState('');
  const [editSubjects, setEditSubjects] = useState([]);
  const [editSaving, setEditSaving] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const defaultSubjects = ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer Science', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology'];
  const defaultClasses = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
  const subjectList = availableSubjects.length > 0 ? availableSubjects.map(s => s.subjectName) : defaultSubjects;
  const classList = availableClasses.length > 0 ? availableClasses.map(c => `${c.className}${c.section ? ` - ${c.section}` : ''}`) : defaultClasses;

  const handleOpenEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setEditClass(teacher.assignedClass || '');
    setEditSubjects(teacher.subjects || []);
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    setEditSaving(true);
    dispatch(assignTeacher({
      id: selectedTeacher._id,
      assignedClass: editClass,
      subjects: editSubjects
    }))
      .unwrap()
      .then(() => {
        toast.success('Assignment saved successfully');
        setShowEditModal(false);
        setSelectedTeacher(null);
      })
      .catch((err) => toast.error(err?.message || 'Could not save changes'))
      .finally(() => setEditSaving(false));
  };

  const handleDelete = () => {
    dispatch(deleteTeacher(selectedTeacher._id))
      .unwrap()
      .then(() => {
        toast.success(`${selectedTeacher.name} has been deleted`);
        setShowDeleteModal(false);
        setSelectedTeacher(null);
      })
      .catch((err) => toast.error(err?.message || 'Delete failed'));
  };

  const toggleSubject = (subj) =>
    setEditSubjects(prev =>
      prev.includes(subj) ? prev.filter(s => s !== subj) : [...prev, subj]
    );

  const filtered = teachers.filter(t => {
    const q = searchTerm.toLowerCase();
    return (
      (t.name || '').toLowerCase().includes(q) ||
      (t.teacherId || '').toLowerCase().includes(q) ||
      (t.assignedClass || '').toLowerCase().includes(q)
    );
  });

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-slate-700 font-medium transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" /> Back to Dashboard
        </button>
        <div className="h-6 w-px bg-gray-300" />
        <div className="flex items-center gap-2">
          <BookMarked className="w-6 h-6 text-sky-600" />
          <h1 className="text-xl font-bold text-blue-600">Manage Teachers</h1>
        </div>
      </div>

      <div className="relative">
        {error.getAllTeachers && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
            <button
              onClick={() => dispatch(getAllTeachers())}
              className="ml-auto underline text-xs"
            >
              Retry
            </button>
          </div>
        )}

        {/* Search */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 shadow-sm mb-6">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, ID, or class..."
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Table */}
        {loading.getAllTeachers ? (
          <div className="text-center py-16 bg-white/80 rounded-xl border border-gray-200">
            <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-gray-500">Loading teachers...</p>
          </div>
        ) : currentItems.length > 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    {['Teacher Name', 'Teacher ID', 'Subject(s)', 'Class', 'Actions'].map(col => (
                      <th key={col} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {currentItems.map((teacher, idx) => (
                    <motion.tr
                      key={teacher._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="hover:bg-sky-50/40 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {teacher.user?.name || "N/A"}
                            </p>
                            <p className="text-xs text-gray-400">
                              {teacher.user?.email || "N/A"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-1 bg-sky-50 text-sky-700 rounded font-mono text-xs font-semibold">
                          {teacher.user.loginId || '—'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {teacher.subjects?.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {teacher.subjects.map(s => (
                              <span
                                key={s._id}
                                className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-xs"
                              >
                                {s.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400 italic">Not assigned</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {teacher.assignedClasses?.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {teacher.assignedClasses.map(c => (
                              <span
                                key={c._id}
                                className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs font-medium"
                              >
                                {c.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400 italic">Not assigned</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEdit(teacher)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
                          >
                            <Edit2 className="w-3 h-3" /> Edit
                          </button>

                          <button
                            onClick={() => {
                              setSelectedTeacher(teacher);
                              setShowDeleteModal(true);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xs font-semibold"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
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
          <div className="text-center py-16 bg-white/80 rounded-xl border border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No teachers found</h3>
            <p className="text-gray-500">Add teachers from the Add Teachers page first.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-gray-600">
              Showing {indexOfFirst + 1}–{Math.min(indexOfLast, filtered.length)} of {filtered.length} teachers
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                <ChevronLeft className="w-5 h-5" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let page = totalPages <= 5 ? i + 1 : currentPage <= 3 ? i + 1 : currentPage >= totalPages - 2 ? totalPages - 4 + i : currentPage - 2 + i;
                return (
                  <button key={page} onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${currentPage === page ? 'bg-gradient-to-r from-slate-800 to-sky-700 text-white shadow-md' : 'border border-gray-300 hover:bg-gray-50'}`}>
                    {page}
                  </button>
                );
              })}
              <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages} className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      <AnimatePresence>
        {showEditModal && selectedTeacher && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
              <div className="bg-gradient-to-r from-blue-600 to-sky-700 px-6 py-4 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2"><Edit2 className="w-5 h-5" /> Edit Assignment</h3>
                  <button onClick={() => setShowEditModal(false)} className="p-1 hover:bg-white/10 rounded-lg"><X className="w-5 h-5 text-white" /></button>
                </div>
                <p className="text-blue-100 text-sm mt-1">Teacher: <span className="font-semibold">{selectedTeacher.name}</span> ({selectedTeacher.teacherId})</p>
              </div>
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <School className="w-4 h-4 text-purple-600" /> Class
                  </label>
                  <select value={editClass} onChange={e => setEditClass(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <option value="">-- Select a Class --</option>
                    {classList.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-sky-600" /> Subjects <span className="text-xs text-gray-400 font-normal">(multiple allowed)</span>
                  </label>
                  <div className="border border-gray-200 rounded-lg p-3 max-h-48 overflow-y-auto space-y-2 bg-gray-50">
                    {subjectList.map(subj => (
                      <label key={subj} className="flex items-center gap-2 cursor-pointer hover:bg-white p-1.5 rounded-lg transition-colors">
                        <input type="checkbox" checked={editSubjects.includes(subj)} onChange={() => toggleSubject(subj)} className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500" />
                        <span className="text-sm text-gray-700">{subj}</span>
                      </label>
                    ))}
                  </div>
                  {editSubjects.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {editSubjects.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-sky-100 text-sky-700 rounded-full text-xs font-medium flex items-center gap-1">
                          {s} <button type="button" onClick={() => toggleSubject(s)}><X className="w-3 h-3" /></button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex justify-end gap-3 pt-3 border-t">
                  <button onClick={() => setShowEditModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
                  <button onClick={handleSaveEdit} disabled={editSaving} className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-sky-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-sky-800 transition-all hover:scale-105 disabled:opacity-60">
                    {editSaving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DELETE MODAL */}
      <AnimatePresence>
        {showDeleteModal && selectedTeacher && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
              <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 rounded-t-2xl">
                <h3 className="text-lg font-bold text-white flex items-center gap-2"><Trash2 className="w-5 h-5" /> Delete Teacher</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6">Are you sure you want to delete <strong>{selectedTeacher.name}</strong>? This cannot be undone.</p>
                <div className="flex justify-end gap-3">
                  <button onClick={() => { setShowDeleteModal(false); setSelectedTeacher(null); }} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
                  <button onClick={handleDelete} className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all hover:scale-105">Delete</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageTeachers;
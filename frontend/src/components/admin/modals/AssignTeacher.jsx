import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookMarked, School, BookOpen, CheckCircle, User } from 'lucide-react';

const defaultSubjects = [
    'Mathematics', 'Science', 'English', 'Hindi', 'Social Studies',
    'Computer Science', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology'
];
const defaultClasses = [
    'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
    'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
];

const AssignTeacherModal = ({
    teacher,
    onClose,
    onSave,
    assignSaving,
    availableSubjects = [],
    availableClasses = [],
}) => {
    const [assignClass, setAssignClass] = useState(teacher?.assignedClass || '');
    const [assignSubjects, setAssignSubjects] = useState(teacher?.subjects || []);

    const subjectList = availableSubjects.length > 0
        ? availableSubjects.map(s => s.subjectName)
        : defaultSubjects;

    const classList = availableClasses.length > 0
        ? availableClasses.map(c => `${c.className}${c.section ? ` - ${c.section}` : ''}`)
        : defaultClasses;

    const toggleSubject = (subj) =>
        setAssignSubjects(prev =>
            prev.includes(subj) ? prev.filter(s => s !== subj) : [...prev, subj]
        );

    const handleSave = () => onSave({ assignedClass: assignClass, subjects: assignSubjects });

    if (!teacher) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.93, opacity: 0, y: 24 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.93, opacity: 0, y: 24 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-violet-100"
                >
                    {/* Header */}
                    <div className="relative bg-gradient-to-br from-violet-600 via-purple-600 to-violet-700 px-7 py-5">
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '22px 22px' }}
                        />
                        <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                    <BookMarked className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">Assign Class & Subjects</h3>
                                    <p className="text-violet-200 text-xs mt-0.5">Configure teaching assignment</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all"
                            >
                                <X className="w-4 h-4 text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Teacher badge */}
                    <div className="px-6 pt-5">
                        <div className="flex items-center gap-3 p-3 bg-violet-50 rounded-2xl border border-violet-100">
                            <div className="w-9 h-9 bg-gradient-to-br from-violet-200 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                                <User className="w-4 h-4 text-violet-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{teacher.name}</p>
                                <p className="text-xs text-violet-500 font-mono">{teacher.teacherId}</p>
                            </div>
                            {teacher.assignedClass && (
                                <span className="ml-auto px-2.5 py-1 bg-violet-600 text-white text-xs rounded-lg font-medium">
                                    {teacher.assignedClass}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="p-6 space-y-5">
                        {/* Class Select */}
                        <div>
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-2">
                                <span className="w-5 h-5 bg-violet-100 rounded-md flex items-center justify-center">
                                    <School className="w-3 h-3 text-violet-600" />
                                </span>
                                Select Class
                            </label>
                            <select
                                value={assignClass}
                                onChange={e => setAssignClass(e.target.value)}
                                className="w-full px-4 py-2.5 border border-violet-100 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 text-gray-800 text-sm transition-all"
                            >
                                <option value="">— Select a Class —</option>
                                {classList.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Subjects */}
                        <div>
                            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-2">
                                <span className="w-5 h-5 bg-violet-100 rounded-md flex items-center justify-center">
                                    <BookOpen className="w-3 h-3 text-violet-600" />
                                </span>
                                Select Subjects
                                <span className="text-gray-400 font-normal">(multiple allowed)</span>
                            </label>

                            <div className="border border-violet-100 rounded-2xl overflow-hidden bg-gray-50/50">
                                <div className="max-h-44 overflow-y-auto p-2 space-y-0.5">
                                    {subjectList.map(subj => {
                                        const checked = assignSubjects.includes(subj);
                                        return (
                                            <label
                                                key={subj}
                                                className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-xl transition-all ${checked ? 'bg-violet-50 border border-violet-200' : 'hover:bg-white border border-transparent'
                                                    }`}
                                            >
                                                <div className={`w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${checked ? 'bg-violet-600 border-violet-600' : 'border-gray-300'
                                                    }`}>
                                                    {checked && <CheckCircle className="w-3 h-3 text-white" />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => toggleSubject(subj)}
                                                    className="sr-only"
                                                />
                                                <span className={`text-sm font-medium transition-colors ${checked ? 'text-violet-700' : 'text-gray-600'}`}>
                                                    {subj}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Selected chips */}
                            {assignSubjects.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-2.5 flex flex-wrap gap-1.5"
                                >
                                    {assignSubjects.map(s => (
                                        <span
                                            key={s}
                                            className="flex items-center gap-1 px-2.5 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-semibold"
                                        >
                                            {s}
                                            <button
                                                type="button"
                                                onClick={() => toggleSubject(s)}
                                                className="w-3.5 h-3.5 bg-violet-200 hover:bg-violet-300 rounded-full flex items-center justify-center transition-all"
                                            >
                                                <X className="w-2 h-2" />
                                            </button>
                                        </span>
                                    ))}
                                </motion.div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                            <button
                                onClick={onClose}
                                className="px-5 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600 text-sm font-medium transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={assignSaving}
                                className="group relative flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 active:scale-95 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-violet-200 disabled:opacity-60 overflow-hidden"
                            >
                                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none" />
                                {assignSaving
                                    ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    : <CheckCircle className="w-4 h-4" />
                                }
                                Save Assignment
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AssignTeacherModal;
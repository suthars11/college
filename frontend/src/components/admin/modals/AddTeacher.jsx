import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, UserPlus, Send, CheckCircle, AlertCircle
} from 'lucide-react';

const qualifications = ['B.Ed', 'M.Ed', 'BA B.Ed', 'BSc B.Ed', 'MA', 'MSc', 'PhD', 'Diploma', 'Certificate'];

const INITIAL = {
    name: '', email: '', phone: '', gender: '',
    qualification: '', experience: '', joiningDate: '',
    salary: '',
};

const inp = (err) =>
    `w-full bg-white border rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-violet-500/20 ${err ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-violet-500'
    }`;

const Label = ({ children }) => (
    <label className="block text-sm font-semibold text-slate-700 mb-1">{children}</label>
);

const Err = ({ msg }) => msg ? <p className="text-red-500 text-xs mt-1">{msg}</p> : null;

const AddTeacherModal = ({ isOpen, onClose, onSubmit, loading, success }) => {
    const [form, setForm] = useState(INITIAL);
    const [errors, setErrors] = useState({});

    if (!isOpen) return null;

    const update = (field) => (e) => {
        setForm(f => ({ ...f, [field]: e.target.value }));
        if (errors[field]) setErrors(errs => { const n = { ...errs }; delete n[field]; return n; });
    };

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name is required';
        if (!form.email.trim()) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format';
        if (!form.phone.trim()) errs.phone = 'Phone is required';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        onSubmit(form);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

                {/* backdrop */}
                <motion.div
                    key="backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                />

                {/* panel — scale + fade, same feel as AddAdminModal */}
                <motion.div
                    key="panel"
                    initial={{ opacity: 0, scale: 0.95, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 24 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10"
                >

                    {/* ── Header ── */}
                    <div className="bg-slate-50 border-b border-gray-100 px-6 py-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
                                <UserPlus className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-800">Add New Teacher</h2>
                                <p className="text-xs text-slate-500">Create a teacher account for your school</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* ── Form ── */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-6 space-y-4 overflow-y-auto"
                        style={{ maxHeight: 'calc(100dvh - 160px)' }}
                    >

                        {/* global error */}
                        <AnimatePresence>
                            {errors.submit && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm"
                                >
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" /> {errors.submit}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* row 1 — name + email */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Full Name <span className="text-red-400">*</span></Label>
                                <input type="text" placeholder="e.g. Priya Sharma"
                                    value={form.name} onChange={update('name')}
                                    className={inp(errors.name)} />
                                <Err msg={errors.name} />
                            </div>
                            <div>
                                <Label>Email Address <span className="text-red-400">*</span></Label>
                                <input type="email" placeholder="teacher@school.com"
                                    value={form.email} onChange={update('email')}
                                    className={inp(errors.email)} />
                                <Err msg={errors.email} />
                            </div>
                        </div>

                        {/* row 2 — phone + gender */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Phone <span className="text-red-400">*</span></Label>
                                <input type="tel" placeholder="+91 98765 43210"
                                    value={form.phone} onChange={update('phone')}
                                    className={inp(errors.phone)} />
                                <Err msg={errors.phone} />
                            </div>
                            <div>
                                <Label>Gender</Label>
                                <select value={form.gender} onChange={update('gender')} className={inp(false)}>
                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        {/* row 3 — qualification + experience */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Qualification</Label>
                                <select value={form.qualification} onChange={update('qualification')} className={inp(false)}>
                                    <option value="">Select…</option>
                                    {qualifications.map(q => <option key={q}>{q}</option>)}
                                </select>
                            </div>
                            <div>
                                <Label>Experience (years)</Label>
                                <input type="number" placeholder="e.g. 5" min="0"
                                    value={form.experience} onChange={update('experience')}
                                    className={inp(false)} />
                            </div>
                        </div>

                        {/* row 4 — joining date + salary */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Joining Date</Label>
                                <input type="date"
                                    value={form.joiningDate} onChange={update('joiningDate')}
                                    className={inp(false)} />
                            </div>
                            <div>
                                <Label>Salary / month (₹)</Label>
                                <input type="number" placeholder="e.g. 50000" min="0"
                                    value={form.salary} onChange={update('salary')}
                                    className={inp(false)} />
                            </div>
                        </div>


                        {/* ── Actions ── */}
                        <div className="flex items-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-5 py-2.5 rounded-xl border border-gray-200 text-slate-600 text-sm font-semibold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading || success}
                                className={`flex items-center justify-center gap-2 px-8 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-lg disabled:opacity-60 min-w-[140px]
                  ${success
                                        ? 'bg-emerald-500 shadow-emerald-200'
                                        : 'bg-violet-600 hover:bg-violet-700 shadow-violet-200 hover:shadow-violet-300'
                                    }`}
                            >
                                {loading ? (
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : success ? (
                                    <><CheckCircle className="w-4 h-4" /> Added!</>
                                ) : (
                                    <><Send className="w-4 h-4" /> Add Teacher</>
                                )}
                            </button>
                        </div>

                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default AddTeacherModal;
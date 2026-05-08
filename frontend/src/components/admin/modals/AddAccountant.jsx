import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X, Send, CheckCircle, AlertCircle, Calculator, Camera, User
} from 'lucide-react';

const qualifications = ['B.Com', 'M.Com', 'BBA', 'MBA', 'CA', 'CMA', 'CS', 'ICWA', 'B.Sc (Accounting)', 'Diploma in Accounting'];

const INITIAL = {
    name: '',
    email: '',
    phone: '',
    gender: '',
    qualification: '',
    experience: '',
    joiningDate: '',
    salary: '',
    dob: '',
    address: '',
    photo: null,
    photoPreview: null,
};

const inp = (err) =>
    `w-full bg-white border rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-violet-500/20 ${err
        ? 'border-red-400 focus:border-red-400'
        : 'border-gray-200 focus:border-violet-500'
    }`;

const Label = ({ children }) => (
    <label className="block text-sm font-semibold text-slate-700 mb-1">{children}</label>
);

const Err = ({ msg }) => msg ? <p className="text-red-500 text-xs mt-1">{msg}</p> : null;

const AddAccountantModal = ({ isOpen, onClose, onSubmit, loading, success }) => {
    const [form, setForm] = useState(INITIAL);
    const [errors, setErrors] = useState({});

    if (!isOpen) return null;

    const update = (field) => (e) => {
        setForm(f => ({ ...f, [field]: e.target.value }));
        if (errors[field]) setErrors(errs => { const n = { ...errs }; delete n[field]; return n; });
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setForm(f => ({
            ...f,
            photo: file,
            photoPreview: URL.createObjectURL(file),
        }));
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

                {/* Backdrop */}
                <motion.div
                    key="backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                />

                {/* Panel */}
                <motion.div
                    key="panel"
                    initial={{ opacity: 0, scale: 0.95, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 24 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10"
                >

                    {/* Header */}
                    <div className="bg-slate-50 border-b border-gray-100 px-6 py-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <Calculator className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-800">Add New Accountant</h2>
                                <p className="text-xs text-slate-500">Create an accountant account for your school</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-6 space-y-4 overflow-y-auto"
                        style={{ maxHeight: 'calc(100dvh - 160px)' }}
                    >

                        {/* Global error */}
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

                        {/* Photo upload */}
                        <div className="flex items-center gap-5 pb-2">
                            <div className="relative group flex-shrink-0">
                                <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-gray-200 bg-slate-50 overflow-hidden flex items-center justify-center transition-all group-hover:border-emerald-400">
                                    {form.photoPreview ? (
                                        <img src={form.photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-8 h-8 text-slate-300" />
                                    )}
                                    <label className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-2xl">
                                        <Camera className="w-6 h-6 text-white" />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handlePhotoChange}
                                        />
                                    </label>
                                </div>
                                {form.photoPreview && (
                                    <button
                                        type="button"
                                        onClick={() => setForm(f => ({ ...f, photo: null, photoPreview: null }))}
                                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">Profile Photo</p>
                                <p className="text-xs text-slate-400 mt-0.5">JPG, PNG or WEBP · Used on ID card</p>
                                <label className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors">
                                    <Camera className="w-3.5 h-3.5" />
                                    {form.photoPreview ? 'Change photo' : 'Upload photo'}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handlePhotoChange}
                                    />
                                </label>
                            </div>
                        </div>

                        {/* Row 1 — name + email */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Full Name <span className="text-red-400">*</span></Label>
                                <input
                                    type="text"
                                    placeholder="e.g. Ramesh Gupta"
                                    value={form.name}
                                    onChange={update('name')}
                                    className={inp(errors.name)}
                                />
                                <Err msg={errors.name} />
                            </div>
                            <div>
                                <Label>Email Address <span className="text-red-400">*</span></Label>
                                <input
                                    type="email"
                                    placeholder="accountant@school.com"
                                    value={form.email}
                                    onChange={update('email')}
                                    className={inp(errors.email)}
                                />
                                <Err msg={errors.email} />
                            </div>
                        </div>

                        {/* Row 2 — phone + gender */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Phone <span className="text-red-400">*</span></Label>
                                <input
                                    type="tel"
                                    placeholder="+91 98765 43210"
                                    value={form.phone}
                                    onChange={update('phone')}
                                    className={inp(errors.phone)}
                                />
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

                        {/* Row 3 — qualification + experience */}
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
                                <input
                                    type="number"
                                    placeholder="e.g. 5"
                                    min="0"
                                    value={form.experience}
                                    onChange={update('experience')}
                                    className={inp(false)}
                                />
                            </div>
                        </div>

                        {/* Row 4 — DOB + joining date */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Date of Birth</Label>
                                <input
                                    type="date"
                                    value={form.dob}
                                    onChange={update('dob')}
                                    className={inp(false)}
                                />
                            </div>
                            <div>
                                <Label>Joining Date</Label>
                                <input
                                    type="date"
                                    value={form.joiningDate}
                                    onChange={update('joiningDate')}
                                    className={inp(false)}
                                />
                            </div>
                        </div>

                        {/* Row 5 — salary + address */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label>Salary / month (₹)</Label>
                                <input
                                    type="number"
                                    placeholder="e.g. 45000"
                                    min="0"
                                    value={form.salary}
                                    onChange={update('salary')}
                                    className={inp(false)}
                                />
                            </div>
                            <div>
                                <Label>Residential Address</Label>
                                <input
                                    type="text"
                                    placeholder="Enter address"
                                    value={form.address}
                                    onChange={update('address')}
                                    className={inp(false)}
                                />
                            </div>
                        </div>

                        {/* Actions */}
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
                                className={`flex items-center justify-center gap-2 px-8 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-lg disabled:opacity-60 min-w-[160px]
                  ${success
                                        ? 'bg-emerald-500 shadow-emerald-200'
                                        : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200 hover:shadow-emerald-300'
                                    }`}
                            >
                                {loading ? (
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : success ? (
                                    <><CheckCircle className="w-4 h-4" /> Added!</>
                                ) : (
                                    <><Send className="w-4 h-4" /> Add Accountant</>
                                )}
                            </button>
                        </div>

                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default AddAccountantModal;
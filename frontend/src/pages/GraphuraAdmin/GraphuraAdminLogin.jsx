import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaEye, FaEyeSlash, FaShieldAlt, FaCrown, FaLock, FaKey,
    FaHome, FaArrowLeft, FaChartLine, FaUsers, FaSchool, FaGlobe,
    FaFingerprint, FaShieldVirus, FaMicrochip, FaNetworkWired, FaBuilding, FaGraduationCap
} from 'react-icons/fa';
import {
    graphuraAdminLogin,
    selectGraphuraLoginLoading,
    clearErrors,
    selectGraphuraLoginError
} from '../../features/auth/graphuraAuthSlice';

const GraphuraAdminLogin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const loading = useSelector(selectGraphuraLoginLoading);
    const error = useSelector(selectGraphuraLoginError);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [graphuraKey, setGraphuraKey] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showKey, setShowKey] = useState(false);
    const [submitAttempted, setSubmitAttempted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const formRef = useRef(null);

    useEffect(() => {
        if (submitAttempted && (email || password || graphuraKey)) {
            dispatch(clearErrors());
        }
    }, [email, password, graphuraKey, submitAttempted, dispatch]);

    const onSubmit = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isSubmitting) return;

        setSubmitAttempted(true);
        setIsSubmitting(true);
        dispatch(clearErrors());

        if (!email.trim() || !password.trim() || !graphuraKey.trim()) {
            toast.error('All three credentials are required.', {
                icon: '🔐',
                style: { background: '#fef2f2', color: '#991b1b', borderRadius: '12px' }
            });
            setIsSubmitting(false);
            return;
        }

        try {
            await dispatch(graphuraAdminLogin({ email, password, graphuraKey })).unwrap();
            toast.success('Access granted. Welcome, Graphura.', {
                icon: '👑',
                style: { background: '#f0fdf4', color: '#166534', borderRadius: '12px' }
            });
            navigate('/graphura-admin/dashboard');
        } catch (err) {
            toast.error(err || 'Authentication failed. Please check your credentials.', {
                icon: '⚠️',
                style: { background: '#fef2f2', color: '#991b1b', borderRadius: '12px' }
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBackToHome = () => {
        navigate('/');
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.6, type: "spring", stiffness: 100, damping: 15 }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">

            {/* Premium Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                {/* Animated Gradient Orbs */}
                <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-3xl animate-pulse-slow delay-1500"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-50/60 via-transparent to-purple-50/60 rounded-full blur-3xl"></div>

                {/* Geometric Grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}></div>

                {/* Floating Particles */}
                {[...Array(40)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-indigo-300/30 rounded-full"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0, 0.4, 0],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 4,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex flex-col">

                {/* Header with Back Button */}
                <header className="sticky top-0 z-20 py-4 px-6 md:py-5 md:px-8 flex items-center justify-between border-b border-gray-200/50 bg-white/80 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05, x: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleBackToHome}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-md transition-all duration-300"
                        >
                            <FaArrowLeft className="w-4 h-4" />
                            <span className="text-sm font-medium hidden sm:inline">Back to Home</span>
                            <FaHome className="w-4 h-4 sm:hidden" />
                        </motion.button>

                        <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl opacity-20 blur-sm animate-pulse"></div>
                                <svg viewBox="0 0 36 36" className="w-7 h-7 md:w-8 md:h-8 relative z-10">
                                    <polygon
                                        points="18,2 33,10 33,26 18,34 3,26 3,10"
                                        fill="url(#headerGradient)"
                                        stroke="none"
                                    />
                                    <defs>
                                        <linearGradient id="headerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#6366F1" />
                                            <stop offset="100%" stopColor="#3B82F6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <div>
                                <span className="text-gray-800 font-bold text-xl md:text-2xl tracking-tight">Graphura</span>
                                <p className="text-[10px] md:text-xs text-gray-400 -mt-1">Sovereign Infrastructure</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-4 md:py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full border border-indigo-100/50 shadow-sm">
                        <FaShieldAlt className="w-3 h-3 text-indigo-500 animate-pulse" />
                        <span className="text-[10px] md:text-xs font-semibold text-indigo-600 whitespace-nowrap">Graphura Admin Access</span>
                    </div>
                </header>

                {/* Main Content - Side by Side Layout */}
                <div className="flex-1 flex items-center justify-center py-8 md:py-12">
                    <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

                        {/* Left Side - Brand Story & Stats Cards */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="space-y-6"
                        >
                            <motion.div variants={itemVariants}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full mb-6 border border-indigo-100">
                                    <FaCrown className="w-4 h-4 text-indigo-500" />
                                    <span className="text-sm font-bold text-indigo-600 tracking-wider">ULTIMATE AUTHORITY • ROOT ACCESS</span>
                                </div>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-4">
                                    <span className="block text-gray-800">The Root of</span>
                                    <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                                        Every School.
                                    </span>
                                </h1>
                                <p className="text-gray-500 text-base lg:text-lg leading-relaxed">
                                    Sovereign terminal with unrestricted authority across the entire Graphura ecosystem.
                                    Fortified with advanced safeguards to ensure uncompromising data integrity and protection.
                                </p>
                            </motion.div>

                            {/* Stats Cards Grid */}
                            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: FaSchool, label: 'Schools', value: '500+', color: 'from-emerald-500 to-teal-500', bgColor: 'bg-emerald-50' },
                                    { icon: FaGraduationCap, label: 'Students', value: '50K+', color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50' },
                                    { icon: FaUsers, label: 'Teachers', value: '5K+', color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-50' },
                                    { icon: FaGlobe, label: 'Countries', value: '25+', color: 'from-orange-500 to-red-500', bgColor: 'bg-orange-50' }
                                ].map((stat, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        className={`${stat.bgColor} backdrop-blur-sm rounded-2xl p-4 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group`}
                                    >
                                        <stat.icon className={`w-6 h-6 md:w-7 md:h-7 mx-auto mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform`} />
                                        <p className="text-xl md:text-2xl font-bold text-gray-800">{stat.value}</p>
                                        <p className="text-xs text-gray-500">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* Security Features Card */}
                            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <FaShieldVirus className="text-indigo-500" />
                                    Security Protocol
                                </h3>
                                <div className="space-y-3">
                                    {[
                                        { icon: FaShieldAlt, text: "256-bit Military Grade Encryption", desc: "Bank-level security", color: "text-indigo-500" },
                                        { icon: FaLock, text: "Zero-trust Security Model", desc: "Verify every request", color: "text-purple-500" },
                                        { icon: FaKey, text: "Multi-factor Authentication", desc: "Triple verification", color: "text-blue-500" }
                                    ].map((feature, idx) => (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ x: 5 }}
                                            className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
                                        >
                                            <feature.icon className={`w-5 h-5 ${feature.color} mt-0.5`} />
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">{feature.text}</p>
                                                <p className="text-xs text-gray-500">{feature.desc}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>


                        </motion.div>

                        {/* Right Side - Login Card */}
                        <div className="lg:sticky lg:top-18">
                            <motion.div
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                className="relative"
                            >
                                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                                    {/* Premium Gradient Top Bar */}
                                    <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500"></div>

                                    <div className="p-6 md:p-2">
                                        <div className="mb-6 text-center">
                                            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl">
                                                <FaShieldAlt className="w-8 h-8 text-indigo-500" />
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-800">Command Access</h2>
                                            <p className="text-sm text-gray-500 mt-1">Enter your credentials to access sovereign infrastructure</p>
                                        </div>

                                        <form ref={formRef} onSubmit={onSubmit} className="space-y-5 px-5 sm:px-10">
                                            {/* Email Field */}
                                            <div>
                                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                                                    Admin Email
                                                </label>
                                                <input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                    placeholder="admin@graphura.com"
                                                    className={`w-full px-4 py-3 rounded-xl text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 bg-gray-50 border ${focusedField === 'email' ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-gray-200'}`}
                                                />
                                            </div>

                                            {/* Password Field */}
                                            <div>
                                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                                                    Password
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type={showPassword ? 'text' : 'password'}
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        onFocus={() => setFocusedField('password')}
                                                        onBlur={() => setFocusedField(null)}
                                                        placeholder="••••••••••••"
                                                        className={`w-full px-4 py-3 pr-12 rounded-xl text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 bg-gray-50 border ${focusedField === 'password' ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-gray-200'}`}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                    >
                                                        {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Graphura Key Field */}
                                            <div>
                                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                                                    Sovereign Key
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type={showKey ? 'text' : 'password'}
                                                        value={graphuraKey}
                                                        onChange={(e) => setGraphuraKey(e.target.value)}
                                                        onFocus={() => setFocusedField('key')}
                                                        onBlur={() => setFocusedField(null)}
                                                        placeholder="••••••••••••••••"
                                                        className={`w-full px-4 py-3 pr-12 rounded-xl text-indigo-700 placeholder-indigo-300 outline-none transition-all duration-200 bg-indigo-50/50 font-mono border ${focusedField === 'key' ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-indigo-200'}`}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowKey(!showKey)}
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-600 transition-colors"
                                                    >
                                                        {showKey ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                                    </button>
                                                </div>
                                                <p className="text-[10px] text-gray-400 mt-1.5 flex items-center gap-1">
                                                    <FaKey className="w-2 h-2" />
                                                    Infrastructure-level authentication key
                                                </p>
                                            </div>

                                            {/* Error Message */}
                                            <AnimatePresence>
                                                {submitAttempted && error && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        className="p-3 rounded-xl bg-red-50 border border-red-100"
                                                    >
                                                        <p className="text-xs text-red-600 text-center">
                                                            {typeof error === 'string'
                                                                ? error
                                                                : error.login || error.message || 'Authentication failed. Please verify your credentials.'}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            {/* Submit Button */}
                                            <motion.button
                                                type="submit"
                                                disabled={isSubmitting}
                                                whileHover={!isSubmitting ? {} : { scale: 1.02 }}
                                                whileTap={!isSubmitting ? {} : { scale: 0.98 }}
                                                className="relative w-full py-3.5 rounded-xl font-bold text-sm tracking-wide uppercase mt-2 overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-md"
                                            >
                                                <span className="relative z-10 flex items-center justify-center gap-2">
                                                    {!loading ? "Verification" : "Verifying..."}
                                                </span>
                                            </motion.button>
                                        </form>

                                        {/* Footer Note */}
                                        <div className="mt-6 pt-6 border-t border-gray-100">
                                            <div className="flex items-center justify-center gap-2">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                                </span>
                                                <p className="text-[10px] text-gray-400 text-center">
                                                    All access attempts are logged and audited. Unauthorised access is prohibited.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Access Info Card */}
                            <motion.div variants={itemVariants} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 mt-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <FaMicrochip className="text-indigo-500" />
                                    Access Credentials
                                </h3>
                                <div className="grid grid-cols-2 gap-3 p-4 md:p-2.5">
                                    {[
                                        { label: 'ACCESS TIER', value: 'Ω — Unrestricted', icon: FaCrown },
                                        { label: 'SCOPE', value: 'All Organisations', icon: FaGlobe },
                                        { label: 'AUTH FACTORS', value: 'Triple Verified', icon: FaFingerprint },
                                        { label: 'SESSION', value: 'Super Admin', icon: FaShieldAlt }
                                    ].map((item, idx) => (
                                        <div key={idx} className="bg-white rounded-xl p-3 border border-gray-100">
                                            <div className="flex items-center gap-1 mb-1">
                                                <item.icon className="w-3 h-3 text-indigo-400" />
                                                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{item.label}</p>
                                            </div>
                                            <p className="text-sm font-bold text-indigo-600 mt-1">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <footer className="py-4 text-center border-t border-gray-100 bg-white/50 backdrop-blur-sm">
                    <p className="text-[11px] text-gray-400">
                        &copy; {new Date().getFullYear()} Graphura Sovereign Infrastructure. All Rights Reserved.
                    </p>
                </footer>
            </div>

            {/* Add keyframe animations */}
            <style jsx>{`
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.6; transform: scale(1.05); }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 4s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default GraphuraAdminLogin;
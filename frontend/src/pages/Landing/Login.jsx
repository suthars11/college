import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaUserGraduate,
  FaUsers,
  FaMoneyBillWave
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";

import { useDispatch, useSelector } from 'react-redux';
import { loginAdmin, clearError as clearAdminError, clearMessage } from '../../features/auth/adminAuthSlice';
import { teacherLogin, clearErrors as clearTeacherErrors } from "../../features/auth/teacherAuthSlice";
import { principalLogin, clearErrors as clearPrincipalErrors } from "../../features/auth/principalAuthSlice";
import { accountantLogin, clearErrors as clearAccountantErrors } from "../../features/auth/accountantAuthSlice";

import toast from "react-hot-toast";

const roleOptions = [
  {
    value: "Principal",
    subtitle: "Oversee school operations, staff, and academic policies",
    icon: FaShieldAlt,
    accent: "from-rose-400 to-pink-300",
    soft: "from-rose-50 to-pink-50 border-rose-100",
  },
  {
    value: "Admin",
    subtitle: "Manage users, analytics, and school-level controls",
    icon: FaShieldAlt,
    accent: "from-orange-400 to-yellow-400",
    soft: "from-orange-50 to-yellow-50 border-orange-100",
  },
  {
    value: "Teacher",
    subtitle: "Handle classes, attendance, assignments, and grading",
    icon: FaUserGraduate,
    accent: "from-green-400 to-blue-300",
    soft: "from-emerald-50 to-sky-50 border-emerald-100",
  },
  {
    value: "Accountant",
    subtitle: "Manage fees, payments, invoices, and financial records",
    icon: FaMoneyBillWave,
    accent: "from-yellow-400 to-amber-400",
    soft: "from-yellow-50 to-amber-50 border-yellow-100",
  },
  {
    value: "Parent",
    subtitle: "Track student progress, fees, and school notices",
    icon: FaUsers,
    accent: "from-purple-400 to-blue-300",
    soft: "from-indigo-50 to-sky-50 border-sky-100",
  },
  {
    value: "Student",
    subtitle: "View timetable, assignments, results, and announcements",
    icon: FaUserGraduate,
    accent: "from-cyan-400 to-teal-300",
    soft: "from-cyan-50 to-teal-50 border-cyan-100",
  },
];

export default function Login() {
  // ✅ All hooks are now correctly inside the component body
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading: adminLoading, error: adminError } = useSelector((state) => state.adminAuth);
  const { loading: teacherLoading } = useSelector((state) => state.teacherAuth);
  const { loading: principalLoading } = useSelector((state) => state.principalAuth);
  const { loading: accountantLoading } = useSelector((state) => state.accountantAuth);

  const [formData, setFormData] = useState({
    loginId: "",
    password: "",
    role: "Admin",
  });
  const loading =
    formData.role === "Teacher" ? teacherLoading.login
      : formData.role === "Principal" ? principalLoading.login
        : formData.role === "Accountant" ? accountantLoading.login
          : adminLoading;

  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.role === "Admin") {
      dispatch(loginAdmin({ loginId: formData.loginId, password: formData.password }))
        .unwrap()
        .then(() => navigate("/admin/dashboard"))
        .catch((error) => {
          toast.error(error?.message || "Login failed. Please check your credentials and try again.");
        });
    } else if (formData.role === "Teacher") {
      dispatch(teacherLogin({ loginId: formData.loginId, password: formData.password }))
        .unwrap()
        .then(() => navigate("/teacher/dashboard"))
        .catch((error) => {
          toast.error(error || "Login failed. Please check your credentials and try again.");
        });
    } else if (formData.role === "Principal") {
      dispatch(principalLogin({ loginId: formData.loginId, password: formData.password }))
        .unwrap()
        .then(() => navigate("/principal/dashboard"))
        .catch((error) => {
          toast.error(error || "Login failed. Please check your credentials and try again.");
        });
    } else if (formData.role === "Accountant") {
      dispatch(accountantLogin({ loginId: formData.loginId, password: formData.password }))
        .unwrap()
        .then(() => navigate("/accountant/dashboard"))
        .catch((error) => {
          toast.error(error || "Login failed. Please check your credentials and try again.");
        });
    }
  };

  useEffect(() => {
    dispatch(clearAdminError());
    dispatch(clearTeacherErrors());
    dispatch(clearPrincipalErrors());
    dispatch(clearAccountantErrors());
    dispatch(clearMessage());
}, [dispatch]);

  const selectedRole =
    roleOptions.find((option) => option.value === formData.role) ||
    roleOptions[0];
  const SelectedRoleIcon = selectedRole.icon;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-100 via-white to-sky-50">
      <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-orange-200/45 blur-3xl" />
      <div className="absolute -right-16 top-24 h-80 w-80 rounded-full bg-sky-200/55 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-emerald-100/45 blur-3xl" />

      <div className="mx-auto flex h-full min-h-screen w-full max-w-[1200px] items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-[0_20px_50px_rgba(15,23,42,0.10)] backdrop-blur-sm lg:grid-cols-[0.9fr_1.1fr]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-400 via-sky-400 to-emerald-400" />

          <aside className="hidden border-r border-slate-200 bg-gradient-to-br from-slate-50 via-white to-sky-50 p-8 lg:flex lg:flex-col">
            <Link to="/" className="inline-flex items-center gap-2">
              <MdDashboard className="text-3xl text-slate-700" />
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-sky-700 bg-clip-text text-transparent">
                EduAI
              </span>
            </Link>

            <div className="mt-10 space-y-3">
              <p className="inline-flex rounded-full border border-sky-200 bg-gradient-to-r from-sky-50 to-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
                Professional Access
              </p>
              <h2 className="text-[30px] font-semibold leading-tight text-slate-900">
                Secure login for
                <br />
                every school role.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                Clean enterprise style with focused role-based access to your
                School ERP workspace.
              </p>
            </div>

            <div className="h-full max-h-50 mt-8 space-y-3 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-200">
              {roleOptions.map((option) => {
                const RoleIcon = option.icon;
                return (
                  <div
                    key={option.value}
                    className={`rounded-xl border bg-gradient-to-r p-3 ${option.soft}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br ${option.accent} text-xs text-white shadow-sm`}
                      >
                        <RoleIcon />
                      </span>
                      <p className="text-sm font-semibold text-slate-900">
                        {option.value}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {option.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto rounded-xl border border-slate-200 bg-white/90 p-3 text-xs text-slate-600 shadow-sm">
              Use your assigned Login Id and password to continue.
            </div>
          </aside>

          <section className="bg-white/85 p-6 sm:p-8 lg:p-10">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 lg:hidden"
            >
              <MdDashboard className="text-3xl text-slate-700" />
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-sky-700 bg-clip-text text-transparent">
                EduAI
              </span>
            </Link>

            <p className="inline-flex rounded-full border border-sky-200 bg-gradient-to-r from-sky-50 to-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
              Welcome Back
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-[34px]">
              Sign in to your account
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Enter your Login Id, password, and role to continue.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="loginId"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    {formData.role === "Teacher" ? "login ID" : "Login Id"}
                  </label>
                  <input
                    id="loginId"
                    name="loginId"
                    type="text"
                    value={formData.loginId}
                    onChange={handleInputChange}
                    placeholder="Enter your login id"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="role"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    Choose Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  >
                    {roleOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.value}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div
                className={`rounded-xl border bg-gradient-to-r px-4 py-3 ${selectedRole.soft}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${selectedRole.accent} text-xs text-white shadow-sm`}
                  >
                    <SelectedRoleIcon />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedRole.value} Access
                    </p>
                    <p className="text-xs text-slate-600">
                      {selectedRole.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-900 via-sky-700 to-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:from-slate-900 hover:via-sky-800 hover:to-cyan-700 disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
                <FaArrowRight className="text-xs transition group-hover:translate-x-0.5" />
              </button>
            </form>

            {adminError && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {adminError}
              </p>
            )}

            {loading && !adminError && (
              <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Login successful. Redirecting to dashboard...
              </p>
            )}

            <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
              <button
                type="button"
                className="font-medium text-slate-500 transition hover:text-sky-700"
              >
                Forgot password?
              </button>
              <Link
                to="/"
                className="font-semibold text-slate-900 transition hover:text-sky-700"
              >
                Back to Home
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
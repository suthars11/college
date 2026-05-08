import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Added for redirection
import {
  School,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  MoreHorizontal,
  Eye,
  Mail,
  Phone,
  MapPin,
  Users,
  User,
  ChevronRight,
  TrendingUp,
  LayoutDashboard,
  Star,
  Users2
} from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { getSchoolRequests, acceptSchoolRequest, rejectSchoolRequest, clearError, clearMessage } from '../../features/superAdmin/superAdminSlice.js';
import toast from 'react-hot-toast';

// ─── Helpers ───────────────────────────────────────────────────
function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime();
  const m = Math.floor(diff / 60000), h = Math.floor(diff / 3600000), d = Math.floor(diff / 8400000);
  if (m < 60) return `${m}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${d}d ago`;
}

const STATUS_STYLE = {
  pending: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", dot: "bg-amber-500", label: "Pending Review" },
  accepted: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100", dot: "bg-emerald-500", label: "Approved" },
  rejected: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100", dot: "bg-rose-500", label: "Declined" },
};

// ─── View Modal ───────────────────────────────────────────────────────────────
function ViewModal({ request, onClose, onAccept, onReject }) {
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [loading, setLoading] = useState(null);

  if (!request) return null;
  const ss = STATUS_STYLE[request.status];

  const doAccept = async () => {
    setLoading("accept");
    await onAccept(request._id);
    setLoading(null);
    onClose();
  };

  const doReject = async () => {
    setLoading("reject");
    await onReject(request._id, rejectReason);
    setLoading(null);
    onClose();
  };

  const Field = ({ label, value, icon: Icon }) => (
    <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-100 hover:border-blue-200 transition-all group">
      <div className="flex items-center gap-2 mb-1 text-slate-400">
        {Icon && <Icon size={14} className="group-hover:text-blue-500 transition-colors" />}
        <p className="text-[10px] font-black uppercase tracking-widest">{label}</p>
      </div>
      <p className="text-sm font-bold text-slate-700">{value || "—"}</p>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl border border-white overflow-hidden animate-in fade-in zoom-in duration-300">

        <div className="bg-slate-900 px-10 py-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 flex justify-between items-start">
            <div className="flex gap-5 items-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
                <School size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white leading-tight">{request.schoolName}</h2>
                <div className="flex items-center gap-3 mt-2 text-slate-400 text-xs font-medium">
                  <span className="bg-white/10 px-2 py-1 rounded-md">ID: {request._id.slice(-6).toUpperCase()}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {timeAgo(request.createdAt)}</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-rose-500 hover:text-white transition-all text-xl">×</button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-10 space-y-10 bg-slate-50/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2">
                <LayoutDashboard size={14} /> Institution Profile
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Board" value={request.board} />
                <Field label="Founded" value={request.yearOfEstablishment} />
                <Field label="Medium" value={request.mediumOfInstruction} />
                <Field label="Grades" value={request.gradesOffered} />
                <Field label="Total Teachers" value={request.totalTeachers} icon={Users2} />
                <Field label="School Rating" value={`${request.rating || "0"}/5`} icon={Star} />
              </div>
              <Field label="School Address" value={request.address} icon={MapPin} />
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2">
                <Users size={14} /> Administration
              </h3>
              <div className="space-y-3">
                <Field label="Principal" value={request.principalName} icon={User} />
                <Field label="Official Contact" value={request.officialEmail} icon={Mail} />
                <Field label="Phone" value={request.officialPhone} icon={Phone} />
              </div>
            </div>
          </div>

          <div className={`rounded-3xl p-6 border ${ss.border} ${ss.bg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${ss.dot} animate-pulse`}></div>
                <p className={`font-bold text-sm ${ss.text}`}>Status: {ss.label}</p>
              </div>
              {request.status === "rejected" && (
                <p className="text-xs font-medium text-rose-400">Reason: {request.rejectionReason}</p>
              )}
            </div>
          </div>

          {showRejectBox && (
            <div className="animate-in slide-in-from-top-4 duration-300">
              <label className="block text-[11px] font-black text-rose-500 uppercase tracking-widest mb-2 ml-1">Rejection Remarks</label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Explain why this application is being declined..."
                className="w-full border-2 border-rose-100 bg-rose-50/30 rounded-[1.5rem] px-6 py-4 text-sm focus:outline-none focus:ring-4 focus:ring-rose-100 focus:border-rose-400 transition-all resize-none font-medium"
              />
            </div>
          )}
        </div>

        {request.status === "pending" && (
          <div className="px-10 py-6 border-t bg-white flex justify-end gap-4">
            {!showRejectBox ? (
              <>
                <button onClick={() => setShowRejectBox(true)}
                  className="px-8 py-3.5 rounded-2xl border-2 border-slate-100 text-slate-500 font-bold text-sm hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-all">
                  Decline Application
                </button>
                <button onClick={doAccept} disabled={loading === "accept"}
                  className="px-10 py-3.5 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-blue-600 shadow-xl shadow-blue-200 transition-all disabled:opacity-50 flex items-center gap-2">
                  {loading === "accept" ? "Processing..." : <><CheckCircle2 size={18} /> Approve & Send Access</>}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setShowRejectBox(false)} className="px-8 py-3.5 rounded-2xl font-bold text-slate-400 hover:text-slate-600 transition-all text-sm">
                  Back
                </button>
                <button onClick={doReject} disabled={loading === "reject"}
                  className="px-10 py-3.5 rounded-2xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 shadow-xl shadow-rose-200 transition-all flex items-center gap-2">
                  <XCircle size={18} /> {loading === "reject" ? "Processing..." : "Confirm Decline"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SchoolRequestsPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [viewReq, setViewReq] = useState(null);
  const { requests, loading, error, message } = useSelector((state) => state.superAdmin);
  console.log(requests);

  useEffect(() => {
    dispatch(getSchoolRequests());
  }, [dispatch]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
    }
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [message, error, dispatch]);

  const [acceptingId, setAcceptingId] = useState(null);

  const handleAccept = async (id) => {
    setAcceptingId(id);
    return dispatch(acceptSchoolRequest(id)).unwrap()
      .then(() => {
        dispatch(getSchoolRequests());
        navigate('/superadmin/all-school');
      })
      .catch((err) => {
        toast.error(err?.message || 'Failed to accept');
      })
      .finally(() => setAcceptingId(null));
  };

  const handleReject = async (id, reason) => {
    return dispatch(rejectSchoolRequest({ id, reason })).unwrap()
      .then(() => {
        toast.success('Application declined.');
        dispatch(getSchoolRequests());   // ← refresh list
      })
      .catch((err) => {
        toast.error(err?.message || 'Failed to reject');
      });
  };

  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    accepted: requests.filter((r) => r.status === "accepted").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  // ─── Filtering Logic (Hides accepted from this view) ──────────────────────
  const visible = requests.filter((r) => {
    // Only show pending and rejected in the onboarding queue
    const isInQueue = r.status === "pending" || r.status === "rejected";
    const matchFilter = filter === "all" ? isInQueue : r.status === filter;

    const q = search.toLowerCase();
    const matchSearch = !q || r.schoolName?.toLowerCase().includes(q) || r.officialEmail?.toLowerCase().includes(q);

    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-screen font-sans text-slate-900"
      style={{
        backgroundColor: '#eef2f7',
        backgroundImage: `radial-gradient(circle at 50% 0%, #dae5ff 0%, #eef2f7 75%), linear-gradient(to right, rgba(85, 132, 234, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(85, 132, 234, 0.05) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px'
      }}>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-[0.3em] mb-2">
            <TrendingUp size={16} /> Admin Intelligence
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Onboarding <span className="text-blue-600">Queue</span></h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Total Inbound", count: stats.total, color: "text-blue-600", bg: "bg-blue-600/10", icon: School },
          { label: "Awaiting Action", count: stats.pending, color: "text-amber-600", bg: "bg-amber-600/10", icon: Clock },
          { label: "Successfully Verified", count: stats.accepted, color: "text-emerald-600", bg: "bg-emerald-600/10", icon: CheckCircle2 },
          { label: "Closed/Declined", count: stats.rejected, color: "text-rose-600", bg: "bg-rose-600/10", icon: XCircle },
        ].map((s, i) => (
          <div key={i} className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-xl shadow-blue-900/5 group hover:-translate-y-1 transition-all duration-300 flex items-center gap-5">
            <div className={`w-16 h-16 rounded-2xl ${s.bg} ${s.color} flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-110 duration-500`}>
              <s.icon size={28} />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">{s.label}</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{s.count}</h3>
                <div className={`w-1.5 h-1.5 rounded-full ${s.bg.replace('/10', '')} opacity-40 animate-pulse`}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-white overflow-hidden">
        <div className="px-10 py-8 border-b border-slate-100 flex flex-wrap gap-5 items-center justify-between bg-white/40">
          <div className="relative w-full max-w-lg group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input
              type="text" placeholder="Search by institution or principal..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-2xl pl-14 pr-6 py-4 text-sm font-semibold outline-none ring-2 ring-transparent focus:ring-blue-100 focus:bg-white transition-all shadow-inner"
            />
          </div>
          <div className="flex gap-3 bg-white/50 backdrop-blur-lg p-2 rounded-[1.5rem] border border-white shadow-sm">
            {["all", "pending", "rejected"].map((f) => ( // Removed 'accepted' from quick filters
              <button key={f} onClick={() => setFilter(f)}
                className={`px-5 py-2.5 rounded-2xl text-[15px] font-black uppercase tracking-wider transition-all
                   ${filter === f ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white hover:text-blue-600"}`}>
                {f} {f !== "all" && <span className="ml-1 opacity-40">{stats[f]}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto p-2">
          {loading ? (
            <div className="text-center py-24"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div><p className="text-slate-400 font-bold animate-pulse">Synchronizing Data...</p></div>
          ) : visible.length === 0 ? (
            <div className="text-center py-24 text-slate-400">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6"><Search size={32} /></div>
              <p className="text-xl font-black text-slate-300">Queue is Clear</p>
              <p className="text-sm font-medium mt-1">No pending or rejected applications found.</p>
            </div>
          ) : (
            <table className="w-full border-separate border-spacing-y-2 px-6">
              <thead>
                <tr className="text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  <th className="px-6 py-4">Institution</th>
                  <th className="px-6 py-4">Principal Name</th>
                  <th className="px-6 py-4 text-center">Involvement</th>
                  <th className="px-6 py-4">Timeline</th>
                  <th className="px-6 py-4">Validation</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((req) => {
                  const ss = STATUS_STYLE[req.status];
                  return (
                    <tr key={req._id} className="group transition-all hover:translate-x-1">
                      <td className="px-6 py-5 bg-white border-y border-l border-slate-100 first:rounded-l-[2rem]">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">
                            {req.schoolName?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-black text-slate-800 text-sm leading-none mb-1.5">{req.schoolName}</p>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                              <MapPin size={10} /> {req.city}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 bg-white border-y border-slate-100">
                        <p className="font-black text-slate-800 text-sm leading-none mb-1.5">{req.principalName}</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">{req.officialEmail}</div>
                      </td>
                      <td className="px-6 py-5 bg-white border-y border-slate-100 text-center">
                        <p className="text-xs font-black text-slate-700">{req.totalStudents || '0'}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Enrollment</p>
                      </td>
                      <td className="px-6 py-5 bg-white border-y border-slate-100 whitespace-nowrap">
                        <p className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                          <Clock size={12} className="text-blue-500" /> {timeAgo(req.createdAt)}
                        </p>
                      </td>
                      <td className="px-6 py-5 bg-white border-y border-slate-100">
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${ss.bg} ${ss.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${ss.dot}`} /> {req.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 bg-white border-y border-r border-slate-100 last:rounded-r-[2rem] text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => setViewReq(req)} className="p-2.5 rounded-xl bg-blue-50 text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                            <Eye size={16} />
                          </button>
                          {req.status === "pending" && (
                            <>
                              <button
                                onClick={() => handleAccept(req._id)}
                                disabled={acceptingId === req._id}
                                className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-50 disabled:hover:text-emerald-600"
                              >
                                {acceptingId === req._id ? (
                                  <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <CheckCircle2 size={16} />
                                )}
                              </button>
                              <button onClick={() => setViewReq(req)} className="p-2.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm">
                                <XCircle size={16} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {viewReq && (
        <ViewModal
          request={viewReq}
          onClose={() => setViewReq(null)}
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}
    </div>
  );
}
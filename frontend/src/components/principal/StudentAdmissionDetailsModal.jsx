import React, { useState } from "react";
import {
  X, Mail, Phone, MapPin, User, GraduationCap,
  FileCheck, Calendar, BadgeCheck, FileText, Bus, HeartPulse
} from "lucide-react";

const tabItems = ["profile", "family", "academics", "documents"];

const statusStyles = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
  review: "bg-sky-100 text-sky-800",
};

const InfoRow = ({ label, value }) => (
  <div>
    <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
    <p className="text-sm font-semibold text-slate-800">{value || "—"}</p>
  </div>
);

const StudentAdmissionDetailsModal = ({
  request, onClose, onApprove, onReject, actionLoadingId,
}) => {
  const [activeTab, setActiveTab] = useState("profile");
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-start justify-between bg-gradient-to-r from-sky-600 to-cyan-500 px-6 py-5 text-white">
          <div className="flex gap-4 items-start">
            {/* Student Photo */}
            {request.student.photo ? (
              <img
                src={request.student.photo}
                alt={request.student.fullName}
                className="w-16 h-20 rounded-xl object-cover border-2 border-white/30 flex-shrink-0"
              />
            ) : (
              <div className="w-16 h-20 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <User className="h-8 w-8 text-white/60" />
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">Student Admission Profile</p>
              <h2 className="mt-1 text-2xl font-bold">{request.student.fullName}</h2>
              <p className="text-sm text-cyan-100 mt-0.5">{request.organizationName} — {request.branchName}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-white/20 px-3 py-1 font-semibold">{request.applicationNo}</span>
                {request.academic.appliedClass && (
                  <span className="rounded-full bg-white/20 px-3 py-1">
                    Class {request.academic.appliedClass}
                    {request.academic.preferredSection && ` - ${request.academic.preferredSection}`}
                  </span>
                )}
                <span className={`rounded-full px-3 py-1 font-semibold capitalize ${statusStyles[request.status] || "bg-slate-200 text-slate-800"}`}>
                  {request.status}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="rounded-xl bg-white/20 p-2 text-white hover:bg-white/30">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 px-6 pt-4">
          <div className="flex flex-wrap gap-2">
            {tabItems.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-t-xl px-4 py-2 text-sm font-semibold capitalize transition ${
                  activeTab === tab ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-h-[55vh] overflow-y-auto p-6">

          {activeTab === "profile" && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-slate-800">
                  <User className="h-4 w-4" />
                  <p className="text-sm font-bold">Personal Details</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoRow label="Full Name" value={request.student.fullName} />
                  <InfoRow label="Gender" value={request.student.gender} />
                  <InfoRow label="Date of Birth" value={request.student.dob} />
                  <InfoRow label="Blood Group" value={request.student.bloodGroup} />
                  <InfoRow label="Aadhaar" value={request.student.aadhaar} />
                  <InfoRow label="Previous School" value={request.student.previousSchool} />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-slate-800">
                  <MapPin className="h-4 w-4" />
                  <p className="text-sm font-bold">Contact Details</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoRow label="Email" value={request.contact.email} />
                  <InfoRow label="Phone" value={request.contact.phone} />
                  <InfoRow label="Alt. Phone" value={request.contact.alternatePhone} />
                  <InfoRow label="City" value={request.contact.city} />
                  <div className="sm:col-span-2">
                    <InfoRow label="Full Address" value={request.contact.address} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "family" && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-slate-800">
                <BadgeCheck className="h-4 w-4" />
                <p className="text-sm font-bold">Parent / Guardian Details</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoRow label="Full Name" value={request.parent.fullName} />
                <InfoRow label="Relation" value={request.parent.relation} />
                <InfoRow label="Father Name" value={request.parent.fatherName} />
                <InfoRow label="Mother Name" value={request.parent.motherName} />
                <InfoRow label="Primary Phone" value={request.contact.phone} />
                <InfoRow label="Alternate Phone" value={request.parent.guardianPhone} />
                <div className="sm:col-span-2">
                  <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">Notifications</p>
                  <div className="flex gap-2 flex-wrap">
                    {["sms", "email", "push"].map((type) => (
                      <span key={type} className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        request.parent.notifications?.[type]
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-500"
                      }`}>
                        {type.toUpperCase()} {request.parent.notifications?.[type] ? "✓" : "✗"}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "academics" && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-slate-800">
                  <GraduationCap className="h-4 w-4" />
                  <p className="text-sm font-bold">Academic Details</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoRow label="Applied Class" value={`Class ${request.academic.appliedClass}`} />
                  <InfoRow label="Section" value={request.academic.preferredSection} />
                  <InfoRow label="Roll Number" value={request.academic.rollNumber} />
                  <InfoRow label="Academic Year" value={request.academic.academicYear} />
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-slate-800">
                  <Bus className="h-4 w-4" />
                  <p className="text-sm font-bold">Transport & Health</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoRow label="Transport Required" value={request.academic.transportRequired} />
                  <InfoRow label="Bus Route" value={request.academic.busRoute} />
                  <div className="sm:col-span-2">
                    <InfoRow label="Health Notes" value={request.academic.healthNotes} />
                  </div>
                </div>
              </div>
              {request.remarks && (
                <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-amber-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-amber-800">
                    <Calendar className="h-4 w-4" />
                    <p className="text-sm font-bold">Remarks</p>
                  </div>
                  <p className="text-sm text-slate-700">{request.remarks}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "documents" && (
            <div className="space-y-3">
              {request.documents.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  <FileText className="mx-auto mb-3 h-10 w-10 opacity-30" />
                  <p className="text-sm">No documents uploaded.</p>
                </div>
              ) : (
                request.documents.map((doc) => (
                  <div key={doc.fileName} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-slate-200 p-2 text-slate-700">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.fileName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        doc.verified ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {doc.verified ? "Verified" : "Pending"}
                      </span>
                      <a href={doc.url} target="_blank" rel="noreferrer"
                        className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition">
                        View
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
            Close
          </button>
          {request.status === "pending" && (
            <>
              <button
                onClick={() => onApprove(request._id)}
                disabled={actionLoadingId === request._id}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {actionLoadingId === request._id ? "Saving..." : "✓ Approve"}
              </button>
              <button
                onClick={() => onReject(request._id)}
                disabled={actionLoadingId === request._id}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
              >
                ✗ Reject
              </button>
            </>
          )}
          <button
            onClick={() => window.open(`mailto:${request.contact.email}`, "_blank")}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Mail className="h-4 w-4" /> Email Parent
          </button>
          <button
            onClick={() => window.open(`tel:${request.contact.phone}`, "_blank")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Phone className="h-4 w-4" /> Call
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentAdmissionDetailsModal;
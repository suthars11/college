import React, { useState } from "react";
import {
  IdCard,
  User,
  Info,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function ParentIDCard() {
  // TODO: fetch from /api/parent/student/idcard?school_id=&student_id= on page load

  const [cardSide, setCardSide] = useState("front");
  const [showReissueModal, setShowReissueModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [reissueReason, setReissueReason] = useState("Lost Card");
  const [reissueDescription, setReissueDescription] = useState("");

  // Dummy student data
  const studentData = {
    name: "Aditya Kumar Singh",
    class: "Class 6",
    section: "Section A",
    admissionNo: "ADM-2024-001",
    rollNo: "06",
    bloodGroup: "B+",
    dob: "15/08/2013",
    fatherName: "Mr. Ramesh Kumar",
    contact: "+91 98765 43210",
    address: "42, Gandhi Nagar, Delhi",
    cardNumber: "CARD-2024-001",
    issueDate: "April 1, 2024",
    validUntil: "March 31, 2026",
    academicYear: "2025-26",
    schoolName: "Delhi Public School",
    schoolWebsite: "www.dpsschool.edu.in",
    schoolContact: "+91 98765 43210",
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDownload = () => {
    showToast("Download feature coming soon!", "info");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReissueSubmit = () => {
    setShowReissueModal(false);
    showToast(
      "Request submitted successfully. New ID card will be ready in 3-5 days.",
      "success"
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      {/* ========== HEADER ========== */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-2xl">
            <IdCard className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">
              Student ID Card
            </h1>
            <p className="text-slate-400 text-sm">
              View and download your child's school ID card
            </p>
          </div>
        </div>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
          {studentData.academicYear}
        </div>
      </div>

      {/* ========== STUDENT INFO SUMMARY ========== */}
      <div className="bg-white rounded-[2rem] border border-slate-100 p-8 mb-8 shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center gap-8">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-blue-50 rounded-full border-4 border-blue-100 flex items-center justify-center">
              <User className="w-12 h-12 text-blue-600" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-black text-slate-800 mb-2">
              {studentData.name}
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">
                {studentData.class} {studentData.section}
              </span>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                Admission No: {studentData.admissionNo}
              </div>
              <div className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                Roll No: {studentData.rollNo}
              </div>
              <div className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                Blood Group: {studentData.bloodGroup}
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="text-right">
            <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full text-xs font-bold mb-2">
              ID Card Active
            </div>
            <p className="text-xs text-slate-400 font-bold">
              Valid Until: {studentData.validUntil}
            </p>
          </div>
        </div>
      </div>

      {/* ========== ID CARD DISPLAY ========== */}
      <div className="mb-8">
        {/* Toggle Buttons */}
        <div className="flex justify-center gap-2 mb-8">
          <button
            onClick={() => setCardSide("front")}
            className={`px-6 py-2 rounded-xl font-black text-sm transition-all ${
              cardSide === "front"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-400 border border-slate-100 hover:text-slate-600"
            }`}
          >
            Front Side
          </button>
          <button
            onClick={() => setCardSide("back")}
            className={`px-6 py-2 rounded-xl font-black text-sm transition-all ${
              cardSide === "back"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-400 border border-slate-100 hover:text-slate-600"
            }`}
          >
            Back Side
          </button>
        </div>

        {/* Front Side */}
        {cardSide === "front" && (
          <div className="flex justify-center mb-8 print-show" id="front-card">
            <div className="w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              {/* Top Strip */}
              <div className="bg-blue-600 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-black text-[10px]">DPS</span>
                  </div>
                  <h3 className="text-white font-black text-sm text-center flex-1">
                    {studentData.schoolName}
                  </h3>
                  <div className="w-10"></div>
                </div>
                <p className="text-white text-[10px] font-black uppercase tracking-widest text-center">
                  Student Identity Card
                </p>
              </div>

              {/* Body */}
              <div className="p-6 bg-white">
                {/* Photo */}
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-blue-50 rounded-xl border-2 border-blue-100 flex items-center justify-center">
                    <User className="w-10 h-10 text-blue-600" />
                  </div>
                </div>

                {/* Student Name */}
                <h2 className="text-center font-black text-slate-800 text-lg mb-1">
                  {studentData.name}
                </h2>
                <p className="text-center text-sm text-slate-400 font-bold mb-1">
                  {studentData.class} {studentData.section}
                </p>
                <p className="text-center text-xs text-slate-300 font-bold">
                  Academic Year {studentData.academicYear}
                </p>
              </div>

              {/* Bottom Strip */}
              <div className="bg-blue-600 p-3">
                <p className="text-white text-[10px] text-center font-bold">
                  {studentData.schoolWebsite}
                </p>
                <p className="text-white text-[10px] text-center">
                  {studentData.schoolContact}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Back Side */}
        {cardSide === "back" && (
          <div className="flex justify-center mb-8 print-show" id="back-card">
            <div className="w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              {/* Top Strip */}
              <div className="bg-blue-600 p-3">
                <h3 className="text-white font-black text-center text-sm">
                  {studentData.schoolName}
                </h3>
              </div>

              {/* Body */}
              <div className="p-5 bg-white text-xs">
                {/* Info Grid */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Admission No
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.admissionNo}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Roll Number
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.rollNo}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Date of Birth
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.dob}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Blood Group
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.bloodGroup}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Father Name
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.fatherName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Contact
                    </span>
                    <span className="text-slate-700 font-bold">
                      {studentData.contact}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">
                      Address
                    </span>
                    <span className="text-slate-700 font-bold text-right">
                      {studentData.address}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-100 my-3"></div>

                {/* Valid Until */}
                <p className="text-[10px] text-slate-400 font-bold mb-4">
                  Valid Until: {studentData.validUntil}
                </p>

                {/* QR Code */}
                <div className="flex justify-end mb-4">
                  <div className="text-center">
                    <div className="w-14 h-14 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center">
                      <span className="text-slate-300 font-black text-xs">
                        QR
                      </span>
                    </div>
                    <p className="text-slate-300 text-[8px] text-center mt-1">
                      Scan for info
                    </p>
                  </div>
                </div>

                {/* Emergency Strip */}
                <div className="bg-rose-500 rounded p-2 -mx-5 -mb-5">
                  <p className="text-white text-[10px] text-center font-bold">
                    If found, please contact school:
                  </p>
                  <p className="text-white text-[10px] text-center font-black">
                    {studentData.schoolContact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========== ACTION BUTTONS ========== */}
      <div className="flex justify-center gap-4 mb-12 print-hide">
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white font-bold rounded-2xl py-3 px-6 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
        >
          🖨 Print ID Card
        </button>
        <button
          onClick={handleDownload}
          className="border border-blue-600 text-blue-600 font-bold rounded-2xl py-3 px-6 hover:bg-blue-50 transition-all flex items-center gap-2"
        >
          ⬇ Download
        </button>
        <button
          onClick={() => setShowReissueModal(true)}
          className="border border-slate-300 text-slate-600 font-bold rounded-2xl py-3 px-6 hover:bg-slate-50 transition-all flex items-center gap-2"
        >
          🔄 Request New Card
        </button>
      </div>

      {/* ========== CARD DETAILS & INSTRUCTIONS ========== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-hide">
        {/* Card Details */}
        <div className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-3 mb-4">
            <IdCard className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-lg text-slate-800">Card Details</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between pb-2 border-b border-slate-100">
              <span className="text-slate-400 text-sm font-bold">
                Card Number
              </span>
              <span className="text-slate-800 font-bold">
                {studentData.cardNumber}
              </span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100">
              <span className="text-slate-400 text-sm font-bold">
                Issue Date
              </span>
              <span className="text-slate-800 font-bold">
                {studentData.issueDate}
              </span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100">
              <span className="text-slate-400 text-sm font-bold">
                Valid Until
              </span>
              <span className="text-slate-800 font-bold">
                {studentData.validUntil}
              </span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-100">
              <span className="text-slate-400 text-sm font-bold">
                Card Type
              </span>
              <span className="text-slate-800 font-bold">Student</span>
            </div>
            <div className="flex justify-between pt-2">
              <span className="text-slate-400 text-sm font-bold">Status</span>
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-[2rem] border border-blue-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Info className="w-6 h-6 text-blue-600" />
            <h3 className="font-bold text-lg text-slate-800">Instructions</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Carry ID card to school every day</li>
            <li>• Show ID card at school entrance</li>
            <li>• Report lost card immediately</li>
            <li>• ID card is non-transferable</li>
            <li>• For corrections raise a support ticket</li>
          </ul>
        </div>
      </div>

      {/* ========== REISSUE MODAL ========== */}
      {showReissueModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2rem] max-w-md w-full p-8 shadow-2xl">
            <h2 className="text-2xl font-black text-slate-800 mb-6">
              Request ID Card Reissue
            </h2>

            {/* Reason Dropdown */}
            <div className="mb-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                Reason
              </label>
              <select
                value={reissueReason}
                onChange={(e) => setReissueReason(e.target.value)}
                className="w-full border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option>Lost Card</option>
                <option>Damaged Card</option>
                <option>Name Change</option>
                <option>Photo Update</option>
                <option>Other</option>
              </select>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                Additional Details (Optional)
              </label>
              <textarea
                value={reissueDescription}
                onChange={(e) => setReissueDescription(e.target.value)}
                placeholder="Provide any additional information..."
                className="w-full border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                rows="4"
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowReissueModal(false)}
                className="flex-1 border border-slate-300 text-slate-600 font-bold rounded-2xl py-3 hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleReissueSubmit}
                className="flex-1 bg-blue-600 text-white font-bold rounded-2xl py-3 hover:bg-blue-700 transition-all"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========== TOAST NOTIFICATION ========== */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl z-40 flex items-start gap-3 max-w-sm print-hide">
          {toast.type === "success" && (
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          )}
          {toast.type === "info" && (
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          )}
          <p className="text-slate-700 font-bold text-sm">{toast.message}</p>
        </div>
      )}

      {/* Print Styles */}
      <style>{`
        @media print {
          .print-hide {
            display: none !important;
          }
          
          body {
            background: white;
          }
          
          main {
            padding: 0 !important;
            background: white !important;
          }
          
          #front-card, #back-card {
            padding: 0 !important;
          }
          
          .print-show {
            display: flex !important;
          }
          
          @page {
            size: 85mm 54mm;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}

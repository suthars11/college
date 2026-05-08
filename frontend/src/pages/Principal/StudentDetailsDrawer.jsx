import React from 'react';
import { X, Phone, Mail, Calendar, User, BookOpen } from 'lucide-react';

const StudentDetailsDrawer = ({ student, onClose }) => {
  // Format date to readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Calculate age from DOB
  const calculateAge = (dobString) => {
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="fixed right-0 top-0 h-screen w-full md:w-96 bg-white shadow-2xl z-50 overflow-y-auto transition-transform">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Student Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-500 rounded-lg transition-colors text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Photo Section */}
          <div className="flex flex-col items-center">
            <img
              src={student.photo}
              alt={student.name}
              className="w-32 h-32 rounded-full border-4 border-blue-200 object-cover mb-4"
            />
            <h3 className="text-2xl font-bold text-gray-800">{student.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{student.admissionNo}</p>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
              student.status === 'Active'
                ? 'bg-green-100 text-green-800'
                : student.status === 'Inactive'
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              Status: {student.status}
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-200" />

          {/* Personal Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-800">Personal Information</h4>

            <div className="flex items-start gap-3">
              <User size={20} className="text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Gender</p>
                <p className="text-gray-800 font-medium">{student.gender}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar size={20} className="text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Date of Birth</p>
                <p className="text-gray-800 font-medium">{formatDate(student.dob)}</p>
                <p className="text-xs text-gray-500 mt-1">Age: {calculateAge(student.dob)} years</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-200" />

          {/* Academic Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-800">Academic Information</h4>

            <div className="flex items-start gap-3">
              <BookOpen size={20} className="text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Class & Section</p>
                <p className="text-gray-800 font-medium">Class {student.class} - Section {student.section}</p>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500 font-semibold uppercase">Admission Date</p>
              <p className="text-gray-800 font-medium">{formatDate(student.admissionDate)}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-200" />

          {/* Parent Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-gray-800">Parent/Guardian Information</h4>

            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase">Parent Name</p>
                <p className="text-gray-800 font-medium">{student.parentName}</p>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={18} className="text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 font-semibold uppercase">Contact Number</p>
                  <p className="text-gray-800 font-medium">{student.contactNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <button className="w-full px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Edit Student Info
            </button>
            <button className="w-full px-4 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              View Academic Details
            </button>
            <button className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors">
              View Attendance
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDetailsDrawer;

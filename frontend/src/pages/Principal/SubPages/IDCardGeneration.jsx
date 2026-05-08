import React, { useState } from 'react';
import { Eye, Print, RotateCcw, Download, X, CheckSquare, Square } from 'lucide-react';

const IDCardGeneration = () => {
  // Dummy students data - same as previous pages
  const [dummyStudents] = useState([
    { id: 1, name: 'Aarav Sharma', class: 'Class 9', section: 'A', admissionNo: '1001', rollNo: '01', photo: null, idStatus: 'Generated', dob: '2009-05-12', bloodGroup: 'O+', fatherName: 'Rajesh Sharma', contact: '8765432109', address: '45, Teachers Colony, Delhi' },
    { id: 2, name: 'Anaya Patel', class: 'Class 9', section: 'A', admissionNo: '1002', rollNo: '02', photo: null, idStatus: 'Not Generated', dob: '2009-08-23', bloodGroup: 'A+', fatherName: 'Vikram Patel', contact: '9876543210', address: '56, Green Park, Delhi' },
    { id: 3, name: 'Arjun Kumar', class: 'Class 9', section: 'B', admissionNo: '1003', rollNo: '01', photo: null, idStatus: 'Generated', dob: '2009-03-15', bloodGroup: 'B+', fatherName: 'Rajeev Kumar', contact: '9123456789', address: '78, Sector 5, Delhi' },
    { id: 4, name: 'Bhavana Singh', class: 'Class 9', section: 'A', admissionNo: '1004', rollNo: '03', photo: null, idStatus: 'Generated', dob: '2009-11-08', bloodGroup: 'AB+', fatherName: 'Rajesh Singh', contact: '9987654321', address: '34, Connaught Place, Delhi' },
    { id: 5, name: 'Chirag Verma', class: 'Class 9', section: 'B', admissionNo: '1005', rollNo: '02', photo: null, idStatus: 'Not Generated', dob: '2009-02-20', bloodGroup: 'O-', fatherName: 'Suresh Verma', contact: '9654321098', address: '89, South Delhi, Delhi' },
    { id: 6, name: 'Deepika Nair', class: 'Class 10', section: 'A', admissionNo: '2001', rollNo: '01', photo: null, idStatus: 'Generated', dob: '2008-07-14', bloodGroup: 'A-', fatherName: 'Arun Nair', contact: '8765432198', address: '23, East Delhi, Delhi' },
    { id: 7, name: 'Esha Desai', class: 'Class 9', section: 'A', admissionNo: '1006', rollNo: '04', photo: null, idStatus: 'Generated', dob: '2009-09-30', bloodGroup: 'B-', fatherName: 'Mohan Desai', contact: '9234567890', address: '67, West Delhi, Delhi' },
    { id: 8, name: 'Faizan Ahmed', class: 'Class 10', section: 'B', admissionNo: '2002', rollNo: '02', photo: null, idStatus: 'Not Generated', dob: '2008-04-18', bloodGroup: 'AB-', fatherName: 'Khan Ahmed', contact: '9567890123', address: '45, North Delhi, Delhi' },
    { id: 9, name: 'Geeta Kumari', class: 'Class 9', section: 'B', admissionNo: '1007', rollNo: '03', photo: null, idStatus: 'Generated', dob: '2009-06-25', bloodGroup: 'O+', fatherName: 'Rajesh Kumar', contact: '8976543210', address: '78, Central Delhi, Delhi' },
    { id: 10, name: 'Harsh Gupta', class: 'Class 9', section: 'A', admissionNo: '1008', rollNo: '05', photo: null, idStatus: 'Not Generated', dob: '2009-12-03', bloodGroup: 'A+', fatherName: 'Anil Gupta', contact: '9876123450', address: '34, South Extension, Delhi' },
    { id: 11, name: 'Ishita Jain', class: 'Class 10', section: 'A', admissionNo: '2003', rollNo: '03', photo: null, idStatus: 'Generated', dob: '2008-01-22', bloodGroup: 'B+', fatherName: 'Rajendra Jain', contact: '8234567890', address: '56, Civil Lines, Delhi' },
    { id: 12, name: 'Jatin Roy', class: 'Class 9', section: 'B', admissionNo: '1009', rollNo: '04', photo: null, idStatus: 'Not Generated', dob: '2009-10-11', bloodGroup: 'O+', fatherName: 'Sourav Roy', contact: '9345678901', address: '89, East of Kailash, Delhi' },
    { id: 13, name: 'Kavya Singh', class: 'Class 10', section: 'B', admissionNo: '2004', rollNo: '04', photo: null, idStatus: 'Generated', dob: '2008-05-19', bloodGroup: 'A-', fatherName: 'Virender Singh', contact: '8765098123', address: '45, Defence Colony, Delhi' },
    { id: 14, name: 'Lokesh Rao', class: 'Class 9', section: 'A', admissionNo: '1010', rollNo: '06', photo: null, idStatus: 'Not Generated', dob: '2009-08-07', bloodGroup: 'B-', fatherName: 'Venkat Rao', contact: '9567123480', address: '67, Safdarjung, Delhi' },
    { id: 15, name: 'Meera Iyer', class: 'Class 10', section: 'A', admissionNo: '2005', rollNo: '05', photo: null, idStatus: 'Generated', dob: '2008-03-28', bloodGroup: 'AB+', fatherName: 'Krishnan Iyer', contact: '8901234567', address: '78, Greater Kailash, Delhi' }
  ]);

  // State management
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [searchName, setSearchName] = useState('');
  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [selectedStudentIds, setSelectedStudentIds] = useState(new Set());
  const [showIDCardModal, setShowIDCardModal] = useState(false);
  const [showBulkPreview, setShowBulkPreview] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [cardSide, setCardSide] = useState('front');

  const handleLoadStudents = () => {
    // TODO: fetch from /api/principal/students/idcards?school_id=&class=&section=
    let filtered = dummyStudents;

    if (selectedClass) {
      filtered = filtered.filter(s => s.class === selectedClass);
    }
    if (selectedSection) {
      filtered = filtered.filter(s => s.section === selectedSection);
    }
    if (searchName) {
      filtered = filtered.filter(s => s.name.toLowerCase().includes(searchName.toLowerCase()));
    }

    setFilteredStudents(filtered);
    setStudentsLoaded(true);
    setSelectedStudentIds(new Set());
  };

  const handleSelectAll = () => {
    if (selectedStudentIds.size === filteredStudents.length) {
      setSelectedStudentIds(new Set());
    } else {
      setSelectedStudentIds(new Set(filteredStudents.map(s => s.id)));
    }
  };

  const handleSelectStudent = (studentId) => {
    const newSelected = new Set(selectedStudentIds);
    if (newSelected.has(studentId)) {
      newSelected.delete(studentId);
    } else {
      newSelected.add(studentId);
    }
    setSelectedStudentIds(newSelected);
  };

  const handlePreviewIDCard = (student) => {
    setSelectedStudent(student);
    setCardSide('front');
    setShowIDCardModal(true);
  };

  const handleGenerateSelected = () => {
    if (selectedStudentIds.size === 0) {
      alert('Please select students to generate ID cards');
      return;
    }
    if (selectedStudentIds.size > 1) {
      setShowBulkPreview(true);
    } else {
      const student = filteredStudents.find(s => s.id === Array.from(selectedStudentIds)[0]);
      setSelectedStudent(student);
      setCardSide('front');
      setShowIDCardModal(true);
    }
    // TODO: POST /api/principal/students/idcards/generate?school_id=
  };

  const getStatusBadgeColor = (status) => {
    return status === 'Generated'
      ? 'bg-green-100 text-green-700'
      : 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">ID Card Generation</h1>
          <p className="text-gray-600 mt-1">Generate and print student ID cards</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Classes</option>
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Section</label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Sections</option>
                <option value="A">A</option>
                <option value="B">B</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search by Name</label>
              <input
                type="text"
                placeholder="Student name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleLoadStudents}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
              >
                Load Students
              </button>
            </div>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {studentsLoaded && (
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  {selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0 ? (
                    <CheckSquare size={24} className="text-blue-600" />
                  ) : (
                    <Square size={24} className="text-gray-400" />
                  )}
                  <input
                    type="checkbox"
                    checked={selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0}
                    onChange={handleSelectAll}
                    className="hidden"
                  />
                  <span className="text-sm font-medium text-gray-700">Select All</span>
                </label>
                <span className="text-sm text-gray-600">
                  {selectedStudentIds.size} selected
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleGenerateSelected}
                  disabled={selectedStudentIds.size === 0}
                  className={`px-6 py-2 font-medium rounded-lg transition text-sm ${selectedStudentIds.size > 0
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  Generate Selected
                </button>
                <button
                  disabled={selectedStudentIds.size === 0}
                  className={`flex items-center gap-2 px-6 py-2 font-medium rounded-lg transition text-sm ${selectedStudentIds.size > 0
                      ? 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  <Print size={18} />
                  Print Selected
                </button>
                <button
                  disabled={selectedStudentIds.size === 0}
                  className={`flex items-center gap-2 px-6 py-2 font-medium rounded-lg transition text-sm ${selectedStudentIds.size > 0
                      ? 'bg-purple-100 hover:bg-purple-200 text-purple-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  <Download size={18} />
                  Download as ZIP
                </button>
              </div>

              <span className="text-sm font-medium text-gray-700 md:text-right">
                Showing {filteredStudents.length} students
              </span>
            </div>
          </div>
        )}

        {/* Students Table */}
        {studentsLoaded && filteredStudents.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0}
                        onChange={handleSelectAll}
                        className="w-5 h-5 rounded"
                      />
                    </th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Photo</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Student Name</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Class & Section</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Admission No</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Roll No</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">ID Status</th>
                    <th className="px-4 py-4 text-left font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedStudentIds.has(student.id)}
                          onChange={() => handleSelectStudent(student.id)}
                          className="w-5 h-5 rounded"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                          {student.name.substring(0, 2)}
                        </div>
                      </td>
                      <td className="px-4 py-4 font-medium text-gray-900">{student.name}</td>
                      <td className="px-4 py-4 text-gray-700">{student.class} - {student.section}</td>
                      <td className="px-4 py-4 text-gray-700">{student.admissionNo}</td>
                      <td className="px-4 py-4 text-gray-700">{student.rollNo}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full font-medium text-xs ${getStatusBadgeColor(student.idStatus)}`}>
                          {student.idStatus}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handlePreviewIDCard(student)}
                            className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                          >
                            <Eye size={16} />
                            Preview
                          </button>
                          <button className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center gap-1">
                            <Print size={16} />
                            Print
                          </button>
                          <button className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1">
                            <RotateCcw size={16} />
                            Regenerate
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {studentsLoaded && filteredStudents.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-600 text-lg">No students found. Try adjusting your filters.</p>
          </div>
        )}

        {/* ID Card Preview Modal */}
        {showIDCardModal && selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">ID Card - {selectedStudent.name}</h2>
                <button
                  onClick={() => setShowIDCardModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8">
                {/* Card Side Toggle */}
                <div className="flex gap-4 mb-6 border-b border-gray-200 pb-6">
                  <button
                    onClick={() => setCardSide('front')}
                    className={`px-6 py-3 font-medium rounded-lg transition ${cardSide === 'front'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    Front
                  </button>
                  <button
                    onClick={() => setCardSide('back')}
                    className={`px-6 py-3 font-medium rounded-lg transition ${cardSide === 'back'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    Back
                  </button>
                </div>

                {/* ID Card Preview */}
                <div className="flex justify-center mb-8">
                  {cardSide === 'front' ? (
                    // Front Side
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm text-white overflow-hidden" style={{ aspectRatio: '85/54' }}>
                      {/* Header */}
                      <div className="text-center border-b border-blue-400 pb-3 mb-3">
                        <div className="text-2xl font-bold">School Logo</div>
                        <p className="text-sm mt-1">DELHI PUBLIC SCHOOL</p>
                        <p className="text-xs mt-1">STUDENT ID CARD</p>
                      </div>

                      {/* Student Photo and Name */}
                      <div className="text-center mb-3">
                        <div className="w-20 h-20 rounded-lg bg-gray-200 border-2 border-white mx-auto mb-2 flex items-center justify-center text-gray-800 font-bold text-2xl">
                          {selectedStudent.name.substring(0, 2)}
                        </div>
                        <h3 className="font-bold text-sm">{selectedStudent.name}</h3>
                        <p className="text-xs mt-1">{selectedStudent.class} - {selectedStudent.section}</p>
                        <p className="text-xs">Academic Year: 2024-25</p>
                      </div>

                      {/* Footer */}
                      <div className="text-center border-t border-blue-400 pt-2 mt-3">
                        <p className="text-xs">www.dpsschool.edu.in | +91-11-2345-6789</p>
                      </div>
                    </div>
                  ) : (
                    // Back Side
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm text-white overflow-hidden" style={{ aspectRatio: '85/54' }}>
                      {/* Header */}
                      <div className="text-center border-b border-blue-400 pb-2 mb-2">
                        <p className="text-sm font-bold">DELHI PUBLIC SCHOOL</p>
                      </div>

                      {/* Student Information */}
                      <div className="text-xs space-y-1 mb-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div><span className="font-bold">Admission No:</span></div>
                          <div>{selectedStudent.admissionNo}</div>
                          <div><span className="font-bold">Roll No:</span></div>
                          <div>{selectedStudent.rollNo}</div>
                          <div><span className="font-bold">DOB:</span></div>
                          <div>{new Date(selectedStudent.dob).toLocaleDateString()}</div>
                          <div><span className="font-bold">Blood Group:</span></div>
                          <div>{selectedStudent.bloodGroup}</div>
                          <div><span className="font-bold">Father Name:</span></div>
                          <div className="col-span-1">{selectedStudent.fatherName}</div>
                          <div><span className="font-bold">Contact:</span></div>
                          <div className="col-span-1">{selectedStudent.contact}</div>
                          <div><span className="font-bold">Address:</span></div>
                          <div className="col-span-1">{selectedStudent.address.substring(0, 20)}...</div>
                        </div>
                      </div>

                      {/* QR Code */}
                      <div className="flex items-end justify-between">
                        <div className="text-xs">
                          <p className="font-bold">Valid Until: March 2025</p>
                        </div>
                        <div className="bg-white p-1 rounded">
                          <div className="w-8 h-8 bg-gray-300 flex items-center justify-center text-gray-700 text-xs font-bold">
                            QR
                          </div>
                        </div>
                      </div>

                      {/* Emergency Contact */}
                      <div className="bg-red-600 text-center py-1 mt-2 rounded text-xs font-bold">
                        If found, contact: +91-11-2345-6789
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center text-sm text-gray-600 mb-6">
                  Card Size: 85mm × 54mm
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 flex-col md:flex-row justify-center">
                  <button className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
                    <Download size={20} />
                    Download Card
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
                  >
                    <Print size={20} />
                    Print Card
                  </button>
                  <button
                    onClick={() => setShowIDCardModal(false)}
                    className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bulk Preview Modal */}
        {showBulkPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Bulk ID Cards Preview</h2>
                <button
                  onClick={() => setShowBulkPreview(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8">
                {/* Print Action Bar */}
                <div className="flex gap-4 mb-8 pb-6 border-b border-gray-200">
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
                  >
                    <Print size={20} />
                    Print All
                  </button>
                  <button
                    onClick={() => setShowBulkPreview(false)}
                    className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>

                {/* ID Cards Grid - Print Layout */}
                <div className="grid grid-cols-3 gap-4">
                  {Array.from(selectedStudentIds).map((studentId) => {
                    const student = filteredStudents.find(s => s.id === studentId);
                    return (
                      <div key={student.id} className="flex justify-center">
                        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-4 text-white overflow-hidden" style={{ aspectRatio: '85/54', width: '100%', maxWidth: '200px' }}>
                          {/* Header */}
                          <div className="text-center border-b border-blue-400 pb-1.5 mb-1.5">
                            <div className="text-xs font-bold">School</div>
                            <p className="text-[10px] mt-0.5">DPS Delhi</p>
                            <p className="text-[8px] mt-0.5">ID CARD</p>
                          </div>

                          {/* Student Info */}
                          <div className="text-center mb-1.5">
                            <div className="w-12 h-12 rounded-lg bg-gray-200 border border-white mx-auto mb-1 flex items-center justify-center text-gray-800 font-bold text-lg">
                              {student.name.substring(0, 2)}
                            </div>
                            <h3 className="font-bold text-[9px]">{student.name}</h3>
                            <p className="text-[8px] mt-0.5">{student.class} - {student.section}</p>
                            <p className="text-[7px]">2024-25</p>
                          </div>

                          {/* Footer */}
                          <div className="text-center border-t border-blue-400 pt-1 mt-1">
                            <p className="text-[7px]">www.dpsschool.edu.in</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          main * {
            visibility: hidden;
          }
          .print-content,
          .print-content * {
            visibility: visible;
          }
        }
      `}</style>
    </div>
  );
};

export default IDCardGeneration;

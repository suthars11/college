import React, { useState, useMemo } from 'react';
import { Eye, Printer, X, Check } from 'lucide-react';

const DUMMY_EXAMS = [
  { id: 1, name: 'Unit Test 1' },
  { id: 2, name: 'Unit Test 2' },
  { id: 3, name: 'Half Yearly' },
  { id: 4, name: 'Unit Test 3' },
  { id: 5, name: 'Annual Exam' },
];

const DUMMY_CLASSES = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
const DUMMY_SECTIONS = ['A', 'B', 'C'];

const EXAM_SUBJECTS = {
  'Half Yearly': ['Mathematics', 'English', 'Science', 'Social Studies', 'Hindi', 'Computer Science']
};

const EXAM_SCHEDULE = [
  { srNo: 1, subject: 'Mathematics', date: '16-03-2026', day: 'Saturday', timing: '8:00 AM - 11:00 AM', room: 'A-101' },
  { srNo: 2, subject: 'English', date: '18-03-2026', day: 'Monday', timing: '8:00 AM - 11:00 AM', room: 'A-102' },
  { srNo: 3, subject: 'Science', date: '20-03-2026', day: 'Wednesday', timing: '8:00 AM - 11:00 AM', room: 'A-103' },
  { srNo: 4, subject: 'Social Studies', date: '22-03-2026', day: 'Friday', timing: '8:00 AM - 11:00 AM', room: 'A-104' },
  { srNo: 5, subject: 'Hindi', date: '25-03-2026', day: 'Monday', timing: '8:00 AM - 11:00 AM', room: 'A-105' },
  { srNo: 6, subject: 'Computer Science', date: '27-03-2026', day: 'Wednesday', timing: '8:00 AM - 11:00 AM', room: 'A-106' },
];

const DUMMY_STUDENTS_FULL = [
  { rollNo: 1, name: 'Arjun Sharma', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', dob: '2013-05-15', admissionNo: 'ADM001' },
  { rollNo: 2, name: 'Bhavna Kumari', fatherName: 'Amit Kumar', motherName: 'Neha Kumar', dob: '2013-03-22', admissionNo: 'ADM002' },
  { rollNo: 3, name: 'Chirag Patel', fatherName: 'Vikram Patel', motherName: 'Anjali Patel', dob: '2013-07-10', admissionNo: 'ADM003' },
  { rollNo: 4, name: 'Deepak Singh', fatherName: 'Rajendra Singh', motherName: 'Sunita Singh', dob: '2013-02-14', admissionNo: 'ADM004' },
  { rollNo: 5, name: 'Esha Verma', fatherName: 'Arun Verma', motherName: 'Geeta Verma', dob: '2013-08-28', admissionNo: 'ADM005' },
  { rollNo: 6, name: 'Farhan Khan', fatherName: 'Mohammad Khan', motherName: 'Fatima Khan', dob: '2013-06-03', admissionNo: 'ADM006' },
  { rollNo: 7, name: 'Geeta Devi', fatherName: 'Suresh Devi', motherName: 'Savitri Devi', dob: '2013-04-11', admissionNo: 'ADM007' },
  { rollNo: 8, name: 'Himal Joshi', fatherName: 'Prakash Joshi', motherName: 'Meera Joshi', dob: '2013-09-19', admissionNo: 'ADM008' },
  { rollNo: 9, name: 'Ishita Roy', fatherName: 'Debjit Roy', motherName: 'Rani Roy', dob: '2013-01-30', admissionNo: 'ADM009' },
  { rollNo: 10, name: 'Jatin Singh', fatherName: 'Harjeet Singh', motherName: 'Parminder Singh', dob: '2013-11-07', admissionNo: 'ADM010' },
  { rollNo: 11, name: 'Kavya Menon', fatherName: 'Ravi Menon', motherName: 'Lakshmi Menon', dob: '2013-05-25', admissionNo: 'ADM011' },
  { rollNo: 12, name: 'Lokesh Rao', fatherName: 'Hari Rao', motherName: 'Mala Rao', dob: '2013-12-12', admissionNo: 'ADM012' },
  { rollNo: 13, name: 'Megha Tripathi', fatherName: 'Ashok Tripathi', motherName: 'Vandana Tripathi', dob: '2013-03-08', admissionNo: 'ADM013' },
  { rollNo: 14, name: 'Nikhil Gupta', fatherName: 'Ankit Gupta', motherName: 'Pooja Gupta', dob: '2013-10-05', admissionNo: 'ADM014' },
  { rollNo: 15, name: 'Olivia Martin', fatherName: 'James Martin', motherName: 'Sarah Martin', dob: '2013-07-14', admissionNo: 'ADM015' },
];

// Initial admit card generation state: 5 generated, 10 not generated
const INITIAL_ADMITCARD_STATUS = {
  1: true, 2: true, 3: false, 4: false, 5: true,
  6: false, 7: true, 8: false, 9: false, 10: false,
  11: true, 12: false, 13: false, 14: false, 15: false
};

const AdmitCard = () => {
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [admitCardStatus, setAdmitCardStatus] = useState(INITIAL_ADMITCARD_STATUS);
  const [selectedAdmitCards, setSelectedAdmitCards] = useState(new Set());
  const [showAdmitCard, setShowAdmitCard] = useState(false);
  const [previewStudent, setPreviewStudent] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleLoadStudents = () => {
    setIsLoaded(true);
  };

  const studentsWithData = useMemo(() => {
    return DUMMY_STUDENTS_FULL;
  }, [isLoaded]);

  const handleToggleSelect = (rollNo) => {
    const newSet = new Set(selectedAdmitCards);
    if (newSet.has(rollNo)) {
      newSet.delete(rollNo);
    } else {
      newSet.add(rollNo);
    }
    setSelectedAdmitCards(newSet);
  };

  const handleGenerateAll = () => {
    // TODO: POST /api/principal/admitcard/generate?school_id=
    setTimeout(() => {
      const newStatus = {...admitCardStatus};
      studentsWithData.forEach(student => {
        newStatus[student.rollNo] = true;
      });
      setAdmitCardStatus(newStatus);
      setToastMessage('All admit cards generated successfully');
      setTimeout(() => setToastMessage(''), 4000);
    }, 800);
  };

  const handlePreviewAdmitCard = (student) => {
    setPreviewStudent(student);
    setShowAdmitCard(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admit Card Generation</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Generate exam admit cards for students</p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Exam</label>
            <select
              value={selectedExam}
              onChange={(e) => {
                setSelectedExam(e.target.value);
                setIsLoaded(false);
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose Exam</option>
              {DUMMY_EXAMS.map(exam => (
                <option key={exam.id} value={exam.id}>{exam.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setIsLoaded(false);
              }}
              disabled={!selectedExam}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="">Choose Class</option>
              {DUMMY_CLASSES.map(cls => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Select Section</label>
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setIsLoaded(false);
              }}
              disabled={!selectedClass}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="">Choose Section</option>
              {DUMMY_SECTIONS.map(sec => (
                <option key={sec} value={sec}>Section {sec}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleLoadStudents}
              disabled={!selectedSection || isLoaded}
              className={`w-full px-6 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${
                selectedSection && !isLoaded
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-600 cursor-not-allowed'
              }`}
            >
              Load Students
            </button>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {isLoaded && (
          <div className="mt-6 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={handleGenerateAll}
                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                Generate All Admit Cards
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base flex items-center justify-center gap-2">
                <Printer className="w-4 h-4" />
                Print All
              </button>
            </div>
            <p className="text-sm font-medium text-gray-600">Showing {studentsWithData.length} students</p>
          </div>
        )}

        {/* Students List Table */}
        {isLoaded && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">
                      <input type="checkbox" className="w-4 h-4" />
                    </th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Photo</th>
                    <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Student Name</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Roll No</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Class & Section</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Status</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {studentsWithData.map(student => (
                    <tr key={student.rollNo} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <input
                          type="checkbox"
                          checked={selectedAdmitCards.has(student.rollNo)}
                          onChange={() => handleToggleSelect(student.rollNo)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <div className="w-8 h-8 bg-gray-300 rounded mx-auto"></div>
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-gray-900 font-medium">{student.name}</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-900">{student.rollNo}</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-900">Class 6 - A</td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        {admitCardStatus[student.rollNo] ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-700">
                            <Check className="w-3 h-3" />
                            Generated
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-semibold rounded bg-gray-100 text-gray-700">Not Generated</span>
                        )}
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handlePreviewAdmitCard(student)}
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            title="Preview Admit Card"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-purple-100 rounded transition-colors"
                            title="Print"
                          >
                            <Printer className="w-4 h-4 text-purple-600" />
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

        {/* Admit Card Preview Modal */}
        {showAdmitCard && previewStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl my-8">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-gray-900">Admit Card Preview</h3>
                <button
                  onClick={() => setShowAdmitCard(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Admit Card Content */}
              <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(100vh-200px)]">
                {/* Header */}
                <div className="text-center mb-6 pb-6 border-b-2 border-gray-300">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center">
                      <span className="text-gray-600 text-xs font-medium">Logo</span>
                    </div>
                    <div className="text-center flex-1">
                      <h1 className="text-2xl font-bold text-gray-900">Delhi Public School</h1>
                      <p className="text-xs text-gray-700">New Delhi | Ph: +91-1234567890</p>
                    </div>
                    <div className="w-12 h-12 bg-gray-300 rounded flex items-center justify-center">
                      <span className="text-gray-600 text-xs font-medium">ID</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mt-3">ADMIT CARD</h2>
                  <p className="text-sm text-gray-700 mt-2">Half Yearly Examination - 2024-25</p>
                </div>

                {/* Student Details */}
                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-300">
                  <div className="col-span-2">
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-600">Student Name</p>
                      <p className="text-sm font-bold text-gray-900">{previewStudent.name}</p>
                    </div>
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-600">Father Name</p>
                      <p className="text-sm font-bold text-gray-900">{previewStudent.fatherName}</p>
                    </div>
                    <div className="mb-3">
                      <p className="text-xs font-medium text-gray-600">Class & Section</p>
                      <p className="text-sm font-bold text-gray-900">Class 6 - Section A</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Roll No</p>
                        <p className="text-sm font-bold text-gray-900">{previewStudent.rollNo}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-600">Admission No</p>
                        <p className="text-sm font-bold text-gray-900">{previewStudent.admissionNo}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <p className="text-xs font-medium text-gray-600">Date of Birth</p>
                        <p className="text-sm font-bold text-gray-900">{previewStudent.dob}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-l border-gray-300 pl-4">
                    <p className="text-xs font-medium text-gray-600 mb-2">Student Photo</p>
                    <div className="w-full aspect-square bg-gray-300 rounded flex items-center justify-center">
                      <span className="text-gray-600 text-xs font-medium">4x6 Photo</span>
                    </div>
                  </div>
                </div>

                {/* Exam Schedule */}
                <div className="mb-6">
                  <p className="text-sm font-bold text-gray-900 mb-3">Examination Schedule</p>
                  <table className="w-full text-xs border-collapse border border-gray-400">
                    <thead>
                      <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-2 py-2 text-left">Sr</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Subject</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Date</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Day</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Timing</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Room</th>
                        <th className="border border-gray-400 px-2 py-2 text-center">Max</th>
                      </tr>
                    </thead>
                    <tbody>
                      {EXAM_SCHEDULE.map(schedule => (
                        <tr key={schedule.srNo}>
                          <td className="border border-gray-400 px-2 py-2">{schedule.srNo}</td>
                          <td className="border border-gray-400 px-2 py-2">{schedule.subject}</td>
                          <td className="border border-gray-400 px-2 py-2">{schedule.date}</td>
                          <td className="border border-gray-400 px-2 py-2">{schedule.day}</td>
                          <td className="border border-gray-400 px-2 py-2">{schedule.timing}</td>
                          <td className="border border-gray-400 px-2 py-2">{schedule.room}</td>
                          <td className="border border-gray-400 px-2 py-2 text-center">100</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Instructions */}
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="text-sm font-bold text-gray-900 mb-3">Important Instructions</p>
                  <ol className="text-xs text-gray-700 space-y-2 list-decimal list-inside">
                    <li>Carry this admit card to examination hall</li>
                    <li>No electronic devices allowed during examination</li>
                    <li>Report 30 minutes before exam time</li>
                    <li>Write roll number on all answer sheets</li>
                    <li>Admit card must be shown to the invigilator</li>
                  </ol>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-300">
                  <div className="text-center">
                    <div className="h-12 mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">Student Signature</p>
                  </div>
                  <div className="text-center">
                    <div className="h-12 mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">Principal Signature</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gray-300 rounded-full mx-auto mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">School Stamp</p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 p-4 border-t border-gray-200 sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowAdmitCard(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Print Card
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        {toastMessage && (
          <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium z-50">
            {toastMessage}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdmitCard;

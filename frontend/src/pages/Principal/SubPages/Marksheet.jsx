import React, { useState, useMemo } from 'react';
import { Eye, Download, Printer, X, Check } from 'lucide-react';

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

const DUMMY_STUDENTS_FULL = [
  { rollNo: 1, name: 'Arjun Sharma', fatherName: 'Rajesh Sharma', motherName: 'Priya Sharma', dob: '2013-05-15', admissionNo: 'ADM001', marks: { Mathematics: 78, English: 82, Science: 85, 'Social Studies': 80, Hindi: 88, 'Computer Science': 90 } },
  { rollNo: 2, name: 'Bhavna Kumari', fatherName: 'Amit Kumar', motherName: 'Neha Kumar', dob: '2013-03-22', admissionNo: 'ADM002', marks: { Mathematics: 92, English: 88, Science: 90, 'Social Studies': 85, Hindi: 92, 'Computer Science': 95 } },
  { rollNo: 3, name: 'Chirag Patel', fatherName: 'Vikram Patel', motherName: 'Anjali Patel', dob: '2013-07-10', admissionNo: 'ADM003', marks: { Mathematics: 45, English: 48, Science: 42, 'Social Studies': 50, Hindi: 46, 'Computer Science': 44 } },
  { rollNo: 4, name: 'Deepak Singh', fatherName: 'Rajendra Singh', motherName: 'Sunita Singh', dob: '2013-02-14', admissionNo: 'ADM004', marks: { Mathematics: 55, English: 60, Science: 58, 'Social Studies': 62, Hindi: 59, 'Computer Science': 61 } },
  { rollNo: 5, name: 'Esha Verma', fatherName: 'Arun Verma', motherName: 'Geeta Verma', dob: '2013-08-28', admissionNo: 'ADM005', marks: { Mathematics: 88, English: 90, Science: 92, 'Social Studies': 88, Hindi: 85, 'Computer Science': 89 } },
  { rollNo: 6, name: 'Farhan Khan', fatherName: 'Mohammad Khan', motherName: 'Fatima Khan', dob: '2013-06-03', admissionNo: 'ADM006', marks: { Mathematics: 72, English: 76, Science: 74, 'Social Studies': 78, Hindi: 70, 'Computer Science': 77 } },
  { rollNo: 7, name: 'Geeta Devi', fatherName: 'Suresh Devi', motherName: 'Savitri Devi', dob: '2013-04-11', admissionNo: 'ADM007', marks: { Mathematics: 95, English: 93, Science: 96, 'Social Studies': 92, Hindi: 94, 'Computer Science': 97 } },
  { rollNo: 8, name: 'Himal Joshi', fatherName: 'Prakash Joshi', motherName: 'Meera Joshi', dob: '2013-09-19', admissionNo: 'ADM008', marks: { Mathematics: 38, English: 42, Science: 40, 'Social Studies': 45, Hindi: 41, 'Computer Science': 39 } },
  { rollNo: 9, name: 'Ishita Roy', fatherName: 'Debjit Roy', motherName: 'Rani Roy', dob: '2013-01-30', admissionNo: 'ADM009', marks: { Mathematics: 68, English: 72, Science: 70, 'Social Studies': 75, Hindi: 69, 'Computer Science': 71 } },
  { rollNo: 10, name: 'Jatin Singh', fatherName: 'Harjeet Singh', motherName: 'Parminder Singh', dob: '2013-11-07', admissionNo: 'ADM010', marks: { Mathematics: 82, English: 85, Science: 88, 'Social Studies': 84, Hindi: 81, 'Computer Science': 86 } },
  { rollNo: 11, name: 'Kavya Menon', fatherName: 'Ravi Menon', motherName: 'Lakshmi Menon', dob: '2013-05-25', admissionNo: 'ADM011', marks: { Mathematics: 90, English: 92, Science: 91, 'Social Studies': 89, Hindi: 91, 'Computer Science': 93 } },
  { rollNo: 12, name: 'Lokesh Rao', fatherName: 'Hari Rao', motherName: 'Mala Rao', dob: '2013-12-12', admissionNo: 'ADM012', marks: { Mathematics: 55, English: 58, Science: 56, 'Social Studies': 60, Hindi: 54, 'Computer Science': 57 } },
  { rollNo: 13, name: 'Megha Tripathi', fatherName: 'Ashok Tripathi', motherName: 'Vandana Tripathi', dob: '2013-03-08', admissionNo: 'ADM013', marks: { Mathematics: 87, English: 89, Science: 91, 'Social Studies': 86, Hindi: 88, 'Computer Science': 90 } },
  { rollNo: 14, name: 'Nikhil Gupta', fatherName: 'Ankit Gupta', motherName: 'Pooja Gupta', dob: '2013-10-05', admissionNo: 'ADM014', marks: { Mathematics: 38, English: 35, Science: 36, 'Social Studies': 40, Hindi: 33, 'Computer Science': 37 } },
  { rollNo: 15, name: 'Olivia Martin', fatherName: 'James Martin', motherName: 'Sarah Martin', dob: '2013-07-14', admissionNo: 'ADM015', marks: { Mathematics: 91, English: 94, Science: 93, 'Social Studies': 91, Hindi: 90, 'Computer Science': 95 } },
];

const GRADE_SCALE = [
  { range: [90, 100], grade: 'A+' },
  { range: [80, 89], grade: 'A' },
  { range: [70, 79], grade: 'B+' },
  { range: [60, 69], grade: 'B' },
  { range: [50, 59], grade: 'C' },
  { range: [40, 49], grade: 'D' },
  { range: [0, 39], grade: 'F' },
];

// Initial marksheet generation state: 5 students generated, 10 not generated
const INITIAL_MARKSHEET_STATUS = {
  1: true, 2: true, 3: false, 4: false, 5: true,
  6: false, 7: true, 8: false, 9: false, 10: false,
  11: true, 12: false, 13: false, 14: false, 15: false
};

const Marksheet = () => {
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [marksheetStatus, setMarksheetStatus] = useState(INITIAL_MARKSHEET_STATUS);
  const [selectedMarksheets, setSelectedMarksheets] = useState(new Set());
  const [showMarksheet, setShowMarksheet] = useState(false);
  const [previewStudent, setPreviewStudent] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleLoadStudents = () => {
    setIsLoaded(true);
  };

  const getGrade = (percentage) => {
    const grade = GRADE_SCALE.find(g => percentage >= g.range[0] && percentage <= g.range[1]);
    return grade ? grade.grade : 'F';
  };

  const calculateStudentStats = () => {
    const subjects = EXAM_SUBJECTS['Half Yearly'] || [];
    const maxMarksPerSubject = 100;
    
    return DUMMY_STUDENTS_FULL.map((student) => {
      let totalMarks = 0;
      let totalMaxMarks = 0;

      subjects.forEach(subject => {
        totalMarks += student.marks[subject] || 0;
        totalMaxMarks += maxMarksPerSubject;
      });

      const percentage = (totalMarks / totalMaxMarks) * 100;
      const grade = getGrade(percentage);
      const result = percentage >= 40 ? 'PASS' : 'FAIL';

      return {
        ...student,
        totalMarks,
        percentage,
        grade,
        result,
      };
    });
  };

  const studentsWithStats = useMemo(() => {
    return calculateStudentStats();
  }, [isLoaded]);

  const handleToggleSelect = (rollNo) => {
    const newSet = new Set(selectedMarksheets);
    if (newSet.has(rollNo)) {
      newSet.delete(rollNo);
    } else {
      newSet.add(rollNo);
    }
    setSelectedMarksheets(newSet);
  };

  const handleGenerateAll = () => {
    // TODO: POST /api/principal/marksheet/generate?school_id=
    setTimeout(() => {
      const newStatus = {...marksheetStatus};
      studentsWithStats.forEach(student => {
        newStatus[student.rollNo] = true;
      });
      setMarksheetStatus(newStatus);
      setToastMessage('All marksheets generated successfully');
      setTimeout(() => setToastMessage(''), 4000);
    }, 800);
  };

  const handlePreviewMarksheet = (student) => {
    setPreviewStudent(student);
    setShowMarksheet(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Marksheet Generation</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Generate and download student marksheets</p>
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
                Generate All Marksheets
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base">
                Download All as ZIP
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base flex items-center justify-center gap-2">
                <Printer className="w-4 h-4" />
                Print All
              </button>
            </div>
            <p className="text-sm font-medium text-gray-600">Showing {studentsWithStats.length} students</p>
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
                    <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Student Name</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Roll No</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Total Marks</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Percentage</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Grade</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Result</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Status</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {studentsWithStats.map(student => (
                    <tr key={student.rollNo} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <input
                          type="checkbox"
                          checked={selectedMarksheets.has(student.rollNo)}
                          onChange={() => handleToggleSelect(student.rollNo)}
                          className="w-4 h-4"
                        />
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-gray-900 font-medium">{student.name}</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-900">{student.rollNo}</td>
                      <td className="px-3 py-3 sm:px-4 text-center font-semibold text-gray-900">{student.totalMarks}</td>
                      <td className="px-3 py-3 sm:px-4 text-center font-semibold text-gray-900">{student.percentage.toFixed(2)}%</td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <span className="px-2 py-1 text-xs font-bold rounded bg-gray-200 text-gray-900">{student.grade}</span>
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <span className={`px-2 py-1 text-xs font-semibold rounded ${student.result === 'PASS' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {student.result}
                        </span>
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        {marksheetStatus[student.rollNo] ? (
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
                            onClick={() => handlePreviewMarksheet(student)}
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            title="Preview Marksheet"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-green-100 rounded transition-colors"
                            title="Download PDF"
                          >
                            <Download className="w-4 h-4 text-green-600" />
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

        {/* Marksheet Preview Modal */}
        {showMarksheet && previewStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl my-8">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-gray-900">Marksheet Preview</h3>
                <button
                  onClick={() => setShowMarksheet(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Marksheet Content */}
              <div className="p-6 sm:p-8 overflow-y-auto max-h-[calc(100vh-200px)]">
                {/* Header */}
                <div className="text-center mb-6 pb-6 border-b-2 border-gray-300">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-medium">Logo</span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">Delhi Public School</h1>
                  <p className="text-sm text-gray-700 mt-1">New Delhi, India | Ph: +91-1234567890</p>
                  <h2 className="text-xl font-bold text-gray-900 mt-3">REPORT CARD / MARKSHEET</h2>
                  <p className="text-sm text-gray-600 mt-1">Academic Year: 2024-25</p>
                </div>

                {/* Student Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Student Name</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.name}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Father Name</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.fatherName}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Mother Name</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.motherName}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Date of Birth</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.dob}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Class & Section</p>
                    <p className="text-sm font-bold text-gray-900">Class 6 - Section A</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Admission No</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.admissionNo}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Roll No</p>
                    <p className="text-sm font-bold text-gray-900">{previewStudent.rollNo}</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Exam Name</p>
                    <p className="text-sm font-bold text-gray-900">Half Yearly Examination</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">Result Declaration Date</p>
                    <p className="text-sm font-bold text-gray-900">15-03-2026</p>
                    <p className="text-sm font-medium text-gray-700 mb-2 mt-3">School Code</p>
                    <p className="text-sm font-bold text-gray-900">DPS-001</p>
                  </div>
                </div>

                {/* Marks Table */}
                <div className="mb-6">
                  <table className="w-full text-xs border-collapse border border-gray-400">
                    <thead>
                      <tr className="bg-gray-200">
                        <th className="border border-gray-400 px-2 py-2 text-left">Sr No</th>
                        <th className="border border-gray-400 px-2 py-2 text-left">Subject Name</th>
                        <th className="border border-gray-400 px-2 py-2 text-center">Max Marks</th>
                        <th className="border border-gray-400 px-2 py-2 text-center">Marks Obtained</th>
                        <th className="border border-gray-400 px-2 py-2 text-center">Grade</th>
                        <th className="border border-gray-400 px-2 py-2 text-center">Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(EXAM_SUBJECTS['Half Yearly'] || []).map((subject, idx) => {
                        const marks = previewStudent.marks[subject] || 0;
                        const grade = previewStudent.grade;
                        const remarks = marks >= 80 ? 'Excellent' : marks >= 60 ? 'Good' : marks >= 40 ? 'Satisfactory' : 'Needs Improvement';
                        return (
                          <tr key={subject}>
                            <td className="border border-gray-400 px-2 py-2">{idx + 1}</td>
                            <td className="border border-gray-400 px-2 py-2">{subject}</td>
                            <td className="border border-gray-400 px-2 py-2 text-center">100</td>
                            <td className="border border-gray-400 px-2 py-2 text-center">{marks}</td>
                            <td className="border border-gray-400 px-2 py-2 text-center">{grade}</td>
                            <td className="border border-gray-400 px-2 py-2 text-center">{remarks}</td>
                          </tr>
                        );
                      })}
                      <tr className="font-bold bg-gray-100">
                        <td colSpan="2" className="border border-gray-400 px-2 py-2 text-right">TOTAL</td>
                        <td className="border border-gray-400 px-2 py-2 text-center">600</td>
                        <td className="border border-gray-400 px-2 py-2 text-center">{previewStudent.totalMarks}</td>
                        <td colSpan="2" className="border border-gray-400 px-2 py-2"></td>
                      </tr>
                      <tr className="font-bold bg-gray-100">
                        <td colSpan="2" className="border border-gray-400 px-2 py-2 text-right">Percentage / Grade</td>
                        <td className="border border-gray-400 px-2 py-2 text-center">{previewStudent.percentage.toFixed(2)}%</td>
                        <td className="border border-gray-400 px-2 py-2 text-center">{previewStudent.grade}</td>
                        <td colSpan="2" className="border border-gray-400 px-2 py-2 text-center font-bold uppercase">{previewStudent.result}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Attendance Section */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Total School Days</p>
                    <p className="text-lg font-bold text-gray-900">180</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Days Present</p>
                    <p className="text-lg font-bold text-gray-900">165</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Attendance %</p>
                    <p className="text-lg font-bold text-green-700">91.67%</p>
                  </div>
                </div>

                {/* Grade Scale */}
                <div className="mb-6 p-4 bg-gray-50 rounded border border-gray-300">
                  <p className="text-sm font-bold text-gray-900 mb-3">Grade Scale Reference</p>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div>A+ = 90-100</div>
                    <div>A = 80-89</div>
                    <div>B+ = 70-79</div>
                    <div>B = 60-69</div>
                    <div>C = 50-59</div>
                    <div>D = 40-49</div>
                    <div>F = Below 40</div>
                  </div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-300">
                  <div className="text-center">
                    <div className="h-16 mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">Class Teacher</p>
                    <p className="text-xs text-gray-600">Signature</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">Principal</p>
                    <p className="text-xs text-gray-600">Signature</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 mb-2"></div>
                    <p className="text-xs font-medium text-gray-700">Parent</p>
                    <p className="text-xs text-gray-600">Signature</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center border-t border-gray-300 pt-4">
                  <p className="text-xs text-gray-600 mb-3">This is a computer generated marksheet</p>
                  <div className="w-12 h-12 bg-gray-300 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-gray-600 text-xs font-medium">Stamp</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 p-4 border-t border-gray-200 sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowMarksheet(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF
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

export default Marksheet;

import React, { useState, useMemo } from 'react';
import { Eye, Edit2, X, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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

const Results = () => {
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleLoadResults = () => {
    // TODO: fetch from /api/principal/results?school_id=&exam=&class=&section=
    setIsLoaded(true);
  };

  const getGrade = (percentage) => {
    const grade = GRADE_SCALE.find(g => percentage >= g.range[0] && percentage <= g.range[1]);
    return grade ? grade.grade : 'F';
  };

  const calculateStudentStats = () => {
    const subjects = EXAM_SUBJECTS['Half Yearly'] || [];
    const maxMarksPerSubject = 100;
    
    return DUMMY_STUDENTS_FULL.map((student, idx) => {
      let totalMarks = 0;
      let totalMaxMarks = 0;

      subjects.forEach(subject => {
        totalMarks += student.marks[subject] || 0;
        totalMaxMarks += maxMarksPerSubject;
      });

      const percentage = (totalMarks / totalMaxMarks) * 100;
      const grade = getGrade(percentage);
      const result = percentage >= 40 ? 'Pass' : percentage >= 30 ? 'Compartment' : 'Fail';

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
    const stats = calculateStudentStats();
    return stats.sort((a, b) => b.percentage - a.percentage).map((student, idx) => ({
      ...student,
      rank: idx + 1,
    }));
  }, [isLoaded]);

  const summary = useMemo(() => {
    if (!isLoaded) return null;

    const passCount = studentsWithStats.filter(s => s.result === 'Pass').length;
    const failCount = studentsWithStats.filter(s => s.result === 'Fail').length;
    const compartmentCount = studentsWithStats.filter(s => s.result === 'Compartment').length;
    const totalPercentage = studentsWithStats.reduce((sum, s) => sum + s.percentage, 0) / studentsWithStats.length;

    return {
      total: studentsWithStats.length,
      pass: passCount,
      fail: failCount,
      compartment: compartmentCount,
      average: totalPercentage.toFixed(2),
    };
  }, [isLoaded, studentsWithStats]);

  const topPerformers = useMemo(() => {
    if (studentsWithStats.length === 0) return [];
    return studentsWithStats.slice(0, 3);
  }, [studentsWithStats]);

  const chartData = useMemo(() => {
    if (!isLoaded) return [];
    
    const subjects = EXAM_SUBJECTS['Half Yearly'] || [];
    return subjects.map(subject => {
      const avg = (studentsWithStats.reduce((sum, s) => sum + (s.marks[subject] || 0), 0) / studentsWithStats.length).toFixed(2);
      return {
        subject: subject.substring(0, 12),
        average: parseFloat(avg),
      };
    });
  }, [isLoaded, studentsWithStats]);

  const handleApproveResults = () => {
    // TODO: POST /api/principal/results/approve?school_id=
    setTimeout(() => {
      setIsApproved(true);
      setShowApprovalModal(false);
      setToastMessage(`Results approved and published for parents`);
      setTimeout(() => setToastMessage(''), 4000);
    }, 600);
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+': return 'bg-green-700 text-white';
      case 'A': return 'bg-green-600 text-white';
      case 'B+': return 'bg-teal-500 text-white';
      case 'B': return 'bg-blue-500 text-white';
      case 'C': return 'bg-yellow-500 text-gray-900';
      case 'D': return 'bg-orange-500 text-white';
      case 'F': return 'bg-red-600 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getResultColor = (result) => {
    switch (result) {
      case 'Pass': return 'bg-green-100 text-green-700';
      case 'Fail': return 'bg-red-100 text-red-700';
      case 'Compartment': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Examination Results</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">View and approve student results</p>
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
              onClick={handleLoadResults}
              disabled={!selectedSection || isLoaded}
              className={`w-full px-6 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${
                selectedSection && !isLoaded
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-600 cursor-not-allowed'
              }`}
            >
              Load Results
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        {isLoaded && summary && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">Total Students</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{summary.total}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-green-200 border-l-4 border-l-green-500">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">Pass Count</p>
              <p className="text-2xl sm:text-3xl font-bold text-green-700 mt-1">{summary.pass}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-red-200 border-l-4 border-l-red-500">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">Fail Count</p>
              <p className="text-2xl sm:text-3xl font-bold text-red-700 mt-1">{summary.fail}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 border-l-4 border-l-gray-500">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">Compartment</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-700 mt-1">{summary.compartment}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-blue-200">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">Class Average %</p>
              <p className="text-2xl sm:text-3xl font-bold text-blue-700 mt-1">{summary.average}%</p>
            </div>
          </div>
        )}

        {/* Results Table */}
        {isLoaded && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Rank</th>
                    <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Roll No</th>
                    <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Student Name</th>
                    {(EXAM_SUBJECTS['Half Yearly'] || []).map(subject => (
                      <th key={subject} className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900 text-xs">{subject.substring(0, 10)}</th>
                    ))}
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Total</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">%</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Grade</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Result</th>
                    <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {studentsWithStats.map(student => (
                    <tr key={student.rollNo} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-3 py-3 sm:px-4 font-bold text-gray-900">{student.rank}</td>
                      <td className="px-3 py-3 sm:px-4 text-gray-900 font-medium">{student.rollNo}</td>
                      <td className="px-3 py-3 sm:px-4 text-gray-900">{student.name}</td>
                      {(EXAM_SUBJECTS['Half Yearly'] || []).map(subject => {
                        const marks = student.marks[subject] || 0;
                        const isFail = marks < 40;
                        return (
                          <td
                            key={subject}
                            className={`px-3 py-3 sm:px-4 text-center font-semibold text-xs ${
                              isFail ? 'bg-red-100 text-red-700' : 'text-gray-900'
                            }`}
                          >
                            {marks}/100
                          </td>
                        );
                      })}
                      <td className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">{student.totalMarks}</td>
                      <td className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">{student.percentage.toFixed(2)}%</td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <span className={`px-2 py-1 text-xs font-bold rounded ${getGradeColor(student.grade)}`}>
                          {student.grade}
                        </span>
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getResultColor(student.result)}`}>
                          {student.result}
                        </span>
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button className="p-1.5 hover:bg-blue-100 rounded transition-colors" title="View Marksheet">
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-1.5 hover:bg-green-100 rounded transition-colors" title="Edit Marks">
                            <Edit2 className="w-4 h-4 text-green-600" />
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

        {/* Top Performers */}
        {isLoaded && topPerformers.length > 0 && (
          <div className="mt-12">
            <p className="text-lg font-bold text-gray-800 mb-4">🏆 Top 3 Performers</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {topPerformers.map((student, idx) => {
                const medals = ['🥇 Gold', '🥈 Silver', '🥉 Bronze'];
                return (
                  <div key={student.rollNo} className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 text-center">
                    <p className="text-xl font-bold text-gray-800 mb-2">{medals[idx]}</p>
                    <p className="font-bold text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600 mt-2">{student.percentage.toFixed(2)}%</p>
                    <div className={`inline-block mt-2 px-3 py-1 text-sm font-bold rounded ${getGradeColor(student.grade)}`}>
                      {student.grade}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Result Approval Section */}
        {isLoaded && (
          <div className="mt-12 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-lg font-bold text-gray-800 mb-2">Result Approval</p>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isApproved ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <span className={`text-sm font-medium ${isApproved ? 'text-green-700' : 'text-yellow-700'}`}>
                    {isApproved ? 'Approved ✓' : 'Pending Approval'}
                  </span>
                </div>
              </div>

              {!isApproved && (
                <button
                  onClick={() => setShowApprovalModal(true)}
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
                >
                  Approve & Publish
                </button>
              )}
              {isApproved && (
                <div className="px-6 py-2 bg-green-100 text-green-700 font-medium rounded-lg text-sm sm:text-base">
                  Results Published
                </div>
              )}
            </div>
          </div>
        )}

        {/* Subject-wise Performance Chart */}
        {isLoaded && chartData.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
            <p className="text-lg font-bold text-gray-800 mb-6">Subject wise Class Average</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="average" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Approval Modal */}
        {showApprovalModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h3 className="text-lg font-bold text-gray-900">Approve Results</h3>
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <div className="flex gap-3 mb-4">
                  <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Confirm Approval?</p>
                    <p className="text-sm text-gray-600 mt-2">
                      Are you sure you want to approve results for <span className="font-semibold">Half Yearly - Class 6 - Section A</span>?
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Once approved, results will be visible to parents.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 p-4 sm:p-6 border-t border-gray-200 sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveResults}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Approve & Publish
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

export default Results;

import React, { useState, useMemo } from 'react';
import { Lock, AlertCircle, Download, X } from 'lucide-react';

const DUMMY_EXAMS = [
  { id: 1, name: 'Unit Test 1', type: 'Unit Test', startDate: '2024-01-15' },
  { id: 2, name: 'Unit Test 2', type: 'Unit Test', startDate: '2024-02-10' },
  { id: 3, name: 'Half Yearly', type: 'Half Yearly', startDate: '2024-03-01' },
  { id: 4, name: 'Unit Test 3', type: 'Unit Test', startDate: '2024-06-15' },
  { id: 5, name: 'Annual Exam', type: 'Annual', startDate: '2024-12-01' },
];

const DUMMY_CLASSES = [
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'
];

const DUMMY_SUBJECTS = {
  'Class 6': ['Mathematics', 'English', 'Science', 'Social Studies', 'Hindi'],
  'Class 7': ['Mathematics', 'English', 'Science', 'Social Studies', 'Computer Science'],
  'Class 8': ['Mathematics', 'English', 'Science', 'Geography', 'History'],
};

const DUMMY_STUDENTS = [
  { rollNo: 1, name: 'Arjun Sharma', theoryMarks: 78, practicalMarks: 18 },
  { rollNo: 2, name: 'Bhavna Kumari', theoryMarks: 92, practicalMarks: 20 },
  { rollNo: 3, name: 'Chirag Patel', theoryMarks: null, practicalMarks: null },
  { rollNo: 4, name: 'Deepak Singh', theoryMarks: 45, practicalMarks: 8 },
  { rollNo: 5, name: 'Esha Verma', theoryMarks: 88, practicalMarks: 19 },
  { rollNo: 6, name: 'Farhan Khan', theoryMarks: 72, practicalMarks: 16 },
  { rollNo: 7, name: 'Geeta Devi', theoryMarks: 95, practicalMarks: 20 },
  { rollNo: 8, name: 'Himal Joshi', theoryMarks: null, practicalMarks: null },
  { rollNo: 9, name: 'Ishita Roy', theoryMarks: 68, practicalMarks: 15 },
  { rollNo: 10, name: 'Jatin Singh', theoryMarks: 82, practicalMarks: 18 },
  { rollNo: 11, name: 'Kavya Menon', theoryMarks: 90, practicalMarks: 19 },
  { rollNo: 12, name: 'Lokesh Rao', theoryMarks: 55, practicalMarks: 12 },
  { rollNo: 13, name: 'Megha Tripathi', theoryMarks: 87, practicalMarks: 18 },
  { rollNo: 14, name: 'Nikhil Gupta', theoryMarks: 38, practicalMarks: 6 },
  { rollNo: 15, name: 'Olivia Martin', theoryMarks: 91, practicalMarks: 19 },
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

const MarksEntry = () => {
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [marksData, setMarksData] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showLockModal, setShowLockModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const availableSubjects = useMemo(() => {
    if (selectedClass && DUMMY_SUBJECTS[selectedClass]) {
      return DUMMY_SUBJECTS[selectedClass];
    }
    return [];
  }, [selectedClass]);

  const canLoadStudents = selectedExam && selectedClass && selectedSubject;

  const handleLoadStudents = () => {
    // TODO: fetch from /api/principal/marks?school_id=&exam=&class=&subject=

    const initialMarksData = {};
    DUMMY_STUDENTS.forEach(student => {
      initialMarksData[student.rollNo] = {
        theoryMarks: student.theoryMarks,
        practicalMarks: student.practicalMarks,
      };
    });
    setMarksData(initialMarksData);
    setIsLoaded(true);
  };

  const getGrade = (percentage) => {
    if (percentage === null || percentage === undefined) return null;
    const grade = GRADE_SCALE.find(g => percentage >= g.range[0] && percentage <= g.range[1]);
    return grade ? grade.grade : 'F';
  };

  const maxTheoryMarks = 80;
  const maxPracticalMarks = 20;
  const totalMaxMarks = maxTheoryMarks + maxPracticalMarks;
  const passMarks = 40;

  const calculateMarks = (rollNo) => {
    const theory = marksData[rollNo]?.theoryMarks;
    const practical = marksData[rollNo]?.practicalMarks;

    if (theory === null || theory === undefined || practical === null || practical === undefined) {
      return {
        total: null,
        percentage: null,
        grade: null,
        status: 'Not Entered',
      };
    }

    const total = theory + practical;
    const percentage = (total / totalMaxMarks) * 100;
    const grade = getGrade(percentage);

    let status = 'Pass';
    if (percentage < passMarks) {
      status = 'Fail';
    }

    return {
      total,
      percentage: percentage.toFixed(2),
      grade,
      status,
    };
  };

  const statistics = useMemo(() => {
    if (!isLoaded) return null;

    let highestMarks = -Infinity;
    let lowestMarks = Infinity;
    let totalMarks = 0;
    let validCount = 0;
    let passCount = 0;
    let failCount = 0;

    DUMMY_STUDENTS.forEach(student => {
      const calcs = calculateMarks(student.rollNo);
      if (calcs.total !== null) {
        highestMarks = Math.max(highestMarks, calcs.total);
        lowestMarks = Math.min(lowestMarks, calcs.total);
        totalMarks += calcs.total;
        validCount++;

        if (calcs.status === 'Pass') passCount++;
        else failCount++;
      }
    });

    return {
      highestMarks: validCount > 0 ? highestMarks : '-',
      lowestMarks: validCount > 0 ? lowestMarks : '-',
      classAverage: validCount > 0 ? (totalMarks / validCount).toFixed(2) : '-',
      passCount,
      failCount,
    };
  }, [isLoaded, marksData]);

  const handleMarkChange = (rollNo, field, value) => {
    if (isLocked) return;

    const numValue = value === '' ? null : Math.max(0, Math.min(100, parseInt(value) || 0));

    if (field === 'theory') {
      const max = maxTheoryMarks;
      const actual = numValue === null ? null : Math.min(numValue, max);
      setMarksData(prev => ({
        ...prev,
        [rollNo]: {
          ...prev[rollNo],
          theoryMarks: actual,
        }
      }));
    } else if (field === 'practical') {
      const max = maxPracticalMarks;
      const actual = numValue === null ? null : Math.min(numValue, max);
      setMarksData(prev => ({
        ...prev,
        [rollNo]: {
          ...prev[rollNo],
          practicalMarks: actual,
        }
      }));
    }
  };

  const handleSaveMarks = async () => {
    // TODO: POST /api/principal/marks?school_id=
    setToastMessage('Marks saved successfully');
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleLockMarks = async () => {
    // TODO: PATCH /api/principal/marks/lock?school_id=

    setTimeout(() => {
      setIsLocked(true);
      setShowLockModal(false);
      setToastMessage(`Marks locked for ${selectedSubject} - ${selectedClass}`);
      setTimeout(() => setToastMessage(''), 4000);
    }, 600);
  };

  const getMarksInputBorderClass = (rollNo, field) => {
    if (!isLoaded) return '';

    const theory = marksData[rollNo]?.theoryMarks;
    const practical = marksData[rollNo]?.practicalMarks;

    if (field === 'theory') {
      if (theory !== null && theory > maxTheoryMarks) return 'border-red-500 border-2';
      if (theory !== null && theory < passMarks) return 'bg-yellow-50';
      return '';
    } else if (field === 'practical') {
      if (practical !== null && practical > maxPracticalMarks) return 'border-red-500 border-2';
      return '';
    }
    return '';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pass': return 'text-green-700 bg-green-50';
      case 'Fail': return 'text-red-700 bg-red-50';
      default: return 'text-gray-700 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mark Entry</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Enter and manage student examination marks</p>
        </div>

        {/* Step-based Filter */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200">
          <p className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">Step 1: Select Exam</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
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
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Step 2: Select Class</label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSelectedSubject('');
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
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Step 3: Select Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setIsLoaded(false);
                }}
                disabled={!selectedClass}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
              >
                <option value="">Choose Subject</option>
                {availableSubjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleLoadStudents}
            disabled={!canLoadStudents || isLoaded}
            className={`w-full sm:w-auto px-6 py-2 rounded-lg font-medium transition-colors text-sm sm:text-base ${canLoadStudents && !isLoaded
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-200 text-gray-600 cursor-not-allowed'
              }`}
          >
            Load Students
          </button>
        </div>

        {/* Marks Entry Table */}
        {isLoaded && (
          <div className="mt-8 space-y-4">
            {/* Info Bar */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <p className="text-gray-600 font-medium">Exam</p>
                  <p className="text-gray-900 font-semibold">{DUMMY_EXAMS.find(e => e.id === parseInt(selectedExam))?.name}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Class & Section</p>
                  <p className="text-gray-900 font-semibold">{selectedClass} - A</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Subject</p>
                  <p className="text-gray-900 font-semibold">{selectedSubject}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Max Marks</p>
                  <p className="text-gray-900 font-semibold">{totalMaxMarks}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Pass Marks</p>
                  <p className="text-gray-900 font-semibold">{passMarks}</p>
                </div>
              </div>
            </div>

            {/* Marks Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-200">
                      <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900 sticky left-0 bg-gray-100 z-10">Roll No</th>
                      <th className="px-3 py-3 sm:px-4 text-left font-bold text-gray-900">Student Name</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Theory ({maxTheoryMarks})</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Practical ({maxPracticalMarks})</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Total</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">%</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Grade</th>
                      <th className="px-3 py-3 sm:px-4 text-center font-bold text-gray-900">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DUMMY_STUDENTS.map(student => {
                      const calcs = calculateMarks(student.rollNo);
                      return (
                        <tr key={student.rollNo} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-3 py-3 sm:px-4 font-medium text-gray-900 sticky left-0 bg-white hover:bg-gray-50 z-10">{student.rollNo}</td>
                          <td className="px-3 py-3 sm:px-4 text-gray-800">{student.name}</td>
                          <td className="px-3 py-3 sm:px-4">
                            <input
                              type="number"
                              value={marksData[student.rollNo]?.theoryMarks || ''}
                              onChange={(e) => handleMarkChange(student.rollNo, 'theory', e.target.value)}
                              disabled={isLocked}
                              min="0"
                              max={maxTheoryMarks}
                              className={`w-full px-2 py-1 text-center text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed ${getMarksInputBorderClass(student.rollNo, 'theory')}`}
                            />
                          </td>
                          <td className="px-3 py-3 sm:px-4">
                            <input
                              type="number"
                              value={marksData[student.rollNo]?.practicalMarks || ''}
                              onChange={(e) => handleMarkChange(student.rollNo, 'practical', e.target.value)}
                              disabled={isLocked}
                              min="0"
                              max={maxPracticalMarks}
                              className={`w-full px-2 py-1 text-center text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed ${getMarksInputBorderClass(student.rollNo, 'practical')}`}
                            />
                          </td>
                          <td className="px-3 py-3 sm:px-4 text-center font-semibold text-gray-900">
                            {calcs.total !== null ? calcs.total : '-'}
                          </td>
                          <td className="px-3 py-3 sm:px-4 text-center font-semibold text-gray-900">
                            {calcs.percentage !== null ? `${calcs.percentage}%` : '-'}
                          </td>
                          <td className={`px-3 py-3 sm:px-4 text-center font-bold ${calcs.grade === 'F' ? 'text-red-700' : 'text-gray-900'
                            }`}>
                            {calcs.grade || '-'}
                          </td>
                          <td className={`px-3 py-3 sm:px-4 text-center font-semibold ${getStatusColor(calcs.status)}`}>
                            {calcs.status}
                          </td>
                        </tr>
                      );
                    })}

                    {/* Statistics Row */}
                    <tr className="bg-gray-100 font-bold border-t-2 border-gray-300">
                      <td colSpan="2" className="px-3 py-3 sm:px-4 text-gray-900">Statistics</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-600">—</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-600">—</td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-900">
                        Highest: {statistics?.highestMarks}
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-900">
                        Avg: {statistics?.classAverage}%
                      </td>
                      <td className="px-3 py-3 sm:px-4 text-center text-gray-600">—</td>
                      <td className="px-3 py-3 sm:px-4 text-center">
                        <div className="text-xs">
                          <div className="text-green-700">Pass: {statistics?.passCount}</div>
                          <div className="text-red-700">Fail: {statistics?.failCount}</div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Statistics Details below table */}
              <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-200">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Highest Marks</p>
                    <p className="text-lg font-bold text-gray-900">{statistics?.highestMarks}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Lowest Marks</p>
                    <p className="text-lg font-bold text-gray-900">{statistics?.lowestMarks}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Class Average</p>
                    <p className="text-lg font-bold text-gray-900">{statistics?.classAverage}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Pass</p>
                    <p className="text-lg font-bold text-green-700">{statistics?.passCount}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">Fail</p>
                    <p className="text-lg font-bold text-red-700">{statistics?.failCount}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={handleSaveMarks}
                disabled={isLocked}
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Save Marks
              </button>

              <button
                onClick={() => setShowLockModal(true)}
                disabled={isLocked}
                className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base disabled:bg-gray-50 disabled:border-gray-200 disabled:text-gray-400 flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Lock Marks
              </button>

              <button className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Export Sheet
              </button>
            </div>

            {/* Marks Locked Banner */}
            {isLocked && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-green-700" />
                <p className="text-sm font-medium text-green-800">🔒 Marks Locked</p>
              </div>
            )}
          </div>
        )}

        {/* Lock Marks Modal */}
        {showLockModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h3 className="text-lg font-bold text-gray-900">Lock Marks</h3>
                <button
                  onClick={() => setShowLockModal(false)}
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
                    <p className="font-bold text-gray-900 text-sm">Confirm Lock?</p>
                    <p className="text-sm text-gray-600 mt-2">
                      Once locked, marks cannot be edited without Admin approval.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 p-4 sm:p-6 border-t border-gray-200 sticky bottom-0 bg-white">
                <button
                  onClick={() => setShowLockModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLockMarks}
                  className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Lock Marks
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

export default MarksEntry;

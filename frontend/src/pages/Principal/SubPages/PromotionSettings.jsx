import React, { useState } from 'react';
import { X, AlertCircle, Check, ChevronRight, Download } from 'lucide-react';

const PromotionSettings = () => {
  // Dummy students data
  const dummyStudents = [
    { id: 1, name: 'Aarav Sharma', class: 'Class 9A', attendance: 92, result: 'Pass', status: 'Promote' },
    { id: 2, name: 'Anaya Patel', class: 'Class 9A', attendance: 88, result: 'Pass', status: 'Promote' },
    { id: 3, name: 'Arjun Kumar', class: 'Class 9B', attendance: 72, result: 'Fail', status: 'Hold' },
    { id: 4, name: 'Bhavana Singh', class: 'Class 9A', attendance: 85, result: 'Pass', status: 'Promote' },
    { id: 5, name: 'Chirag Verma', class: 'Class 9B', attendance: 90, result: 'Compartment', status: 'Compartment' },
    { id: 6, name: 'Deepika Nair', class: 'Class 10A', attendance: 95, result: 'Pass', status: 'Pass Out' },
    { id: 7, name: 'Esha Desai', class: 'Class 9A', attendance: 78, result: 'Pass', status: 'Promote' },
    { id: 8, name: 'Faizan Ahmed', class: 'Class 10B', attendance: 81, result: 'Pass', status: 'Pass Out' },
    { id: 9, name: 'Geeta Kumari', class: 'Class 9B', attendance: 89, result: 'Pass', status: 'Promote' },
    { id: 10, name: 'Harsh Gupta', class: 'Class 9A', attendance: 92, result: 'Pass', status: 'Promote' },
    { id: 11, name: 'Ishita Jain', class: 'Class 10A', attendance: 93, result: 'Pass', status: 'Pass Out' },
    { id: 12, name: 'Jatin Roy', class: 'Class 9B', attendance: 65, result: 'Fail', status: 'Hold' },
    { id: 13, name: 'Kavya Singh', class: 'Class 9A', attendance: 87, result: 'Pass', status: 'Promote' },
    { id: 14, name: 'Lokesh Rao', class: 'Class 10B', attendance: 88, result: 'Pass', status: 'Pass Out' },
    { id: 15, name: 'Meera Iyer', class: 'Class 9B', attendance: 94, result: 'Pass', status: 'Promote' },
  ];

  // State management
  const [promotionRules, setPromotionRules] = useState({
    minAttendance: 75,
    strictAttendance: false,
    minPassingMarks: 33,
    minSubjectsToPass: 5,
    allowGraceMarks: false,
    graceMarksLimit: 5,
    compartmentAllowed: true,
    maxCompartmentSubjects: 1,
    failIfAbsentInExam: false
  });

  const [classMapping, setClassMapping] = useState([
    { class: 'Class 1', promotesTo: 'Class 2', sectionMapping: '1A→2A, 1B→2B' },
    { class: 'Class 2', promotesTo: 'Class 3', sectionMapping: '2A→3A, 2B→3B' },
    { class: 'Class 3', promotesTo: 'Class 4', sectionMapping: '3A→4A, 3B→4B' },
    { class: 'Class 4', promotesTo: 'Class 5', sectionMapping: '4A→5A, 4B→5B' },
    { class: 'Class 5', promotesTo: 'Class 6', sectionMapping: '5A→6A, 5B→6B' },
    { class: 'Class 6', promotesTo: 'Class 7', sectionMapping: '6A→7A, 6B→7B' },
    { class: 'Class 7', promotesTo: 'Class 8', sectionMapping: '7A→8A, 7B→8B' },
    { class: 'Class 8', promotesTo: 'Class 9', sectionMapping: '8A→9A, 8B→9B' },
    { class: 'Class 9', promotesTo: 'Class 10', sectionMapping: '9A→10A, 9B→10B' },
    { class: 'Class 10', promotesTo: 'Pass Out', sectionMapping: 'Alumni' },
  ]);

  const [promotionHistory, setPromotionHistory] = useState([
    {
      year: '2021-22',
      dateRun: '2023-03-20',
      runBy: 'Dr. Rajesh Kumar',
      totalStudents: 450,
      promoted: 432,
      heldBack: 12,
      passOut: 6,
      status: 'Completed'
    },
    {
      year: '2022-23',
      dateRun: '2024-03-22',
      runBy: 'Dr. Priya Singh',
      totalStudents: 470,
      promoted: 455,
      heldBack: 8,
      passOut: 7,
      status: 'Completed'
    },
    {
      year: '2023-24',
      dateRun: '2025-03-18',
      runBy: 'Dr. Rajesh Kumar',
      totalStudents: 490,
      promoted: 468,
      heldBack: 15,
      passOut: 7,
      status: 'Completed'
    }
  ]);

  // Promotion flow state
  const [promotionStep, setPromotionStep] = useState(0); // 0: ready, 1: select year, 2: preview, 3: confirm, 4: success
  const [selectedPromotionYear, setSelectedPromotionYear] = useState('');
  const [previewStudents, setPreviewStudents] = useState([]);
  const [promotionConfirm, setPromotionConfirm] = useState('');
  const [studentOverrides, setStudentOverrides] = useState({});

  const handleSaveRules = () => {
    // TODO: PATCH /api/principal/settings/promotion/rules?school_id=
    alert('Promotion rules saved successfully!');
  };

  const handleStartPromotion = () => {
    setPromotionStep(1);
  };

  const handleSelectYear = () => {
    if (selectedPromotionYear) {
      // Generate preview data
      const preview = dummyStudents.map(student => ({
        ...student,
        override: studentOverrides[student.id] || student.status
      }));
      setPreviewStudents(preview);
      setPromotionStep(2);
    }
  };

  const handleConfirmPromotion = () => {
    if (promotionConfirm === 'PROMOTE') {
      setPromotionStep(4); // Go to success screen
      // TODO: POST /api/principal/settings/promotion/run?school_id=
    }
  };

  const handleUpdateOverride = (studentId, newStatus) => {
    setStudentOverrides({
      ...studentOverrides,
      [studentId]: newStatus
    });
    setPreviewStudents(previewStudents.map(s =>
      s.id === studentId ? { ...s, override: newStatus } : s
    ));
  };

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'Promote': return 'bg-green-100 text-green-700';
      case 'Compartment': return 'bg-yellow-100 text-yellow-700';
      case 'Hold': return 'bg-red-100 text-red-700';
      case 'Pass Out': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Partial': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Promote': return '✅';
      case 'Compartment': return '⚠';
      case 'Hold': return '❌';
      case 'Pass Out': return '🎓';
      default: return '•';
    }
  };

  const promotionStats = previewStudents.length > 0 ? {
    totalStudents: previewStudents.length,
    promote: previewStudents.filter(s => s.override === 'Promote').length,
    compartment: previewStudents.filter(s => s.override === 'Compartment').length,
    hold: previewStudents.filter(s => s.override === 'Hold').length,
    passOut: previewStudents.filter(s => s.override === 'Pass Out').length
  } : { totalStudents: 0, promote: 0, compartment: 0, hold: 0, passOut: 0 };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Promotion Settings</h1>
          <p className="text-gray-600 mt-1">Configure student promotion and fail rules</p>
        </div>

        {/* Current Promotion Status Banner */}
        <div className={`rounded-lg p-6 mb-8 border-l-4 ${
          promotionStep === 0
            ? 'bg-yellow-50 border-yellow-500'
            : 'bg-green-50 border-green-500'
        }`}>
          {promotionStep === 0 ? (
            <p className="text-gray-900 font-medium">
              ⏳ Promotion for 2024-25 has not been processed yet
            </p>
          ) : promotionStep === 4 ? (
            <p className="text-gray-900 font-medium">
              ✅ Promotion completed for 2024-25. Students promoted to 2025-26
            </p>
          ) : (
            <p className="text-gray-900 font-medium">
              🔄 Promotion process in progress...
            </p>
          )}
        </div>

        {/* SECTION 1: Promotion Rules Configuration */}
        {promotionStep === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Promotion Criteria</h2>
            <div className="space-y-8">
              {/* Attendance Rule */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Attendance Rule</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum attendance required to promote (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={promotionRules.minAttendance}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        minAttendance: parseInt(e.target.value)
                      })}
                      className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promotionRules.strictAttendance}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        strictAttendance: e.target.checked
                      })}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">
                      Strict attendance rule
                      <span className="block text-sm text-gray-600 font-normal">
                        If off, attendance is just a warning
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Academic Rule */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Academic Rule</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum passing marks % per subject
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={promotionRules.minPassingMarks}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        minPassingMarks: parseInt(e.target.value)
                      })}
                      className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum subjects to pass
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={promotionRules.minSubjectsToPass}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        minSubjectsToPass: parseInt(e.target.value)
                      })}
                      className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promotionRules.allowGraceMarks}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        allowGraceMarks: e.target.checked
                      })}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Allow grace marks</span>
                  </label>
                  {promotionRules.allowGraceMarks && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Grace marks limit
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={promotionRules.graceMarksLimit}
                        onChange={(e) => setPromotionRules({
                          ...promotionRules,
                          graceMarksLimit: parseInt(e.target.value)
                        })}
                        className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Special Rules */}
              <div className="pb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Special Rules</h3>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promotionRules.compartmentAllowed}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        compartmentAllowed: e.target.checked
                      })}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">
                      Compartment allowed
                      <span className="block text-sm text-gray-600 font-normal">
                        Student fails 1 subject → Compartment (not direct fail)
                      </span>
                    </span>
                  </label>
                  {promotionRules.compartmentAllowed && (
                    <div className="ml-8">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Max subjects for compartment
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={promotionRules.maxCompartmentSubjects}
                        onChange={(e) => setPromotionRules({
                          ...promotionRules,
                          maxCompartmentSubjects: parseInt(e.target.value)
                        })}
                        className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  )}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promotionRules.failIfAbsentInExam}
                      onChange={(e) => setPromotionRules({
                        ...promotionRules,
                        failIfAbsentInExam: e.target.checked
                      })}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-gray-700 font-medium">Fail if absent in exam</span>
                  </label>
                </div>
              </div>

              <button
                onClick={handleSaveRules}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition"
              >
                Save Promotion Rules
              </button>
            </div>
          </div>
        )}

        {/* SECTION 2: Class wise Promotion Mapping */}
        {promotionStep === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Class Promotion Mapping</h2>
            <p className="text-gray-600 mb-6">Define which class promotes to which</p>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Current Class</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Promotes To</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Section Mapping</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {classMapping.map((mapping, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-4 px-4">{mapping.class}</td>
                      <td className="py-4 px-4">{mapping.promotesTo}</td>
                      <td className="py-4 px-4 text-sm text-gray-600">{mapping.sectionMapping}</td>
                      <td className="py-4 px-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 3: Run Promotion */}
        {promotionStep === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Run Promotion</h2>
            <p className="text-gray-600 mb-6">Process end of year promotion for all students</p>

            {/* Warning Box */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
              <p className="font-medium text-gray-900 mb-3">⚠️ Please ensure before running promotion:</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2"><span className="text-green-600">✓</span> All exam results are entered and locked</li>
                <li className="flex items-center gap-2"><span className="text-green-600">✓</span> Academic year is ready to be locked</li>
                <li className="flex items-center gap-2"><span className="text-green-600">✓</span> Fee dues are cleared or noted</li>
              </ul>
            </div>

            <button
              onClick={handleStartPromotion}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition"
            >
              Start Promotion Process
            </button>
          </div>
        )}

        {/* PROMOTION STEP 1: Select Academic Year */}
        {promotionStep === 1 && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold">1</div>
              <h2 className="text-2xl font-bold text-gray-900">Select Academic Year</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Academic Year to Promote From
              </label>
              <select
                value={selectedPromotionYear}
                onChange={(e) => setSelectedPromotionYear(e.target.value)}
                className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Year...</option>
                <option value="2024-25">2024-25</option>
                <option value="2023-24">2023-24</option>
              </select>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setPromotionStep(0)}
                className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSelectYear}
                disabled={!selectedPromotionYear}
                className={`flex items-center gap-2 px-8 py-3 rounded-lg font-medium transition ${
                  selectedPromotionYear
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* PROMOTION STEP 2: Preview Results */}
        {promotionStep === 2 && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold">2</div>
              <h2 className="text-2xl font-bold text-gray-900">Preview Results</h2>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{promotionStats.totalStudents}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <p className="text-green-600 text-sm font-medium">To Promote</p>
                <p className="text-3xl font-bold text-green-700 mt-2">{promotionStats.promote}</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center">
                <p className="text-yellow-600 text-sm font-medium">Compartment</p>
                <p className="text-3xl font-bold text-yellow-700 mt-2">{promotionStats.compartment}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <p className="text-red-600 text-sm font-medium">Hold Back</p>
                <p className="text-3xl font-bold text-red-700 mt-2">{promotionStats.hold}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-blue-600 text-sm font-medium">Pass Out</p>
                <p className="text-3xl font-bold text-blue-700 mt-2">{promotionStats.passOut}</p>
              </div>
            </div>

            {/* Student Table */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Student Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Class</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Attendance %</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Result</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Override</th>
                  </tr>
                </thead>
                <tbody>
                  {previewStudents.map((student) => (
                    <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium">{student.name}</td>
                      <td className="py-4 px-4">{student.class}</td>
                      <td className="py-4 px-4">{student.attendance}%</td>
                      <td className="py-4 px-4">{student.result}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full font-medium text-xs ${getStatusBadgeColor(student.override)}`}>
                          {getStatusIcon(student.override)} {student.override}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <select
                          value={student.override}
                          onChange={(e) => handleUpdateOverride(student.id, e.target.value)}
                          className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Promote">Promote</option>
                          <option value="Hold">Hold</option>
                          <option value="Compartment">Compartment</option>
                          {student.class.includes('10') && <option value="Pass Out">Pass Out</option>}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setPromotionStep(1);
                  setSelectedPromotionYear('');
                  setPromotionConfirm('');
                }}
                className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
              >
                Back
              </button>
              <button
                onClick={() => setPromotionStep(3)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition"
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* PROMOTION STEP 3: Confirm & Run */}
        {promotionStep === 3 && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold">3</div>
              <h2 className="text-2xl font-bold text-gray-900">Confirm & Run Promotion</h2>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-bold text-gray-900 mb-4">Summary of What Will Happen</h3>
              <div className="space-y-3 text-gray-700">
                <p>✅ <span className="font-medium">{promotionStats.promote}</span> students will be promoted to next class</p>
                <p>⚠️ <span className="font-medium">{promotionStats.compartment}</span> students will be in compartment</p>
                <p>❌ <span className="font-medium">{promotionStats.hold}</span> students will repeat their class</p>
                <p>🎓 <span className="font-medium">{promotionStats.passOut}</span> students will be marked as Pass Out (Alumni)</p>
              </div>
            </div>

            {/* Confirmation Input */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Type "PROMOTE" to confirm and run the promotion process
              </label>
              <input
                type="text"
                value={promotionConfirm}
                onChange={(e) => setPromotionConfirm(e.target.value)}
                className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type PROMOTE"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setPromotionStep(2);
                  setPromotionConfirm('');
                }}
                className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
              >
                Back
              </button>
              <button
                onClick={handleConfirmPromotion}
                disabled={promotionConfirm !== 'PROMOTE'}
                className={`px-8 py-3 rounded-lg font-medium transition ${
                  promotionConfirm === 'PROMOTE'
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Run Promotion
              </button>
            </div>
          </div>
        )}

        {/* PROMOTION STEP 4: Success */}
        {promotionStep === 4 && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mx-auto mb-6">
              <Check size={32} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Promotion Completed Successfully!</h2>
            <div className="space-y-2 text-gray-600 mb-8">
              <p>✅ <span className="font-medium">{promotionStats.promote}</span> students promoted to next class</p>
              <p>❌ <span className="font-medium">{promotionStats.hold}</span> students held back</p>
              <p>🎓 <span className="font-medium">{promotionStats.passOut}</span> students passed out</p>
            </div>
            <div className="flex gap-4 flex-col md:flex-row justify-center">
              <button
                onClick={() => setPromotionStep(0)}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
              >
                Done
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition">
                <Download size={20} />
                Download Promotion Report
              </button>
            </div>
          </div>
        )}

        {/* SECTION 4: Promotion History */}
        {promotionStep === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Promotion History</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Academic Year</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Date Run</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Run By</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Total Students</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Promoted</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Held Back</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Pass Out</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {promotionHistory.map((record, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium">{record.year}</td>
                      <td className="py-4 px-4">{new Date(record.dateRun).toLocaleDateString()}</td>
                      <td className="py-4 px-4">{record.runBy}</td>
                      <td className="py-4 px-4">{record.totalStudents}</td>
                      <td className="py-4 px-4 text-green-600 font-medium">{record.promoted}</td>
                      <td className="py-4 px-4 text-red-600 font-medium">{record.heldBack}</td>
                      <td className="py-4 px-4 text-blue-600 font-medium">{record.passOut}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full font-medium text-xs ${getStatusBadgeColor(record.status)}`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          👁 View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PromotionSettings;

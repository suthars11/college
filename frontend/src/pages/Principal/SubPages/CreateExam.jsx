import React, { useState } from 'react';
import { Edit2, Eye, Trash2, Plus, X, ChevronDown, ChevronUp } from 'lucide-react';

const ALL_CLASSES = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
const ALL_SECTIONS = ['A', 'B', 'C'];
const ALL_SUBJECTS = ['Mathematics', 'English', 'Science', 'Hindi', 'Social Studies', 'Computer Science', 'Physical Education', 'Art & Craft', 'Sanskrit', 'Geography'];

const DUMMY_EXAMS = [
  { 
    id: 1, 
    name: 'Unit Test 1', 
    type: 'Unit Test', 
    startDate: '2024-01-15', 
    endDate: '2024-01-20',
    classes: ['Class 6', 'Class 7', 'Class 8'],
    status: 'Completed'
  },
  { 
    id: 2, 
    name: 'Unit Test 2', 
    type: 'Unit Test', 
    startDate: '2024-02-10', 
    endDate: '2024-02-15',
    classes: ['Class 6', 'Class 7'],
    status: 'Completed'
  },
  { 
    id: 3, 
    name: 'Half Yearly', 
    type: 'Half Yearly', 
    startDate: '2024-03-01', 
    endDate: '2024-03-10',
    classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    status: 'Completed'
  },
  { 
    id: 4, 
    name: 'Unit Test 3', 
    type: 'Unit Test', 
    startDate: '2024-06-15', 
    endDate: '2024-06-20',
    classes: ['Class 8', 'Class 9'],
    status: 'Ongoing'
  },
  { 
    id: 5, 
    name: 'Annual Exam', 
    type: 'Annual', 
    startDate: '2024-12-01', 
    endDate: '2024-12-20',
    classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    status: 'Upcoming'
  },
];

const CreateExam = () => {
  const [exams, setExams] = useState(DUMMY_EXAMS);
  const [toastMessage, setToastMessage] = useState('');
  const [loadingSave, setLoadingSave] = useState(false);

  const [formData, setFormData] = useState({
    examName: '',
    examType: '',
    description: '',
    startDate: '',
    endDate: '',
    resultDate: '',
    startTime: '08:00',
    endTime: '11:00',
    selectedClasses: {},
    allowMarksEdit: false,
    autoCalculateGrades: true,
    sendNotification: true,
    admitCardRequired: true,
  });

  const [expandedClass, setExpandedClass] = useState(null);

  const getExamTypeColor = (type) => {
    switch (type) {
      case 'Unit Test': return 'bg-blue-100 text-blue-700';
      case 'Half Yearly': return 'bg-purple-100 text-purple-700';
      case 'Annual': return 'bg-green-100 text-green-700';
      case 'Practical': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming': return 'bg-yellow-100 text-yellow-700';
      case 'Ongoing': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Draft': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleClassToggle = (className) => {
    setFormData(prev => ({
      ...prev,
      selectedClasses: {
        ...prev.selectedClasses,
        [className]: {
          ...(prev.selectedClasses[className] || {}),
          selected: !prev.selectedClasses[className]?.selected,
        }
      }
    }));
  };

  const handleSectionToggle = (className, section) => {
    setFormData(prev => ({
      ...prev,
      selectedClasses: {
        ...prev.selectedClasses,
        [className]: {
          ...prev.selectedClasses[className],
          sections: {
            ...(prev.selectedClasses[className]?.sections || {}),
            [section]: !prev.selectedClasses[className]?.sections?.[section],
          }
        }
      }
    }));
  };

  const handleCreateExam = async () => {
    if (!formData.examName || !formData.examType || !formData.startDate || !formData.endDate) {
      setToastMessage('Please fill all required fields');
      setTimeout(() => setToastMessage(''), 3000);
      return;
    }

    setLoadingSave(true);
    // TODO: POST /api/principal/exams?school_id=
    
    setTimeout(() => {
      const selectedClassNames = Object.keys(formData.selectedClasses).filter(
        cls => formData.selectedClasses[cls].selected
      );

      const newExam = {
        id: Math.max(...exams.map(e => e.id), 0) + 1,
        name: formData.examName,
        type: formData.examType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        classes: selectedClassNames.length > 0 ? selectedClassNames : ALL_CLASSES,
        status: 'Draft',
      };

      setExams([newExam, ...exams]);
      setLoadingSave(false);
      setToastMessage(`Exam ${formData.examName} created successfully`);
      setTimeout(() => setToastMessage(''), 4000);

      setFormData({
        examName: '',
        examType: '',
        description: '',
        startDate: '',
        endDate: '',
        resultDate: '',
        startTime: '08:00',
        endTime: '11:00',
        selectedClasses: {},
        allowMarksEdit: false,
        autoCalculateGrades: true,
        sendNotification: true,
        admitCardRequired: true,
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <main className="md:ml-64 mt-20 p-4 sm:p-6 lg:p-8 w-full">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Create Exam</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Schedule and configure examinations</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base">
            View All Exams
          </button>
        </div>

        {/* Existing Exams Grid */}
        {exams.length > 0 && (
          <div className="mb-12">
            <p className="text-lg font-bold text-gray-800 mb-4">Existing Exams</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {exams.map(exam => (
                <div key={exam.id} className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{exam.name}</h3>
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getExamTypeColor(exam.type)}`}>
                      {exam.type}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 mb-3">
                    {new Date(exam.startDate).toLocaleDateString()} - {new Date(exam.endDate).toLocaleDateString()}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {exam.classes.slice(0, 2).map(cls => (
                      <span key={cls} className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                        {cls}
                      </span>
                    ))}
                    {exam.classes.length > 2 && (
                      <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                        +{exam.classes.length - 2} more
                      </span>
                    )}
                  </div>

                  <div className="mb-3">
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getStatusColor(exam.status)}`}>
                      {exam.status}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors">
                      <Edit2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-green-600 hover:bg-green-50 rounded transition-colors">
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">View</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded transition-colors">
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Create Exam Form */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-8 space-y-8">
          {/* Section 1 — Basic Info */}
          <div>
            <p className="text-lg font-bold text-gray-800 mb-4">Basic Information</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Exam Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.examName}
                  onChange={(e) => setFormData({...formData, examName: e.target.value})}
                  placeholder="e.g., Unit Test 1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Exam Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.examType}
                  onChange={(e) => setFormData({...formData, examType: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="Unit Test">Unit Test</option>
                  <option value="Half Yearly">Half Yearly</option>
                  <option value="Annual">Annual</option>
                  <option value="Practical">Practical</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Academic Year</label>
                <input
                  type="text"
                  value="2024-25"
                  disabled
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Section 2 — Schedule */}
          <div>
            <p className="text-lg font-bold text-gray-800 mb-4">Exam Schedule</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  End Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Result Declaration Date</label>
                <input
                  type="date"
                  value={formData.resultDate}
                  onChange={(e) => setFormData({...formData, resultDate: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Exam Timing</label>
                <div className="flex gap-2">
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="py-2 text-gray-600">to</span>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 — Applicable Classes */}
          <div>
            <p className="text-lg font-bold text-gray-800 mb-4">Applicable Classes & Sections</p>
            <div className="space-y-2">
              {ALL_CLASSES.map(cls => (
                <div key={cls}>
                  <button
                    onClick={() => setExpandedClass(expandedClass === cls ? null : cls)}
                    className="w-full flex items-center gap-2 p-3 text-left border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.selectedClasses[cls]?.selected || false}
                      onChange={() => handleClassToggle(cls)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-4 h-4"
                    />
                    <span className="flex-1 font-medium text-sm text-gray-800">{cls}</span>
                    {formData.selectedClasses[cls]?.selected && (
                      expandedClass === cls ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {expandedClass === cls && formData.selectedClasses[cls]?.selected && (
                    <div className="ml-4 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200 flex gap-4">
                      {ALL_SECTIONS.map(section => (
                        <label key={section} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.selectedClasses[cls]?.sections?.[section] || false}
                            onChange={() => handleSectionToggle(cls, section)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-gray-700">Section {section}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 5 — Settings */}
          <div>
            <p className="text-lg font-bold text-gray-800 mb-4">Exam Settings</p>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.allowMarksEdit}
                  onChange={(e) => setFormData({...formData, allowMarksEdit: e.target.checked})}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Allow marks edit after result lock</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.autoCalculateGrades}
                  onChange={(e) => setFormData({...formData, autoCalculateGrades: e.target.checked})}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Auto calculate grades</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.sendNotification}
                  onChange={(e) => setFormData({...formData, sendNotification: e.target.checked})}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Send notification to parents on result</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.admitCardRequired}
                  onChange={(e) => setFormData({...formData, admitCardRequired: e.target.checked})}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">Admit card required</span>
              </label>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <button className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base">
              Save as Draft
            </button>
            <button
              onClick={handleCreateExam}
              disabled={loadingSave}
              className={`px-6 py-2 rounded-lg font-medium text-white transition-colors text-sm sm:text-base ${
                loadingSave
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loadingSave ? 'Creating...' : 'Create Exam'}
            </button>
          </div>
        </div>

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

export default CreateExam;
